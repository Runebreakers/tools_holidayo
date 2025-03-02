import {serverSupabaseClient} from '#supabase/server';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseClient<Database>(event);
    const query = getQuery(event);
    const page = parseInt(query.page as string) || 1;
    const limit = parseInt(query.limit as string) || 10;
    const sortBy = (query.sort_by as string) || 'created_at';
    const order = (query.order as string) === 'desc' ? 'desc' : 'asc';
    const search = (query.search as string) || '';
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    let supaQuery = supabase
        .from('BUSINESS_CASES')
        .select('*, BUSINESS_CASE_NOTES (*)', {count: 'exact'})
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
        const {data: agency} = await supabase
            .from('ACCOUNTS')
            .select('*')
            .eq('sb_user_id', item.sb_agent_id)
            .single();
        result.push({
            ...item,
            businessCaseNotes: item.BUSINESS_CASE_NOTES,
            ...(agency && {
                agency: {
                    id: agency.sb_user_id,
                    first_name: agency.first_name,
                    last_name: agency.last_name,
                    avatar: agency.avatar,
                    name: agency.name,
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
