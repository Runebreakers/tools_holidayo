import {serverSupabaseServiceRole} from '#supabase/server';
import {getRouterParam} from 'h3';
import type {Database} from '~/types/database.types';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole<Database>(event);
    const businessCaseId = getRouterParam(event, 'id');
    const businessCaseIdAsNumber = Number(businessCaseId);

    if (!businessCaseId || isNaN(businessCaseIdAsNumber)) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid or missing ID',
        });
    }

    const {data, error} = await supabase
        .from('BUSINESS_CASES')
        .select(
            `
            *,
            BUSINESS_CASES_EVENTS (*),
            BUSINESS_CASE_NOTES (*),
            TAILORED_VACATIONS_SUBMISSION (*)
        `,
        )
        .eq('id', businessCaseIdAsNumber)
        .single();

    if (error) {
        console.error(
            'Error fetching messages for business case id',
            businessCaseId,
            error,
        );
        throw createError({statusCode: 500, statusMessage: error.message});
    }

    const {data: userData} = await supabase.auth.admin.getUserById(
        data.sb_agent_id,
    );
    const agency = userData?.user;
    const name = agency?.email?.split('@')?.[0] ?? '';

    const businessCaseNotes = [];
    for (const note of data.BUSINESS_CASE_NOTES.sort(
        (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )) {
        const {data: noteAgency} = await supabase.auth.admin.getUserById(
            note.sb_agent_id,
        );
        const agencyName = noteAgency?.user?.email?.split('@')?.[0] ?? '';
        businessCaseNotes.push({
            ...note,
            agencyName,
        });
    }

    const response = {
        ...data,
        businessCaseNotes,
        tailoredVacationsSubmission: data.TAILORED_VACATIONS_SUBMISSION,
        agency: {
            name,
        },
    };

    return response;
});
