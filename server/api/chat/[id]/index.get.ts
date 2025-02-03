import {serverSupabaseServiceRole} from '#supabase/server';
import {getRouterParam} from 'h3';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);
    const chatId = getRouterParam(event, 'id');

    if (!chatId) {
        throw createError({statusCode: 400, statusMessage: 'Missing chat ID'});
    }

    const {data, error} = await supabase
        .from('CHAT')
        .select('*')
        .eq('chat_id', chatId)
        .order('created_at', {ascending: true});

    if (error) {
        console.error('Error fetching messages for chat_id', chatId, error);
        throw createError({statusCode: 500, statusMessage: error.message});
    }

    return data;
});
