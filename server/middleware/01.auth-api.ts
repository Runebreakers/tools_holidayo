import {serverSupabaseUser} from '#supabase/server';

export default defineEventHandler(async event => {
    const url = getRequestURL(event);
    console.log(url)
    if (
        url.pathname.startsWith('/api') &&
        !url.pathname.startsWith('/api/login')
    ) {
        // protect routes that start with /api from unauthorized access
        const supabase = await serverSupabaseUser(event);

        if (!supabase || !supabase?.email?.endsWith('@gmail.com')) {
            throw createError({
                message: 'Unauthorized',
                status: 401,
            });
        }
    }
});
