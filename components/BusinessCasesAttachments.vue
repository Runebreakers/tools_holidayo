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
                    <input type="file" name="file_upload" class="hidden" />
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
                            <tr>
                                <td>
                                    <div class="flex items-center gap-3">
                                        <Icon
                                            icon="tabler:file-type-pdf"
                                            class="text-error w-8 h-8"
                                        />
                                        <span
                                            class="font-semibold text-primary"
                                        >
                                            Passport.pdf
                                        </span>
                                    </div>
                                </td>
                                <td class="justify-end text-end">24.11.2024</td>
                            </tr>

                            <tr>
                                <td>
                                    <div class="flex items-center gap-3">
                                        <Icon
                                            icon="tabler:table"
                                            class="text-success w-8 h-8"
                                        />
                                        <span
                                            class="font-semibold text-primary"
                                        >
                                            Document-sheet.xls
                                        </span>
                                    </div>
                                </td>
                                <td class="justify-end text-end">24.11.2024</td>
                            </tr>

                            <tr>
                                <td>
                                    <div class="flex items-center gap-3">
                                        <Icon
                                            icon="tabler:photo"
                                            class="text-warning w-8 h-8"
                                        />
                                        <span
                                            class="font-semibold text-primary"
                                        >
                                            Passport.jpg
                                        </span>
                                    </div>
                                </td>
                                <td class="justify-end text-end">24.11.2024</td>
                            </tr>

                            <tr>
                                <td>
                                    <div class="flex items-center gap-3">
                                        <Icon
                                            icon="tabler:file-text"
                                            class="text-info w-8 h-8"
                                        />
                                        <span
                                            class="font-semibold text-primary"
                                        >
                                            Passport.doc
                                        </span>
                                    </div>
                                </td>
                                <td class="justify-end text-end">24.11.2024</td>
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
const {bcId} = defineProps<{bcId: string}>();
const getAllAttachments = async () => {
    await $fetch(`/api/business-cases/attachments`, {
        method: 'GET',
        params: {
            businessCaseId: bcId,
        },
    });
};

onMounted(() => {
    getAllAttachments();
});
</script>
