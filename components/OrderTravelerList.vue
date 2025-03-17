<template>
    <div class="overflow-x-auto rounded-lg bg-base-100">
        <h2 class="font-semibold text-lg p-4">Cestujúci</h2>
        <!-- Travelers Table -->
        <table class="table">
            <!-- Table Head -->
            <thead>
                <tr>
                    <th>Meno cestujúceho</th>
                    <th>Objednávatel</th>
                    <th>Národnost</th>
                    <th>Dátum narodenia</th>
                </tr>
            </thead>
            <!-- Table Body -->
            <tbody>
                <tr v-for="(traveler, index) in travelers" :key="index">
                    <td>
                        <div class="flex items-center gap-3">
                            <div class="avatar">
                                <div class="mask mask-squircle h-8 w-8">
                                    <img
                                        :src="
                                            traveler.avatar ||
                                            'https://avatar.iran.liara.run/public/37'
                                        "
                                        alt="Avatar"
                                    />
                                </div>
                            </div>
                            <div>
                                <div class="font-semibold">
                                    {{ traveler.name }}
                                </div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <span
                            v-if="traveler.isOrderingPerson"
                            class="rounded-full flex items-center justify-center w-6 h-6 p-[1px] bg-opacity-20 bg-success"
                        >
                            <Icon
                                icon="heroicons:shield-check"
                                class="w-5 h-5 text-success"
                            />
                        </span>
                    </td>
                    <td>{{ traveler.nationality }}</td>
                    <td>{{ formatDate(traveler.dateOfBirth) }}</td>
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
    travelers: Array<{
        name: string;
        isOrderingPerson: boolean;
        nationality: string;
        dateOfBirth: string;
        avatar?: string;
    }>;
}>();
</script>
