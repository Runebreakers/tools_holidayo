import {serverSupabaseServiceRole} from '#supabase/server';

export default defineEventHandler(async event => {
    const supabase = await serverSupabaseServiceRole(event);

    const payload = await readBody(event);

    if (!payload.id) {
        return 'Missing required field';
    }

    const {error} = await supabase
        .from('TAILORED_VACATIONS_SUBMISSION')
        .update(payload)
        .eq('id', payload.id);

    if (error) {
        console.log(error);
        return 'Error while updating vacation submission';
    }

    return 'success';
});
