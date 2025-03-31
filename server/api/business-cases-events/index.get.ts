import {serverSupabaseServiceRole} from '#supabase/server';
import {getQuery} from 'h3';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);
    const query = getQuery(event);
    if (!query.businessCaseId) {
        throw createError('No Id found');
    }
    const bcId = Number(query.businessCaseId);
    const page = parseInt(query.page as string) || 1;
    const limit = parseInt(query.limit as string) || 10;
    const sortBy = (query.sort_by as string) || 'created_at';
    const order = (query.order as string) === 'desc' ? 'desc' : 'asc';
    const from = (page - 1) * limit;
    const to = from + limit - 1;

    const supaQuery = supabase
        .from('BUSINESS_CASES_EVENTS')
        .select('*', {count: 'exact'})
        .eq('business_case_id', bcId)
        .order(sortBy, {ascending: order === 'asc'});

    const {data, error, count} = await supaQuery.range(from, to);

    if (error) {
        throw createError(error.message);
    }
    const result = [];
    for (const event of data ?? []) {
        const data = await supabase.auth.admin.getUserById(event.sb_agent_id);
        const agency = data?.data?.user;
        const name = agency?.email?.split('@')?.[0] ?? '';
        result.push({
            ...event,
            agencyName: name ?? '',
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
