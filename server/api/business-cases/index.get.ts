import {
    serverSupabaseClient,
    serverSupabaseServiceRole,
} from '#supabase/server';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseClient<Database>(event);
    const supabaseAdmin = await serverSupabaseServiceRole<Database>(event);
    const query = getQuery(event);
    const page = parseInt(query.page as string) || 1;
    const limit = parseInt(query.limit as string) || 20;
    const sortBy = (query.sort_by as string) || 'id';
    const order = (query.order as string) === 'desc' ? 'desc' : 'asc';
    const search = (query.search as string) || '';
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    let supaQuery = supabase
        .from('BUSINESS_CASES')
        .select(
            `
            *,
            BUSINESS_CASES_EVENTS (*),
            TAILORED_VACATIONS_SUBMISSION (*),
            BUSINESS_CASE_NOTES (*)
          `,
            {count: 'exact'},
        )
        .order(sortBy, {ascending: order === 'asc'});

    // Apply full-text search if 'search' is provided
    if (search.trim() !== '') {
        // The 'fts' filter in Supabase uses to_tsquery internally. For multi-word queries, plainto_tsquery
        // is used. You can simply pass the string here.
        const unaccented = search
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');
        // wrap each word in '' and join with '|'
        const preparedString = unaccented
            .split(' ')
            .map(word => `'${word}'`)
            .join(' | ');
        supaQuery = supaQuery.textSearch('title', `${preparedString}`);
    }
    const {data, error, count} = await supaQuery.range(from, to);
    if (error) {
        throw createError(error.message);
    }

    const result = [];
    for (const item of data) {
        const data = await supabaseAdmin.auth.admin.getUserById(
            item.sb_agent_id,
        );
        const agency = data?.data?.user;
        const name = agency?.email?.split('@')?.[0] ?? '';
        const latestBusinessCaseNote = item.BUSINESS_CASE_NOTES?.sort(
            (a, b) =>
                new Date(b.created_at).getTime() -
                new Date(a.created_at).getTime(),
        )[0];
        result.push({
            ...item,
            latest_note: latestBusinessCaseNote?.text,
            // sort with last event last
            businessCaseEvents: item.BUSINESS_CASES_EVENTS?.sort(
                (a, b) =>
                    new Date(b.created_at).getTime() -
                    new Date(a.created_at).getTime(),
            ),
            tailoredVacationsSubmission: item.TAILORED_VACATIONS_SUBMISSION,
            ...(agency && {
                agency: {
                    id: item.sb_agent_id,
                    first_name: name.split('.')?.[0] ?? '',
                    last_name: name.split('.')?.[1] ?? '',
                    avatar: '',
                    name: name,
                },
            }),
        });
    }
    return {
        data: result,
        page,
        limit,
        total: count || 0,
        sort_by: sortBy,
    };
});
