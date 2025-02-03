// /api/chat/[id].ts

import {serverSupabaseServiceRole} from '#supabase/server';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    // Get Supabase client using the service role.
    const supabase = await serverSupabaseServiceRole<Database>(event);

    // Read the request body (expects a JSON payload).
    const body = (await readBody(event)) as {
        status: 'online' | 'offline';
    };

    if (!body.status || !['online', 'offline'].includes(body.status)) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing text in the request body',
        });
    }

    // Insert a new row into the CHAT table.
    const {data, error} = await supabase.from('CHAT_STATUS').insert([
        {
            status: body.status,
        },
    ]);

    if (error) {
        console.error('Error inserting chat row:', error);
        throw createError({statusCode: 500, statusMessage: error.message});
    }

    return {success: true, data};
});
