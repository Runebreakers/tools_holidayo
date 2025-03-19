import {defineEventHandler, createError} from 'h3';
import type { Badges } from '~/types/client/vacations';
import {getAppRequestUrl} from '~/utils/getRequestUrl';


export default defineEventHandler(async event => {
    try {
        const url = `${getAppRequestUrl()}/api/vacations/filters/vacation-types`;
        const res = await fetch(url);

        const initialTypes = await res.json() as {
            id: string;
            title: Badges;
            icon: string;
        }[]; 

        if (!res.ok) {
            console.log(initialTypes)
            throw createError({
                statusCode: 500,
                statusMessage: 'Error occurred while fetching listings',
            });
        }

        return {
            initialTypes: initialTypes.map(type => type.title),
        };
    } catch (error) {
        console.error(error);
        throw createError({
            statusCode: 500,
            statusMessage: 'Error occurred while fetching listings',
        });
    }
});
