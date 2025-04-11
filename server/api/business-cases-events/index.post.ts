import {serverSupabaseServiceRole} from '#supabase/server';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole(event);

    const payload = await readBody(event);

    if (!payload.type || !payload.text || !payload.bcId || !payload.flow) {
        return 'Missing required fields';
    }

    const AGENT_ID =
        process.env.VERCEL_ENV === 'production' ||
        process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'
            ? '7845df2f-edc6-44d1-8d85-7e9dbc0d1016'
            : '15fc50ca-c69f-4f98-8fa8-d5fa1793a813';

    const {error} = await supabase.from('BUSINESS_CASES_EVENTS').insert([
        {
            sb_agent_id: AGENT_ID,
            business_case_id: payload.bcId,
            text: payload.text,
            type: payload.type,
            flow: payload.flow,
            actor: 'customer',
        },
    ]);

    if (error) {
        console.log(error);
        return 'Error while creating business cases event';
    }

    return 'success';
});
