// /api/chat.ts

import {serverSupabaseServiceRole} from '#supabase/server';
import {getQuery} from 'h3';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);
    const query = getQuery(event);

    // Pagination parameters: default to page 1 and pageSize 20
    const page = parseInt(query.page as string, 10) || 1;
    const pageSize = parseInt(query.pageSize as string, 10) || 20;
    const offset = (page - 1) * pageSize;

    // Call the RPC function to get paginated chat groups grouped by chat_id.
    // Note: The RPC function returns columns: chat_id, alias, email, last_message, created_at.
    const {data, error} = await supabase.rpc('get_chats_by_chat_id', {
        p_offset: offset,
        p_limit: pageSize,
    });

    if (error) {
        console.error('Error in get_chats_by_chat_id:', error);
        throw createError({statusCode: 500, statusMessage: error.message});
    }

    // Helper: compute initials for the avatar based on email or alias.
    function computeInitials(
        email: string | null,
        alias: string | null,
    ): string {
        if (email) {
            // Use the part before '@', split on dots, then take the first letter of each part.
            const localPart = email.split('@')[0];
            const parts = localPart.split('.');
            return parts.map(part => part.charAt(0).toUpperCase()).join('');
        } else if (alias) {
            // If no email, split the alias on underscores and take the first letters.
            const parts = alias.split('_');
            return parts.map(part => part.charAt(0).toUpperCase()).join('');
        }
        return '';
    }

    // Map each returned row to our chat object.
    // (Adjust field names if your RPC function returns different names.)
    const chats = (data || []).map(chat => ({
        id: chat.chat_id,
        alias: chat.alias || 'Unknown',
        avatar: computeInitials(chat.email, chat.alias),
        lastMessage: chat.last_message,
        timestamp: new Date(chat.created_at).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
        }),
        email: chat.email,
    }));

    // Get the total number of distinct chats using a second RPC call.
    const {data: totalData, error: totalError} = await supabase.rpc(
        'get_total_chats_count',
    );

    if (totalError) {
        console.error('Error in get_total_chats_count:', totalError);
        throw createError({statusCode: 500, statusMessage: totalError.message});
    }

    // Assume the function returns an array with a single row, e.g. [{ count: 42 }]
    const total = totalData && totalData.length > 0 ? totalData[0].count : 0;
    const totalPages = Math.ceil(total / pageSize);

    return {
        chats,
        total,
        page,
        pageSize,
        totalPages,
    };
});
