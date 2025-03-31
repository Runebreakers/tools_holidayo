// /api/orders.ts

import {serverSupabaseServiceRole} from '#supabase/server';
import {getQuery} from 'h3';
import type {OrderListItem, OrderStatus} from '~/types/client/orders';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);
    const query = getQuery(event);

    // Get pagination parameters
    const page = parseInt(query.page as string, 10) || 1;
    const pageSize = parseInt(query.pageSize as string, 10) || 10;
    const createdAfter = query.createdAfter as string | undefined;
    const from = (page - 1) * pageSize;
    const to = page * pageSize - 1;

    // Get search query
    const searchQuery = (query.search as string) || '';
    const statusFilter = (query.status as string) || '';

    let orderIds: number[] = [];
    let total = 0;

    // Build the base query with count
    let supabaseQuery = supabase
        .from('ORDERS')
        .select(
            '*, BUSINESS_CASES (id), ORDERING_PERSON (first_name, last_name, email, sb_user_id, ACCOUNTS (avatar))',
            {count: 'exact'},
        );

    if (statusFilter) {
        supabaseQuery = supabaseQuery.eq('status', statusFilter as OrderStatus);
    }

    if (createdAfter) {
        supabaseQuery = supabaseQuery.gt('created_at', createdAfter);
    }

    if (searchQuery.length > 1) {
        // Call the RPC function to get matching order IDs
        const {data: idsData, error: idsError} = await supabase.rpc(
            'search_order_ids',
            {search_term: searchQuery},
        );

        if (idsError) {
            console.error(idsError);
            throw createError({
                statusCode: 500,
                statusMessage: idsError.message,
            });
        }

        orderIds = idsData.map(item => item.id);

        if (orderIds.length === 0) {
            // No matching orders found
            return {
                orders: [],
                total: 0,
                page,
                pageSize,
                totalPages: 0,
            };
        }

        // Apply the order ID filter
        supabaseQuery = supabaseQuery.in('id', orderIds);
    }

    // Apply pagination
    supabaseQuery = supabaseQuery
        .order('created_at', {ascending: false})
        .range(from, to);

    // Execute the query
    const {data, error, count} = await supabaseQuery;

    if (error) {
        console.error(error);
        throw createError({statusCode: 500, statusMessage: error.message});
    }

    // Set total to count or orderIds.length
    total = count || orderIds.length || 0;

    // Calculate total pages
    const totalPages = Math.ceil(total / pageSize);

    // Map the data to OrderListItem[]
    const orders: OrderListItem[] = data.map(order => ({
        id: order.id.toString(),
        date: order.created_at,
        external_id: order.external_id,
        customer: {
            name: `${order.ORDERING_PERSON?.[0]?.first_name || ''} ${
                order.ORDERING_PERSON?.[0]?.last_name || ''
            }`.trim(),
            email: order.ORDERING_PERSON?.[0]?.email || '',
            avatar: order.ORDERING_PERSON?.[0]?.ACCOUNTS?.avatar || '',
            sb_user_id: order.sb_user_id || '',
        },
        businessCase: order.BUSINESS_CASES?.[0]?.id?.toString() || '',
        status: order.status || 'active',
        paymentStatus: order.payment_status || 'needs_extra_attention',
        price:
            ((order.full_price || 0) + (order.insurance_price || 0)).toFixed(
                2,
            ) || '',
        bookingCode: order.booking_code!,
        agentStatus: order.agent_order_status || 'idle',
    }));

    return {
        orders,
        total,
        page,
        pageSize,
        totalPages,
    };
});
