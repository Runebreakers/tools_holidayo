// /api/orders.ts

import {serverSupabaseServiceRole} from '#supabase/server';
import {statusToLabels, type OrderStatus} from '~/types/client/orders';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);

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
