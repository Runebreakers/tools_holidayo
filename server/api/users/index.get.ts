// /api/users.ts

import { serverSupabaseServiceRole } from '#supabase/server';
import { getQuery, createError } from 'h3';
import type { Database } from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = serverSupabaseServiceRole<Database>(event);
    const query = getQuery(event);

    // Get pagination parameters
    const page = parseInt(query.page as string, 10) || 1;
    const pageSize = parseInt(query.pageSize as string, 10) || 10;
    const search = query.search as string | undefined;

    // Get sorting parameters
    const sortBy = query.sortBy as string | undefined;
    const sortOrder = query.sortOrder as 'asc' | 'desc' | undefined;

    const from = (page - 1) * pageSize;
    const to = page * pageSize - 1;

    // Build the Supabase query
    let supabaseQuery = supabase
        .from('ACCOUNTS')
        .select('*', { count: 'exact' }); // Get the exact count for pagination

    // Apply search filter if provided
    if (search) {
        supabaseQuery = supabaseQuery.ilike('email', `%${search}%`);
    }

    // Define allowed columns for sorting to prevent SQL injection
    const allowedSortColumns = ['email', 'first_name', 'last_name'];

    // Validate and apply sorting if provided
    if (sortBy && allowedSortColumns.includes(sortBy) && sortOrder) {
        supabaseQuery = supabaseQuery.order(sortBy, { ascending: sortOrder === 'asc' });
    }

    // Apply pagination
    supabaseQuery = supabaseQuery.range(from, to);

    // Fetch the data
    const { data: accountsData, error, count } = await supabaseQuery;

    if (error) {
        throw createError({ statusCode: 500, statusMessage: error.message });
    }

    // Return the users and pagination info
    return {
        users: accountsData,
        total: count || 0,
        page,
        pageSize,
    };
});
