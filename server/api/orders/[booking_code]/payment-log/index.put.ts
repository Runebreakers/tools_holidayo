// /api/orders.ts

import {serverSupabaseServiceRole} from '#supabase/server';
import {nanoid} from 'nanoid';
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

    if (!payload) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing payload',
        });
    }

    const payloadKeys = Object.keys(payload);

    const expectedKeys = ['payment_option', 'amount'];

    const missingKeys = expectedKeys.filter(key => !payloadKeys.includes(key));

    if (missingKeys.length > 0) {
        throw createError({
            statusCode: 400,
            statusMessage: `Missing keys: ${missingKeys.join(', ')}`,
        });
    }

    if (
        payload.payment_option !== 'fullPayment' &&
        payload.payment_option !== 'partialPayment'
    ) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid payment option',
        });
    }

    if (typeof payload.amount !== 'number') {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid amount',
        });
    }

    // update order status
    const {error: orderError} = await supabase
        .from('ORDERS')
        .update({
            payment_option: payload.payment_option,
            payment_status:
                payload.payment_option === 'partialPayment'
                    ? 'deposit_paid'
                    : 'success',
        })
        .eq('booking_code', parseInt(bookingCode, 10));

    if (orderError) {
        throw createError({
            statusCode: 500,
            statusMessage: orderError.message,
        });
    }

    // update payments log
    const {error} = await supabase.from('PAYMENTS_LOG').insert({
        booking_code: parseInt(bookingCode, 10),
        amount: payload.amount,
        status: 'success',
        source: 'unknown',
        transaction_id: nanoid(),
    });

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
