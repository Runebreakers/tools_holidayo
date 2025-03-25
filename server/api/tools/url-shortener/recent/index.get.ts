import {serverSupabaseServiceRole} from '#supabase/server';

export default defineEventHandler(async event => {
    const supabase = serverSupabaseServiceRole(event);

    // Example with ordering by a created_at column descending
    const {data, error} = await supabase
        .from('URL_SHORTENER')
        .select('*')
        .order('created_at', {ascending: false})
        .limit(10);

    if (error) {
        console.error(error);
        throw createError({statusCode: 500, statusMessage: error.message});
    }

    return data;
});
