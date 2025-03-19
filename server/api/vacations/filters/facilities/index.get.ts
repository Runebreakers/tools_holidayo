import {defineEventHandler, getQuery, createError} from 'h3';
import {serverSupabaseClient} from '#supabase/server';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    try {
        const supabase = await serverSupabaseClient<Database>(event);

        const {data, error} = await supabase
            .from('VACATIONS_FACILITIES')
            .select('name')
            .not('client_order', 'is', null)
            .order('client_order', {ascending: true});

        if (error) {
            throw error;
        }

        const uniqueFacilities = data.map(item => item.name!).filter(Boolean);

        return {
            initialFacilities: uniqueFacilities,
        };
    } catch (error) {
        console.error(error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Error occurred while fetching listings',
        });
    }
});
