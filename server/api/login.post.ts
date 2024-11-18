import {serverSupabaseClient} from '#supabase/server';
import {adminList} from '../utils/login';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseClient(event);

    const payload = await readBody(event);

    if (!payload.email || !payload.password) {
        throw createError('Missing required fields');
    }

    if (!adminList.includes(payload.email)) {
        throw createError('Invalid email or password');
    }

    const {error} = await supabase.auth.signInWithPassword({
        email: payload.email,
        password: payload.password,
    });

    if (error) {
        throw createError(error.message);
    }

    return 'success';
});
