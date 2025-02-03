// /api/chat/[id].ts

import {serverSupabaseServiceRole, serverSupabaseUser} from '#supabase/server';
import {getRouterParam} from 'h3';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    // Get Supabase client using the service role.
    const supabase = await serverSupabaseServiceRole<Database>(event);
    const supabaseUser = await serverSupabaseUser(event);

    // Extract the chat ID from the URL parameters.
    const chatId = getRouterParam(event, 'id');
    if (!chatId) {
        throw createError({statusCode: 400, statusMessage: 'Missing chat ID'});
    }

    // Read the request body (expects a JSON payload).
    const body = (await readBody(event)) as {
        text: string;
        alias?: string | null;
        email?: string | null;
        sb_user_id?: string | null;
    };

    if (!body.text) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing text in the request body',
        });
    }

    // Insert a new row into the CHAT table.
    const {data, error} = await supabase.from('CHAT').insert({
        chat_id: chatId,
        text: body.text,
        alias: 'agent',
        email: supabaseUser?.email ?? null,
        sb_user_id: supabaseUser?.id ?? null,
    });

    if (error) {
        console.error('Error inserting chat row:', error);
        throw createError({statusCode: 500, statusMessage: error.message});
    }

    return {success: true, data};
});
