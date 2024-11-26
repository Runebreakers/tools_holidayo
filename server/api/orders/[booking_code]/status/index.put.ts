// /api/orders.ts

import {
    serverSupabaseServiceRole,
    serverSupabaseSession,
} from '#supabase/server';
import {statusToLabels, type OrderStatus} from '~/types/client/orders';
import type {Database} from '~/types/database.types';
import {getAppRequestUrl} from '~/utils/getRequestUrl';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);
    const supabaseSession = await serverSupabaseSession(event);

    const bookingCode = getRouterParam(event, 'booking_code');

    if (!bookingCode) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing order ID',
        });
    }

    const payload = await readBody(event);

    if (!statusToLabels[payload.status as OrderStatus]) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid status',
        });
    }

    const newStatus: OrderStatus = payload.status;

    if (!payload.session_id || typeof payload.session_id !== 'string') {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid session ID',
        });
    }

    const {data: currentOrder, error: currentOrderError} = await supabase
        .from('ORDERS')
        .select('status')
        .eq('booking_code', parseInt(bookingCode, 10))
        .limit(1)
        .single();

    if (currentOrderError) {
        throw createError({
            statusCode: 500,
            statusMessage: currentOrderError.message,
        });
    }

    if (!currentOrder) {
        throw createError({
            statusCode: 404,
            statusMessage: 'Order not found',
        });
    }

    if (currentOrder.status === newStatus) {
        return {
            statusCode: 200,
            body: {
                status: 'success',
            },
        };
    }

    if (currentOrder.status === 'canceled') {
        throw createError({
            statusCode: 400,
            statusMessage: 'Cannot change status for canceled order',
        });
    }

    if (newStatus === 'canceled') {
        const res = await fetch(
            `${getAppRequestUrl()}/api/orders/${payload.session_id}/cancel`,
            {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${supabaseSession?.access_token}`,
                    'x-holidayo-admin': useRuntimeConfig().adminKey,
                },
            },
        );

        if (!res.ok) {
            throw createError({
                statusCode: 500,
                statusMessage: 'Failed to cancel order',
            });
        }

        return {
            statusCode: 200,
            body: {
                status: 'success',
            },
        };
    }

    // update order status
    const {error} = await supabase
        .from('ORDERS')
        .update({status: newStatus})
        .eq('booking_code', parseInt(bookingCode, 10));

    if (error) {
        throw createError({
            statusCode: 500,
            statusMessage: error.message,
        });
    }

    return {
        statusCode: 200,
        body: {
            status: 'success',
        },
    };
});
