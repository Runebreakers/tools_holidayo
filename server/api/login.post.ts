import {serverSupabaseClient} from '#supabase/server';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseClient(event);

    const payload = await readBody(event);

    if (!payload.email || !payload.password) {
        throw createError('Missing required fields');
    }

    const adminList = [
        'support@holidayo.com',
        'matus.zilinsky@gmail.com',
        'martuhrin@gmail.com',
        'strnisko@gmail.com',
    ];

    if (!adminList.includes(payload.email)) {
        throw createError('Invalid email or password');
    }

    const {data, error} = await supabase.auth.signInWithPassword({
        email: payload.email,
        password: payload.password,
    });

    if (error) {
        throw createError(error.message);
    }

    console.log('User logged in:', data.user);

    return 'success';
});
