import {serverSupabaseServiceRole} from '#supabase/server';
import {getQuery} from 'h3';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);
    const query = getQuery(event);

    if (!query.businessCaseId) {
        throw createError('No Id found');
    }
    const bcId = query.businessCaseId;
    const {data, error} = await supabase.storage
        .from('business-cases')
        .list(bcId.toString(), {
            offset: 0,
        });

    if (error) {
        throw createError(error.message);
    }

    return data.map(file => {
        return {
            name: file.name,
            id: file.id,
            type: getMediaType(file.metadata.mimetype),
            created_at: file.created_at,
        };
    });
});

const getMediaType = (metadata: string) => {
    if (metadata.toLowerCase().includes('image')) {
        return 'image';
    }
    if (metadata.toLowerCase().includes('pdf')) {
        return 'pdf';
    }
    if (metadata.toLowerCase().includes('doc')) {
        return 'doc';
    }
    return 'unknown';
};
