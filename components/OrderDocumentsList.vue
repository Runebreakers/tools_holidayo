<template>
    <div class="overflow-x-auto rounded-lg bg-base-100">
        <!-- Header -->
        <h2 class="font-semibold text-lg p-4">Dokumenty</h2>
        <div class="card bg-base-100 card-bordered m-4">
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
        <!-- Documents Table -->
        <table class="table">
            <!-- Table Head -->
            <thead>
                <tr>
                    <th>Názov</th>
                    <th>Vytvorené</th>
                    <th />
                    <!-- For the CTA button -->
                </tr>
            </thead>
            <!-- Table Body -->
            <tbody>
                <tr v-for="document in documents" :key="document.url">
                    <td>
                        <div class="flex items-center gap-3">
                            <div class="avatar">
                                <div class="mask mask-squircle h-12 w-12">
                                    <img
                                        :src="getDocumentIcon(document.type)"
                                        alt="Document Icon"
                                    />
                                </div>
                            </div>
                            <span class="font-semibold text-primary">{{
                                document.name
                            }}</span>
                        </div>
                    </td>
                    <td>{{ formatDate(document.createdAt) }}</td>
                    <td>
                        <NuxtLink :to="document.url" external>
                            <button class="btn btn-circle btn-sm">
                                <Icon
                                    icon="heroicons:arrow-top-right-on-square"
                                    class="w-4 h-4"
                                />
                            </button>
                        </NuxtLink>
                    </td>
                </tr>
                <tr v-for="document in uploadedAttachments" :key="document.url">
                    <td>
                        <div class="flex items-center gap-3">
                            <div class="avatar">
                                <div class="mask mask-squircle h-12 w-12">
                                    <img
                                        :src="getDocumentIcon(document.type)"
                                        alt="Document Icon"
                                    />
                                </div>
                            </div>
                            <span class="font-semibold text-primary">{{
                                document.name
                            }}</span>
                        </div>
                    </td>
                    <td>{{ formatDate(document.createdAt) }}</td>
                    <td>
                        <NuxtLink :to="document.url" external>
                            <button class="btn btn-circle btn-sm">
                                <Icon
                                    icon="heroicons:arrow-top-right-on-square"
                                    class="w-4 h-4"
                                />
                            </button>
                        </NuxtLink>
                    </td>
                    <th>
                        <button
                            @click="deleteAttachment(document.name)"
                            class="btn btn-ghost btn-sm px-2"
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
</template>

<script setup lang="ts">
import {toast} from '@steveyuowo/vue-hot-toast';
import {defineProps, defineEmits} from 'vue';
import {formatDate} from '@/utils/date';

const supabase = useSupabaseClient();

const emits = defineEmits<{
    (e: 'upload-document-success' | 'delete-document-success'): void;
}>();

// Props Definition
const {orderId} = defineProps<{
    documents: Array<{
        type: string;
        name: string;
        createdAt: string;
        url: string;
    }>;
    uploadedAttachments: Array<{
        type: string;
        name: string;
        createdAt: string;
        url: string;
    }>;
    orderId: string;
}>();

const getDocumentIcon = (type: string) => {
    // Return the icon URL based on the document type
    // You can customize this function to return different icons for different types
    switch (type) {
        case 'pdf':
            return '/img/pdf-icon.png';
        case 'doc':
        case 'docx':
            return '/img/word-icon.png';
        case 'jpg':
        case 'jpeg':
        case 'png':
            return '/img/image-icon.png';
        default:
            return '/img/file-icon.png';
    }
};

const handleSelectPhoto = async (e: Event) => {
    const fileList = (e.target as HTMLInputElement).files;

    if (!fileList || fileList.length === 0) return;

    const newFiles = Array.from(fileList);

    await processFile(newFiles[0]);
};

const processFile = async (file: File) => {
    const fileName = `${file.name}_${Date.now()}`;
    const {error} = await supabase.storage
        .from(`holidayo-orders/${orderId}`)
        .upload(fileName, file, {contentType: file.type});
    if (error) {
        console.log(error);
        toast.error(`File upload failed for: ${file.name} ${error}`);

        return '';
    } else {
        toast.success(`Successfully uploaded ${file.name} ${orderId}`);
    }
    emits('upload-document-success');
};

const deleteAttachment = async (attachmentName: string) => {
    const {error} = await supabase.storage
        .from(`holidayo-orders`)
        .remove([`${orderId}/${attachmentName}`]);
    if (error) {
        console.log(error);
        toast.error(`File delete failed for: ${attachmentName}`);

        return '';
    } else {
        toast.success(`Successfully deleted ${attachmentName}`);
    }
    emits('delete-document-success');
};
</script>
