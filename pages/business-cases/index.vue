<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs title="Business cases" />
        <!-- Business Cases Table -->
        <div class="overflow-x-auto rounded-lg bg-base-100">
            <!-- Filters -->
            <div class="flex items-center justify-between gap-2 m-6">
                <!-- Search Bar -->
                <div class="flex items-center gap-2 max-w-[3500px]">
                    <label
                        class="input input-bordered input-sm flex items-center gap-2 w-fit"
                    >
                        <input
                            v-model="searchQuery"
                            type="text"
                            class="grow"
                            placeholder="Zadajte meno, ID alebo email"
                            @keyup.enter="onSearch"
                        />
                        <Icon
                            icon="tabler:search"
                            class="text-gray-500 w-4 h-4"
                        />
                    </label>
                    <button class="btn btn-primary btn-sm" @click="onSearch">
                        Hľadať
                    </button>
                </div>
                <!-- Dropdowns -->
                <select
                    v-model="selectedStatus"
                    class="select select-bordered select-sm w-full max-w-xs"
                >
                    <option value="">Všetky statusy</option>
                    <option
                        v-for="status in allStatuses"
                        :key="status"
                        :value="status"
                    >
                        {{ getBusinessCaseStatusLabel(status) }}
                    </option>
                </select>
                <select
                    v-model="selectedFilterAgencyId"
                    class="select select-bordered select-sm w-full max-w-xs"
                >
                    <option value="">Všetci agenti</option>
                    <option
                        v-for="agency in allAgencies"
                        :key="agency.id"
                        :value="agency.id"
                    >
                        {{ agency.first_name }} {{ agency.last_name }}
                    </option>
                </select>
                <!-- Add new button -->
                <div>
                    <NewBusinessCaseDrawer
                        @create-business-case-success="fetchBusinessCases"
                    />
                </div>
            </div>
            <table class="table">
                <!-- Table Head -->
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Zákazník</th>
                        <th>Status</th>
                        <th>Agent</th>
                        <th>Posledná poznámka</th>
                        <th />
                    </tr>
                </thead>

                <!-- Table Body -->
                <tbody>
                    <!-- Iterate over orders -->
                    <tr
                        v-for="businessCaseItem in businessCaseItems.filter(
                            item => {
                                if (selectedStatus) {
                                    return item.status === selectedStatus;
                                }
                                return true;
                            },
                        )"
                        :key="businessCaseItem.id"
                    >
                        <NuxtLink
                            :to="`/business-cases/${businessCaseItem.id}`"
                        >
                            <td class="justify-center items-center">
                                <span class="text-gray-500"
                                    >#{{ businessCaseItem.id }}</span
                                >
                            </td>
                        </NuxtLink>
                        <td>
                            <div class="flex items-center gap-3">
                                <!-- <div class="avatar">
                                    <div class="mask mask-squircle h-12 w-12">
                                        <img
                                            :src="'https://avatar.iran.liara.run/public/37'"
                                            alt="Avatar"
                                        />
                                    </div>
                                </div> -->
                                <div>
                                    <div class="font-semibold">
                                        {{ businessCaseItem.name }}
                                        {{ businessCaseItem.surname }}
                                    </div>
                                    <div class="text-sm opacity-50">
                                        {{ businessCaseItem.email }}
                                    </div>
                                </div>
                            </div>
                        </td>
                        <td>
                            <div
                                :class="[
                                    'rounded-[6px] py-[4px] px-[6px] justify-center items-center text-sm inline-block',
                                    getBusinessCasePrimaryColor(
                                        businessCaseItem,
                                        'text',
                                    ),
                                    getBusinessCaseSecondaryColor(
                                        businessCaseItem,
                                        'bg',
                                    ),
                                ]"
                            >
                                {{
                                    getBusinessCaseStatusLabel(
                                        businessCaseItem.status,
                                    )
                                }}
                            </div>
                        </td>
                        <td>
                            <div
                                v-if="businessCaseItem.agency !== null"
                                class="flex items-center gap-2"
                            >
                                <div class="avatar">
                                    <div
                                        class="mask mask-squircle h-[38px] w-[38px]"
                                    >
                                        <img
                                            v-if="
                                                businessCaseItem.agency?.avatar
                                            "
                                            :src="
                                                businessCaseItem.agency
                                                    ?.avatar ??
                                                'https://avatar.iran.liara.run/public/37'
                                            "
                                            alt="Avatar"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div
                                        class="font-semibold text-gray-500 uppercase"
                                    >
                                        {{
                                            businessCaseItem.agency
                                                ?.first_name?.[0] ?? ''
                                        }}
                                        {{
                                            businessCaseItem.agency
                                                ?.last_name?.[0] ?? ''
                                        }}
                                        {{
                                            businessCaseItem.agency
                                                ?.last_name?.[1] ?? ''
                                        }}
                                    </div>
                                </div>
                            </div>
                        </td>
                        <td>
                            <span class="text-sm">{{
                                getLatestBusinessCaseNote(businessCaseItem)
                            }}</span>
                        </td>
                        <th>
                            <button class="btn btn-ghost btn-sm px-2">
                                <Icon
                                    icon="tabler:dots-vertical"
                                    class="w-5 h-5"
                                />
                            </button>
                        </th>
                    </tr>
                </tbody>
            </table>
            <!-- Pagination Controls -->
            <div class="flex justify-end m-6">
                <div class="join">
                    <button
                        class="join-item btn btn-sm"
                        :disabled="page === 1"
                        @click="prevPage"
                    >
                        «
                    </button>
                    <button class="join-item btn btn-sm">
                        Page {{ page }} of {{ totalPages }}
                    </button>
                    <button
                        class="join-item btn btn-sm"
                        :disabled="page === totalPages"
                        @click="nextPage"
                    >
                        »
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref, onMounted, watch} from 'vue';
import Breadcrumbs from '~/components/Breadcrumbs.vue';
import {Icon} from '@iconify/vue';
import type {BusinessCase} from '~/models/BusinessCases';

const page = ref(1);
const pageSize = ref(10);
const total = ref(0);
const totalPages = ref(0);
const searchQuery = ref('');
const selectedStatus = ref('');
const maxItemsPerPage = 10;
const businessCaseItems = ref<BusinessCase[]>([]);
const allStatuses = ref<string[]>([
    'in_progress',
    'reservation',
    'paid',
    'ended',
    'closed',
]);
const allAgencies = ref<
    {
        id: string;
        first_name: string | null;
        last_name: string | null;
        avatar: string | null;
    }[]
>([]);
const selectedFilterAgencyId = ref<string>('');

const getLatestBusinessCaseNote = (item: BusinessCase) => {
    if (item.businessCaseNotes.length > 0) {
        return item.businessCaseNotes[item.businessCaseNotes.length - 1];
    }
    return '';
};

const getBusinessCasePrimaryColor = (
    item: BusinessCase,
    type: 'bg' | 'text',
) => {
    switch (item.status) {
        case 'in_progress':
            return `${type}-green-500`;
        case 'reservation':
            return '';
        case 'paid':
            return '';
        case 'ended':
            return '';
        case 'closed':
            return '';
        default:
            return '';
    }
};

const getBusinessCaseSecondaryColor = (
    item: BusinessCase,
    type: 'bg' | 'text',
) => {
    switch (item.status) {
        case 'in_progress':
            return `${type}-green-100`;
        case 'reservation':
            return '';
        case 'paid':
            return '';
        case 'ended':
            return '';
        case 'closed':
            return '';
        default:
            return '';
    }
};

const getBusinessCaseStatusLabel = (status: string) => {
    switch (status) {
        case 'in_progress':
            return 'Rozpracované';
        case 'reservation':
            return 'Rozpracované';
        case 'paid':
            return 'Zaplatené';
        case 'ended':
            return 'Ukončené';
        case 'closed':
            return 'Uzavreté';
        default:
            return '';
    }
};

const fetchBusinessCases = async () => {
    try {
        const response = await $fetch('/api/business-cases', {
            params: {
                page: page.value,
                pageSize: pageSize.value,
                search: searchQuery.value,
                status: selectedStatus.value,
            },
        });

        businessCaseItems.value = response.data;
        response.data.forEach(v => {
            if (v.agency) {
                allAgencies.value.push(v.agency);
            }
        });
        total.value = response.total;
        totalPages.value = Math.ceil(response.total / maxItemsPerPage);
        console.log(allAgencies.value);
    } catch (error) {
        console.error('Error fetching orders:', error);
        // Handle error appropriately
    }
};

onMounted(() => {
    fetchBusinessCases();
});

// Watcher for page and status changes only
watch([page, selectedStatus], () => {
    fetchBusinessCases();
});

// Pagination Methods
const prevPage = () => {
    if (page.value > 1) {
        page.value--;
    }
};

const nextPage = () => {
    if (page.value < totalPages.value) {
        page.value++;
    }
};

// Search Method
const onSearch = () => {
    page.value = 1; // Reset to first page on new search
    fetchBusinessCases();
};
</script>
