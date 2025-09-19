<template>
    <div class="space-y-6">
        <div class="card bg-base-100 card-bordered">
            <div class="p-4">
                <label
                    class="flex flex-col justify-center rounded-xl p-4 items-center w-full h-fit gap-4 transition border-2 border-base-300 border-dashed appearance-none cursor-pointer hover:border-gray-500 focus:outline-none"
                >
                    <div class="p-4 rounded-xl bg-base-200">
                        <Icon icon="tabler:upload" class="w-10 h-10" />
                    </div>
                    <span class="flex items-center space-x-2">
                        <span class="font-medium text-gray-500">
                            Sem presuňte súbory alebo ich nahrajte
                            <span class="text-primary underline"
                                >kliknutím</span
                            >
                        </span>
                    </span>
                    <input
                        type="file"
                        name="file_upload"
                        class="hidden"
                        @change="handleSelectPhoto"
                    />
                </label>
            </div>
        </div>

        <div class="card bg-base-100 card-bordered">
            <div class="p-4">
                <div class="mt-1">
                    <table class="table">
                        <!-- Table Head -->
                        <thead>
                            <tr>
                                <th>Názov</th>
                                <th class="justify-end text-end">Vytvorené</th>
                                <th />
                                <!-- For the CTA button -->
                            </tr>
                        </thead>
                        <!-- Table Body -->
                        <tbody>
                            <tr
                                v-for="attachment in attachments"
                                :key="attachment.id"
                            >
                                <td>
                                    <button @click="download(attachment.name)">
                                        <div class="flex items-center gap-3">
                                            <Icon
                                                v-if="attachment.type === 'pdf'"
                                                icon="tabler:file-type-pdf"
                                                class="text-error w-8 h-8"
                                            />
                                            <Icon
                                                v-if="attachment.type === 'doc'"
                                                icon="tabler:file-type-doc"
                                                class="text-blue-500 w-8 h-8"
                                            />
                                            <Icon
                                                v-if="
                                                    attachment.type === 'image'
                                                "
                                                icon="tabler:photo"
                                                class="text-green-500 w-8 h-8"
                                            />
                                            <Icon
                                                v-if="
                                                    attachment.type ===
                                                    'unknown'
                                                "
                                                icon="tabler:file"
                                                class="text-gray-600 w-8 h-8"
                                            />
                                            <span
                                                class="font-semibold text-primary"
                                            >
                                                {{ attachment.name }}
                                            </span>
                                        </div>
                                    </button>
                                </td>
                                <td class="justify-end text-end">
                                    {{
                                        dayjs(attachment.created_at).format(
                                            'DD.MM.YYYY',
                                        )
                                    }}
                                </td>
                                <th>
                                    <button
                                        class="btn btn-ghost btn-sm px-2"
                                        @click="
                                            deleteAttachment(attachment.name)
                                        "
                                    >
                                        <Icon
                                            icon="tabler:trash"
                                            class="w-5 h-5 text-red-500"
                                        />
                                    </button>
                                </th>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import {onMounted, defineProps} from 'vue';
import dayjs from 'dayjs';
import {toast} from '@steveyuowo/vue-hot-toast';

const {bcId} = defineProps<{bcId: string}>();
const supabase = useSupabaseClient();
const attachments = ref();

const handleSelectPhoto = async (e: Event) => {
    const fileList = (e.target as HTMLInputElement).files;

    if (!fileList || fileList.length === 0) return;

    const newFiles = Array.from(fileList);

    await processFile(newFiles[0]);
};

const getAllAttachments = async () => {
    const res = await $fetch(`/api/business-cases/attachments`, {
        method: 'GET',
        params: {
            businessCaseId: bcId,
        },
    });
    attachments.value = res;
};

const deleteAttachment = async (attachmentName: string) => {
    const {error} = await supabase.storage
        .from(`business-cases`)
        .remove([`${bcId}/${attachmentName}`]);
    if (error) {
        console.log(error);
        toast.error(`File delete failed for: ${attachmentName}`);

        return '';
    } else {
        toast.success(`Successfully deleted ${attachmentName}`);
    }
    await getAllAttachments();
};

const download = (attachmentName: string) => {
    getImageUrl(attachmentName).then(url => {
        window.open(url, '_blank');
    });
};

const getImageUrl = async (photoPath: string) => {
    const {data} = supabase.storage
        .from(`business-cases/${bcId}`)
        .getPublicUrl(photoPath);
    return data.publicUrl;
};

const processFile = async (file: File) => {
    const fileName = `${file.name}_${Date.now()}`;
    const {error} = await supabase.storage
        .from(`business-cases/${bcId}`)
        .upload(fileName, file, {contentType: file.type});
    if (error) {
        console.log(error);
        toast.error(`File upload failed for: ${file.name} ${error}`);

        return '';
    } else {
        toast.success(`Successfully uploaded ${file.name}`);
    }
    await getAllAttachments();
};

onMounted(() => {
    getAllAttachments();
});
</script>
