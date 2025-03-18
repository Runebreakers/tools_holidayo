import {defineEventHandler, getQuery, createError} from 'h3';
import {serverSupabaseClient} from '#supabase/server';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    try {
        // ------------------
        // 1) Parse Query
        // ------------------
        const searchParams = getQuery(event);

        // Convert relevant strings to numbers before passing into Zod
        // (since Zod expects number, etc.)
        const parsedQuery = {
            childrenAges: searchParams.children_ages?.toString(),
            adults: searchParams.adults
                ? parseInt(searchParams.adults as string, 10)
                : '2',
        };

        // Destructure for convenience
        const {adults, childrenAges} = parsedQuery;

        // If childrenAges is provided, parse them into an array
        const childrenAgesArray = childrenAges ? childrenAges.split(',') : [];
        const childrens = childrenAgesArray.length;

        const supabase = await serverSupabaseClient<Database>(event);

        const {data: distinctCountryCityData, error: distinctCountryCityError} =
            await supabase.rpc('get_distinct_country_city', {
                _adults: Number(adults),
                _children: Number(childrens),
            });

        if (distinctCountryCityError)
            console.error(
                'Error fetching distinct country city data',
                distinctCountryCityError,
            );

        const filteredAggregatedData: Record<string, any> = {};
        distinctCountryCityData?.forEach(curr => {
            if (!filteredAggregatedData[curr]) {
                filteredAggregatedData[curr] = curr;
            }
        });

        const initialCountries: {
            country: string;
            subDestinations: string[];
        }[] = [];

        Object.values(filteredAggregatedData).forEach(obj => {
            const [country, city] = obj.split('-');
            const countryIndex = initialCountries.findIndex(
                countryObj => countryObj.country === country,
            );
            if (countryIndex === -1) {
                initialCountries.push({
                    country,
                    subDestinations: [city],
                });
            } else {
                initialCountries[countryIndex].subDestinations.push(city);
            }
        });

        return {
            initialCountries,
        };
    } catch (error) {
        console.error(error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Error occurred while fetching listings',
        });
    }
});
