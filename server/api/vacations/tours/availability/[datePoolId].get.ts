import {serverSupabaseServiceRole} from '#supabase/server';
import {getRouterParam} from 'h3';
import type {Database} from '~/types/database.types';
import {getAppRequestUrl} from '~/utils/getRequestUrl';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);
    const datePoolId = getRouterParam(event, 'datePoolId');

    if (!datePoolId) {
        throw createError({statusCode: 400, statusMessage: 'Missing ID'});
    }

    const query = getQuery(event);

    const adults = query.adults ? parseInt(query.adults as string, 10) : 2;
    const childrenAges = query.children_ages?.toString();
    const childrenAgesArray = childrenAges ? childrenAges.split(',') : [];

    const childrenWithoutInfants = childrenAgesArray.filter(
        age => parseInt(age, 10) >= 2,
    );
    const children = childrenWithoutInfants.length;

    const {data, error} = await supabase
        .from('VACATION_DATES')
        .select('external_date_id, catering, room_type')
        .eq('date_pool_id', datePoolId)
        .eq('adults', adults)
        .eq('children', children);

    if (error) {
        console.error('Error fetching availability data', error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Error fetching availability data',
        });
    }

    console.log('Checking availability for dates:', data);

    const baseAvailabilityUrl = `${getAppRequestUrl()}/api/vacations/by-tour/{{external_date_id}}/check-price?adults=${adults}&childrenAges=${childrenAges}`;

    const promises = data.map(async date => {
        const availabilityUrl = baseAvailabilityUrl.replace(
            '{{external_date_id}}',
            date.external_date_id,
        );
        const availabilityResponse = await fetch(availabilityUrl);
        const availabilityData = (await availabilityResponse.json()) as {
            available: boolean;
            addons: {
                id: string;
                name: string;
                discountedPrice: string;
                price: string;
                count: number;
            }[];
        };
        return {
            availability: availabilityData,
            catering: date.catering,
            roomType: date.room_type,
            externalDateId: date.external_date_id,
        };
    });

    const availabilityData = await Promise.all(promises);

    return availabilityData;
});
