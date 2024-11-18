import {serverSupabaseClient, serverSupabaseUser} from '#supabase/server';
import {adminList} from '../utils/login';

export default defineEventHandler(async event => {
    try {
        const supabaseClient = serverSupabaseClient(event);
        const user = await serverSupabaseUser(event);

        // Get the session cookie or header from the request
        const sessionCookieKey = 'first_visit_logged_out';
        const firstVisitCookie = getCookie(event, sessionCookieKey);

        // If user is not in the admin list, log them out
        if (user && !adminList.some(adminEmail => adminEmail === user.email)) {
            // Log out the user
            (await supabaseClient).auth.signOut();
        }

        // If user is logged in and it's their first visit in this session, log them out
        if (user && !firstVisitCookie) {
            // Log out the user
            (await supabaseClient).auth.signOut();

            // Set a cookie to mark this session as processed
            setCookie(event, sessionCookieKey, 'true', {
                httpOnly: true,
                secure: true,
                path: '/',
                maxAge: 43200, // 12 hours
            });
        }
    } catch (error) {
        // @ts-expect-error @typescript-eslint/no-explicit-any
        if (error.message.startsWith('Auth session missing')) {
            // This is expected when the user is not logged in
        } else {
            console.error('Error in cookies middleware:', error);
        }
    }
});
