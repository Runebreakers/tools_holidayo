import {serverSupabaseServiceRole} from '#supabase/server';

export default defineEventHandler(async event => {
    const supabase = serverSupabaseServiceRole(event);
    const payload = await readBody(event);

    if (!payload || !payload.url) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Missing url field',
        });
    }

    // 1. Generate a token (customize length/characters as needed)
    const token = generateRandomToken(6);

    // 2. Insert into the `URL_SHORTENER` table
    const {error} = await supabase.from('URL_SHORTENER').insert({
        token: token,
        long_url: payload.url,
        // created_at will be set automatically if your column has a default NOW()
        // or you can handle it explicitly here
    });

    if (error) {
        console.error(error);
        throw createError({statusCode: 500, statusMessage: error.message});
    }

    // 3. Return short link
    const shortLink = `https://holidayo.com/share/${token}`;

    return {
        token,
        shortLink,
    };
});

function generateRandomToken(length = 6) {
    const chars =
        'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        result += chars.charAt(randomIndex);
    }
    return result;
}
