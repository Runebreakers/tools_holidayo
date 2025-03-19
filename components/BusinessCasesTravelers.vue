<template>
    <div class="flex justify-between gap-6">
        <!-- Right side -->
        <div class="space-y-6">
            <div class="grid grid-cols-3 gap-6">
                <template v-for="person in people" :key="person.id">
                    <div class="card bg-base-100 card-bordered">
                        <div class="card-body gap-0">
                            <div class="items-center space-y-6">
                                <div class="mt-8 space-y-4 text-center">
                                    <div class="avatar">
                                        <div class="w-24 rounded-full">
                                            <img
                                                :src="
                                                    getAvatar(person.personType)
                                                "
                                                alt="Avatar"
                                            />
                                        </div>
                                    </div>
                                    <div
                                        class="flex flex-col items-center gap-4"
                                    >
                                        <h2 class="card-title font-semibold">
                                            {{ person.name }}
                                        </h2>
                                        <div class="flex items-center gap-2">
                                            <span class="font-regular"
                                                >{{ person.progress }}%</span
                                            >
                                            <progress
                                                class="progress w-36"
                                                :class="person.progressClass"
                                                :value="person.progress"
                                                max="100"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div class="bg-base-content/10 mx-1 h-px" />
                                <div class="space-y-3">
                                    <div
                                        v-for="(value, key) in person.details"
                                        :key="key"
                                        class="flex gap-2 items-center"
                                    >
                                        <span class="font-semibold"
                                            >{{ key }}:</span
                                        >
                                        <span>{{ value || '' }}</span>
                                    </div>
                                </div>
                                <div class="justify-center flex">
                                    <button class="btn btn-sm">Upraviť</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
                <NuxtLink
                    to="#"
                    class="card card-bordered border-dashed border-gray-400"
                >
                    <div
                        class="card-body gap-0 items-center justify-center h-full"
                    >
                        <div
                            class="rounded-xl bg-gray-200 h-16 w-16 flex items-center justify-center"
                        >
                            <Icon
                                icon="tabler:plus"
                                class="text-gray-500/60 h-8 w-8"
                            />
                        </div>
                    </div>
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {computed} from 'vue';
import avatarMen from '@/assets/images/Avatar-men.jpg';
import avatarWomen from '@/assets/images/Avatar-women.jpg';
import avatarBoy from '@/assets/images/Avatar-boy.jpg';
import avatarGirl from '@/assets/images/Avatar-girl.jpg';
import avatarUnknown from '@/assets/images/Avatar-unknown.jpg';

const getAvatar = (personType?: string) => {
    const avatars: Record<string, string> = {
        Man: avatarMen,
        Woman: avatarWomen,
        Boy: avatarBoy,
        Girl: avatarGirl,
    };
    return personType ? avatars[personType] || avatarUnknown : avatarUnknown;
};

const people = computed(() => {
    return [
        {
            id: 1,
            name: 'John Doe',
            personType: 'Man',
            details: {
                Email: 'john.doe@gmail.com',
                Tel: '+421 905 123 456',
                'Dátum narodenia': '',
                Národnosť: 'SK',
                Adresa: 'Na kopci 11, 114 24 Bratislava',
                'Cestovný doklad': 'Pas',
            },
        },
        {
            id: 2,
            name: 'Jane Doe',
            personType: 'Woman',
            details: {
                Email: 'jane.doe@gmail.com',
                Tel: '+421 905 654 321',
                'Dátum narodenia': '15.08.1992',
                Národnosť: 'SK',
                Adresa: '',
                'Cestovný doklad': '',
            },
        },
        {
            id: 3,
            name: 'Tommy Doe',
            personType: 'Boy',
            details: {
                'Dátum narodenia': '10.05.2012',
                Vek: '12',
                Národnosť: 'SK',
                Adresa: '',
                'Cestovný doklad': 'Pas',
            },
        },
        {
            id: 4,
            name: 'Lisa Doe',
            personType: '',
            details: {
                'Dátum narodenia': '20.11.2020',
                Vek: '4',
                Národnosť: 'SK',
                Adresa: '',
                'Cestovný doklad': 'Pas',
            },
        },
    ].map(person => {
        const totalFields = Object.keys(person.details).length;
        const filledFields = Object.values(person.details).filter(
            val => val !== '',
        ).length;
        const progress = Math.round((filledFields / totalFields) * 100);

        return {
            ...person,
            progress,
            progressClass:
                progress >= 80
                    ? 'progress-success'
                    : progress >= 50
                      ? 'progress-info'
                      : 'progress-warning',
        };
    });
});
</script>
