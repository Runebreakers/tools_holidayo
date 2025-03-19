import {defineEventHandler, getQuery, createError} from 'h3';
import {serverSupabaseClient} from '#supabase/server';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    try {
        const supabase = await serverSupabaseClient<Database>(event);

         // Fetching unique values using the custom SQL function
         const fetchUniqueValues = async () => {
            const {data, error} = await supabase.rpc(
                'get_unique_catering_options',
            );

            if (error) throw error;
            return data;
        };

        const values = await fetchUniqueValues();

        const uniqueValues = new Set(values.map(val => val.catering));

        return {
            initialCatering: Array.from(uniqueValues),
        };
    } catch (error) {
        console.error(error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Error occurred while fetching listings',
        });
    }
});
