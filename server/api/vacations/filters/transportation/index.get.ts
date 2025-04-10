import {defineEventHandler, createError} from 'h3';
import {serverSupabaseClient} from '#supabase/server';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    try {
        const supabase = await serverSupabaseClient<Database>(event);
        // Fetching unique values using the custom SQL function
        const fetchUniqueValues = async () => {
            const {data, error} = await supabase.rpc(
                'get_unique_transportation_vacation_dates',
            );

            if (error) throw error;
            return data;
        };

        const values = (await fetchUniqueValues()) as string[];

        return {
            initialTransportation: values
                .filter(Boolean)
                .filter(val => !val.includes('undefined')),
        };
    } catch (error) {
        console.error(error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Error occurred while fetching listings',
        });
    }
});
