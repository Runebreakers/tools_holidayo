import {serverSupabaseServiceRole} from '#supabase/server';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole(event);

    const payload = await readBody(event);
    if (!payload.full_name || !payload.email) {
        return 'Missing required fields';
    }

    const AGENT_ID =
        process.env.VERCEL_ENV === 'production' ||
        process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'
            ? '7845df2f-edc6-44d1-8d85-7e9dbc0d1016'
            : '15fc50ca-c69f-4f98-8fa8-d5fa1793a813';

    const {data: newBusinessCase, error: businessCaseError} = await supabase
        .from('BUSINESS_CASES')
        .insert([
            {
                city: payload.destination,
                country: 'Slovakia',
                created_at: new Date().toISOString(),
                email: payload.email,
                sb_user_id: undefined,
                status: 'in_progress',
                name: payload.full_name.split(' ')[0],
                surname: payload.full_name.split(' ')[1],
                phone_number: payload.phone,
                sb_agent_id: AGENT_ID,
            },
        ])
        .select('id');

    if (businessCaseError) {
        console.log(businessCaseError);
        return 'Error while creating business cases';
    }

    const {error} = await supabase
        .from('TAILORED_VACATIONS_SUBMISSION')
        .insert([
            {
                full_name: payload.full_name,
                email: payload.email,
                phone: payload.phone,
                sb_user_id: undefined,
                transport: payload.transport,
                destination: payload.destination,
                airport: payload.airport,
                bus_stop: payload.bus_stop,
                min_stars: payload.min_stars,
                room: payload.room,
                meal: payload.meal,
                max_price: payload.max_price,
                dates: payload.dates,
                travelers: payload.travelers,
                message: payload.message,
                business_case_id: newBusinessCase[0].id,
            },
        ]);

    if (error) {
        console.log(error);
        return 'Error while creating vacations submissions';
    }

    const {error: businessCaseEventError} = await supabase
        .from('BUSINESS_CASES_EVENTS')
        .insert([
            {
                business_case_id: newBusinessCase[0].id,
                sb_agent_id: AGENT_ID,
                type: 'email',
                actor: 'customer',
                text: 'Vytvorené formulárom - Dovolenka na mieru',
            },
        ]);

    if (businessCaseEventError) {
        console.log(error);
        return 'Error while creating business cases events';
    }

    return 'success';
});
