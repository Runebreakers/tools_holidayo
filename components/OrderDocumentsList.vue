<template>
    <div class="overflow-x-auto rounded-lg bg-base-100">
        <!-- Header -->
        <h2 class="font-semibold text-lg p-4">Dokumenty</h2>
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
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import {defineProps} from 'vue';
import {formatDate} from '@/utils/date';

// Props Definition
defineProps<{
    documents: Array<{
        type: string;
        name: string;
        createdAt: string;
        url: string;
    }>;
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
</script>
