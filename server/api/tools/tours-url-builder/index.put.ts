import {serverSupabaseServiceRole} from '#supabase/server';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole(event);
    const payload = await readBody(event);

    if (!payload || !payload.token || !payload.tour_ids) {
        throw createError('Missing required fields');
    }

    const {error} = await supabase.from('VACATION_DATES_URLS').insert({
        token: payload.token,
        tour_ids: payload.tour_ids,
        hotel_slug: payload.hotel_slug,
    });

    if (error) {
        console.log(error);
        throw createError(error.message);
    }

    return 'success';
});
