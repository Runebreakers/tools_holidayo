// /api/chat/[id].ts

import {serverSupabaseServiceRole, serverSupabaseUser} from '#supabase/server';
import {getRouterParam} from 'h3';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);
    const supabaseUser = await serverSupabaseUser(event);

    const chatId = getRouterParam(event, 'id');
    if (!chatId) {
        throw createError({statusCode: 400, statusMessage: 'Missing chat ID'});
    }

    const body = (await readBody(event)) as {
        text: string;
        alias?: string | null;
        email?: string | null;
        sb_user_id?: string | null;
        closedBy?: 'agent' | 'user';
    };

    if (!body.text && !body.closedBy) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing text or closedBy in the request body',
        });
    }

    const {data, error} = await supabase.from('CHAT').insert({
        chat_id: chatId,
        text: body.text ?? '',
        alias: 'agent',
        email: supabaseUser?.email ?? null,
        sb_user_id: supabaseUser?.id ?? null,
        closed_by: body.closedBy ?? null, // If closedBy = 'agent', store that
    });

    if (error) {
        console.error('Error inserting chat row:', error);
        throw createError({statusCode: 500, statusMessage: error.message});
    }

    return {success: true, data};
});
