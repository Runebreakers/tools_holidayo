import {serverSupabaseServiceRole} from '#supabase/server';

export default defineEventHandler(async event => {
    const supabase = serverSupabaseServiceRole(event);

    // Fetch the last 10 created URLs (assuming your table has a 'created_at' column).
    // Adjust column names to match your schema.
    const {data, error} = await supabase
        .from('VACATION_DATES_URLS')
        .select('*, HOTELS (title, photos_urls)')
        .order('created_at', {ascending: false})
        .limit(10);

    if (error) {
        console.error(error);
        throw createError({statusMessage: error.message, statusCode: 500});
    }

    return data;
});
