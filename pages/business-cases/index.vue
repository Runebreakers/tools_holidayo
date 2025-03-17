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
                        {{
                            businessCaseStatusMapping[
                                status as keyof typeof businessCaseStatusMapping
                            ].title
                        }}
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
                        :business-case="currentBusinessCase || undefined"
                        @bc-modal-close="currentBusinessCase = null"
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
                        v-for="businessCaseItem in sortedBusinessCases.filter(
                            item => {
                                if (selectedStatus) {
                                    return item.status === selectedStatus;
                                }
                                return true;
                            },
                        )"
                        :key="businessCaseItem.id"
                        class="hover:bg-gray-50 cursor-pointer"
                        @click="navigateToBusinessCase(businessCaseItem.id)"
                    >
                        <td class="justify-center items-center">
                            <NuxtLink
                                :to="`/business-cases/${businessCaseItem.id}`"
                            >
                                <span class="text-gray-500"
                                    >#{{ businessCaseItem.id }}</span
                                ></NuxtLink
                            >
                        </td>
                        <td>
                            <NuxtLink
                                :to="`/business-cases/${businessCaseItem.id}`"
                            >
                                <div class="flex items-center gap-3">
                                    <!-- <div class="avatar">
                                    <div class="mask mask-squircle h-12 w-12">
                                        <img
                                            :src="'https://avatar.iran.liara.run/public/37'"
                                            alt="Avatar"
                                        >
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
                            </NuxtLink>
                        </td>
                        <td>
                            <NuxtLink
                                :to="`/business-cases/${businessCaseItem.id}`"
                            >
                                <div
                                    class="rounded-[6px] py-[4px] px-[6px] justify-center items-center text-sm inline-block"
                                    :class="{
                                        'text-green-500 bg-green-100':
                                            businessCaseItem.status ===
                                                'in_progress' ||
                                            businessCaseItem.status ===
                                                'reservation',
                                        'text-gray-500 bg-gray-100':
                                            businessCaseItem.status ===
                                                'ended' ||
                                            businessCaseItem.status ===
                                                'closed',
                                        'text-orange-500 bg-orange-100':
                                            businessCaseItem.status === 'paid',
                                    }"
                                >
                                    {{
                                        businessCaseStatusMapping[
                                            businessCaseItem.status
                                        ].title
                                    }}
                                </div>
                            </NuxtLink>
                        </td>
                        <td>
                            <NuxtLink
                                :to="`/business-cases/${businessCaseItem.id}`"
                            >
                                <div
                                    v-if="businessCaseItem.agency !== null"
                                    class="flex items-center gap-2"
                                >
                                    <div class="avatar">
                                        <div
                                            class="mask mask-squircle h-[38px] w-[38px]"
                                        >
                                            <img
                                                :src="'https://avatar.iran.liara.run/public/37'"
                                                alt="Avatar"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <!-- <div
                                        v-if="
                                            !!businessCaseItem.agency
                                                ?.first_name &&
                                            !!businessCaseItem.agency?.last_name
                                        "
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
                                    </div> -->
                                        <div
                                            class="font-semibold text-gray-500 uppercase"
                                        >
                                            {{
                                                businessCaseItem.agency?.name ??
                                                ''
                                            }}
                                        </div>
                                    </div>
                                </div>
                            </NuxtLink>
                        </td>
                        <td>
                            <NuxtLink
                                :to="`/business-cases/${businessCaseItem.id}`"
                            >
                                <span class="text-sm">{{
                                    getLatestBusinessCaseNote(businessCaseItem)
                                }}</span>
                            </NuxtLink>
                        </td>
                        <th>
                            <button
                                class="btn btn-ghost btn-sm px-2"
                                @click.stop="onEditBC(businessCaseItem)"
                            >
                                <Icon
                                    icon="tabler:edit"
                                    class="w-5 h-5 text-primary"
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
import {ref, onMounted, watch, computed} from 'vue';
import Breadcrumbs from '~/components/Breadcrumbs.vue';
import {Icon} from '@iconify/vue';
import {
    businessCaseStatusMapping,
    type BusinessCase,
} from '~/types/client/business-cases';
import {useRouter} from 'vue-router';

const sortedBusinessCases = computed(() => {
    return businessCaseItems.value
        .filter(
            item =>
                !selectedStatus.value || item.status === selectedStatus.value,
        )
        .sort((a, b) => b.id - a.id); // Sort by ID descending
});

const router = useRouter();

const navigateToBusinessCase = (id: number | string) => {
    router.push(`/business-cases/${id}`);
};

const page = ref(1);
const pageSize = ref(20);
const total = ref(0);
const totalPages = ref(0);
const searchQuery = ref('');
const selectedStatus = ref('');
const maxItemsPerPage = 20;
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
const currentBusinessCase = ref<BusinessCase | null>(null);

const getLatestBusinessCaseNote = (item: BusinessCase) => {
    if (item.businessCaseEvents.length > 0) {
        return item.businessCaseEvents[item.businessCaseEvents.length - 1].text;
    }
    return '';
};

const onEditBC = (businessCase: BusinessCase) => {
    currentBusinessCase.value = businessCase;
    document.getElementById('my-drawer')?.click();
};

const fetchBusinessCases = async () => {
    try {
        const response = await $fetch('/api/business-cases', {
            params: {
                page: page.value,
                pageSize: pageSize.value,
                search: searchQuery.value,
                status: selectedStatus.value,
                order: 'desc',
            },
        });

        businessCaseItems.value = response.data as unknown as BusinessCase[];
        response.data.forEach(v => {
            if (!v.agency) {
                return;
            }
            const isIncluded = allAgencies.value
                .map(v => v.id)
                .includes(v.agency?.id);

            if (v.agency && !isIncluded) {
                allAgencies.value.push(v.agency);
            }
        });
        total.value = response.total;
        totalPages.value = Math.ceil(response.total / maxItemsPerPage);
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
