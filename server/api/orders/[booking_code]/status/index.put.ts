// /api/orders.ts

import {serverSupabaseServiceRole} from '#supabase/server';
import {
    agentStatusToLabels,
    type AgentOrderStatus,
} from '~/types/client/orders';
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

    if (!agentStatusToLabels[payload.status as AgentOrderStatus]) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid status',
        });
    }

    const newStatus: AgentOrderStatus = payload.status;

    if (!payload.session_id || typeof payload.session_id !== 'string') {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid session ID',
        });
    }

    const {data: currentOrder, error: currentOrderError} = await supabase
        .from('ORDERS')
        .select('agent_order_status')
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

    if (currentOrder.agent_order_status === newStatus) {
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
        .update({agent_order_status: newStatus})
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
