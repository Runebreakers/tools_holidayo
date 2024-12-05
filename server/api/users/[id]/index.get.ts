// /api/users/[id].ts

import {serverSupabaseServiceRole} from '#supabase/server';
import {createError} from 'h3';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = serverSupabaseServiceRole<Database>(event);
    const id = getRouterParam(event, 'id');

    if (!id) {
        throw createError({statusCode: 400, statusMessage: 'Missing user ID'});
    }

    // Fetch user details from ACCOUNTS
    const {data: account, error: accountError} = await supabase
        .from('ACCOUNTS')
        .select('*')
        .eq('sb_user_id', id)
        .single();

    if (accountError || !account) {
        throw createError({statusCode: 404, statusMessage: 'User not found'});
    }

    // Fetch orders for the user
    const {data: orders, error: ordersError} = await supabase
        .from('ORDERS')
        .select(
            `
      *,
      ORDER_DETAILS(*),
      PAYMENTS_LOG(*)
    `,
        )
        .eq('sb_user_id', id);

    if (ordersError) {
        throw createError({
            statusCode: 500,
            statusMessage: ordersError.message,
        });
    }

    // Fetch travelers associated with the user
    const {data: travelers, error: travelersError} = await supabase
        .from('ACCOUNTS_TRAVELERS')
        .select('*')
        .eq('sb_user_id', id);

    if (travelersError) {
        throw createError({
            statusCode: 500,
            statusMessage: travelersError.message,
        });
    }

    // Fetch wishlist items
    const {data: wishlistItems, error: wishlistError} = await supabase
        .from('VACATIONS_WISHLIST')
        .select('*')
        .eq('sb_user_id', id);

    if (wishlistError) {
        throw createError({
            statusCode: 500,
            statusMessage: wishlistError.message,
        });
    }

    // Return all data
    return {
        account,
        orders,
        travelers,
        wishlistItems,
    };
});
