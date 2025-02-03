// /api/chat/[id].ts

import { serverSupabaseServiceRole, serverSupabaseUser } from '#supabase/server';
import { getRouterParam } from 'h3';
import type { Database } from '~/types/database.types';

export default defineEventHandler(async (event) => {
  // Get Supabase client using the service role.
  const supabase = await serverSupabaseServiceRole<Database>(event);

  // Insert a new row into the CHAT table.
  const { data, error } = await supabase
    .from('CHAT_STATUS')
    .select()
    .order('created_at', { ascending: false })
    .limit(1);

  if (error) {
    console.error('Error inserting chat row:', error);
    throw createError({ statusCode: 500, statusMessage: error.message });
  }

  return { status: data[0]?.status === 'online' ? true : false };
});
