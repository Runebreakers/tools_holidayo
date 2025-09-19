<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs title="Business cases" />
        <!-- <BusinessCasesStats/> -->
        <!-- Business Cases Table -->
        <div class="overflow-x-auto rounded-lg bg-base-100 relative">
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
                        :business-case="
                            (currentBusinessCase as BusinessCase) || undefined
                        "
                        @bc-modal-close="currentBusinessCase = null"
                        @create-business-case-success="fetchBusinessCases"
                    />
                </div>
            </div>
            <!-- Pagination Controls -->
            <div class="absolute justify-end m-6 top-[70px] right-0 z-10">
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
            <table class="table">
                <!-- Table Head -->
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Zákazník</th>
                        <th>Status</th>
                        <th>Agent</th>
                        <th>Posledná akcia</th>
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
                            <span class="text-gray-500"
                                >#{{ businessCaseItem.id }}</span
                            >
                        </td>
                        <td>
                            <div class="flex items-center gap-3">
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
                                class="rounded-[6px] py-[4px] px-[6px] justify-center items-center text-sm inline-block"
                                :class="{
                                    'text-green-500 bg-green-100':
                                        businessCaseItem.status ===
                                            'in_progress' ||
                                        businessCaseItem.status ===
                                            'reservation',
                                    'text-gray-500 bg-gray-100':
                                        businessCaseItem.status === 'ended' ||
                                        businessCaseItem.status === 'closed',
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
                                            :src="'https://avatar.iran.liara.run/public/37'"
                                            alt="Avatar"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div
                                        class="font-semibold text-gray-500 uppercase"
                                    >
                                        {{
                                            (
                                                businessCaseItem.agency?.name ??
                                                ''
                                            ).slice(0, 4)
                                        }}
                                    </div>
                                </div>
                                <div
                                    v-if="
                                        businessCaseItem?.latest_note ||
                                        businessCaseItem?.additional_note
                                    "
                                    class="tooltip"
                                    :data-tip="
                                        businessCaseItem?.latest_note ||
                                        businessCaseItem?.additional_note
                                    "
                                >
                                    <Icon
                                        icon="tabler:message-dots"
                                        class="last-note w-5 h-5 text-primary"
                                    />
                                </div>
                            </div>
                        </td>
                        <td>
                            <div class="flex items-center gap-3">
                                <div
                                    class="relative rounded-full text-error bg-opacity-10 h-10 w-10 min-w-10 flex items-center justify-center"
                                    :class="{
                                        'bg-red-500 text-red-500':
                                            getLatestBusinessCaseEvent(
                                                businessCaseItem,
                                            )?.type === 'email',
                                        'bg-green-500 text-green-500':
                                            getLatestBusinessCaseEvent(
                                                businessCaseItem,
                                            )?.type === 'phone',
                                        'bg-primary text-primary':
                                            getLatestBusinessCaseEvent(
                                                businessCaseItem,
                                            )?.type === 'in_person',
                                    }"
                                >
                                    <Icon
                                        v-if="
                                            getLatestBusinessCaseEvent(
                                                businessCaseItem,
                                            )?.type
                                        "
                                        :icon="
                                            businessCaseEventTypeMapping[
                                                getLatestBusinessCaseEvent(
                                                    businessCaseItem,
                                                )?.type ?? 'email'
                                            ].icon
                                        "
                                        class="w-6 h-6"
                                    />
                                </div>
                                <div
                                    v-if="
                                        getLatestBusinessCaseEvent(
                                            businessCaseItem,
                                        )
                                    "
                                >
                                    <span
                                        v-if="
                                            getLatestBusinessCaseEvent(
                                                businessCaseItem,
                                            )?.created_at
                                        "
                                        class="text-xs text-gray-500 block"
                                    >
                                        {{
                                            dayjs(
                                                getLatestBusinessCaseEvent(
                                                    businessCaseItem,
                                                )?.created_at,
                                            ).format('DD.MM.YYYY, HH:mm')
                                        }}
                                    </span>
                                    <span
                                        class="text-sm break-all line-clamp-2"
                                    >
                                        {{
                                            getLatestBusinessCaseEvent(
                                                businessCaseItem,
                                            )?.text
                                        }}
                                    </span>
                                </div>
                            </div>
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
import {businessCaseEventTypeMapping} from '~/types/client/business-cases';
import {useRouter, useRoute} from 'vue-router';
import dayjs from 'dayjs';

const route = useRoute();
const router = useRouter();

// Sync page with query, default to 1 if not provided
const page = ref(Number(route.query.page) || 1);
const selectedStatus = ref((route.query.status as string) || '');
const searchQuery = ref((route.query.search as string) || '');
const selectedFilterAgencyId = ref((route.query.agencyId as string) || '');

watch([page, selectedStatus, selectedFilterAgencyId], () => {
    router.replace({
        query: {
            ...route.query, // Keep other existing query params
            page: page.value.toString(),
            status: selectedStatus.value || undefined, // Avoid empty string in query
            search: searchQuery.value || undefined,
            agencyId: selectedFilterAgencyId.value || undefined,
        },
    });
    fetchBusinessCases(); // Fetch new data based on updated filters
});

const sortedBusinessCases = computed(() => {
    return businessCaseItems.value
        .filter(
            item =>
                !selectedStatus.value || item.status === selectedStatus.value,
        )
        .filter(
            item =>
                item.id.toString().includes(searchQuery.value.toLowerCase()) ||
                item.name
                    ?.toString()
                    .includes(searchQuery.value.toLowerCase()) ||
                item.surname
                    ?.toString()
                    .includes(searchQuery.value.toLowerCase()) ||
                item.email
                    ?.toString()
                    .includes(searchQuery.value.toLowerCase()),
        )
        .sort((a, b) => b.id - a.id); // Sort by ID descending
});

const navigateToBusinessCase = (id: number | string) => {
    router.push(`/business-cases/${id}`);
};

type BusinessCaseList = Omit<BusinessCase, 'businessCaseNotes'>;

const pageSize = ref(20);
const total = ref(0);
const totalPages = ref(0);
const maxItemsPerPage = 20;
const businessCaseItems = ref<BusinessCaseList[]>([]);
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
const currentBusinessCase = ref<BusinessCaseList | null>(null);

const getLatestBusinessCaseEvent = (item: BusinessCaseList) => {
    if (item.businessCaseEvents.length > 0) {
        const latestEvent =
            item.businessCaseEvents[item.businessCaseEvents.length - 1];
        return latestEvent;
    }
    return null;
};

const onEditBC = (businessCase: BusinessCaseList) => {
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

        businessCaseItems.value =
            response.data as unknown as BusinessCaseList[];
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
    }
};

onMounted(() => {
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
