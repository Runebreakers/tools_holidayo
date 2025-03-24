<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs title="Objednávky" />

        <!-- Orders Table -->
        <div class="overflow-x-auto rounded-lg bg-base-100">
            <!-- Filters -->
            <div class="flex items-center gap-2 m-4">
                <!-- Search Bar -->
                <div class="flex items-center gap-2 m-4">
                    <label
                        class="input input-bordered input-sm flex items-center gap-2 grow"
                    >
                        <input
                            v-model="searchQuery"
                            type="text"
                            class="grow"
                            placeholder="Search"
                            @keyup.enter="onSearch"
                        />
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 16 16"
                            fill="currentColor"
                            class="h-4 w-4 opacity-70"
                        >
                            <path
                                fill-rule="evenodd"
                                d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
                                clip-rule="evenodd"
                            />
                        </svg>
                    </label>
                    <button class="btn btn-primary btn-sm" @click="onSearch">
                        Hľadať
                    </button>

                    <div
                        v-if="selectedTab === '' || selectedTab === 'draft'"
                        class="flex flex-row gap-2"
                    >
                        <input
                            v-model="showDraftOrderWithoutCustomerName"
                            type="checkbox"
                            class="checkbox"
                        />
                        Nezobrazovať prázdne objednávky
                    </div>
                </div>
            </div>

            <!-- Status Tabs -->
            <div class="tabs tabs-boxed my-4">
                <!-- All Orders Tab -->
                <a
                    :class="[
                        'tab relative',
                        selectedTab === '' ? 'tab-active' : '',
                    ]"
                    @click="selectTab('')"
                >
                    Všetky
                    <span
                        v-if="totalNewOrders > 0"
                        class="badge badge-xs badge-error absolute top-0 right-0"
                    >
                        {{ totalNewOrders }}
                    </span>
                </a>
                <!-- Status-specific Tabs -->
                <a
                    v-for="(label, status) in statusToLabels"
                    :key="status"
                    :class="[
                        'tab relative',
                        selectedTab === status ? 'tab-active' : '',
                    ]"
                    @click="selectTab(status)"
                >
                    <span class="font-semibold">{{ label }}</span>
                    <!-- Show badge if there are new orders for this status -->
                    <span
                        v-if="newOrdersCount[status]"
                        class="badge badge-xs badge-error absolute top-0 right-0"
                    >
                        {{ newOrdersCount[status] }}
                    </span>
                </a>
            </div>

            <table class="table">
                <!-- Table Head -->
                <thead>
                    <tr>
                        <th>
                            <label>
                                <input type="checkbox" class="checkbox" />
                            </label>
                        </th>
                        <th>Objednávka</th>
                        <th>Zákazník</th>
                        <th>Zásah agenta</th>
                        <th>Stav</th>
                        <th>Platba</th>
                        <th>Cena</th>
                        <th />
                    </tr>
                </thead>

                <!-- Table Body -->
                <tbody v-if="!loading">
                    <!-- Iterate over orders -->
                    <tr
                        v-for="order in orders.filter(order => {
                            if (!showDraftOrderWithoutCustomerName) {
                                return order.status === 'draft' &&
                                    !order.customer.name
                                    ? false
                                    : true;
                            }
                            return true;
                        })"
                        :key="order.id"
                    >
                        <th>
                            <label>
                                <input type="checkbox" class="checkbox" />
                            </label>
                        </th>
                        <NuxtLink :to="`/orders/${order.bookingCode}`">
                            <td>
                                <span class="text-primary font-semibold">{{
                                    order.bookingCode
                                }}</span>
                                <br />
                                <span class="text-sm opacity-50">{{
                                    dayjs(order.date).format('DD.MM.YYYY hh:mm')
                                }}</span>
                            </td>
                        </NuxtLink>
                        <td>
                            <NuxtLink
                                :to="
                                    order.customer.sb_user_id
                                        ? `/customers/${order.customer.sb_user_id}`
                                        : '#'
                                "
                                class="flex items-center gap-3"
                            >
                                <div class="avatar">
                                    <div class="mask mask-squircle h-12 w-12">
                                        <img
                                            :src="
                                                !!order.customer.avatar
                                                    ? order.customer.avatar
                                                    : 'https://avatar.iran.liara.run/public/37'
                                            "
                                            alt="Avatar"
                                        />
                                    </div>
                                    <Icon
                                        v-if="!!order.customer.sb_user_id"
                                        color="green"
                                        icon="lets-icons:check-fill"
                                        class="w-6 h-6 swap-off fill-current absolute -right-2 -bottom-2"
                                    />
                                </div>
                                <div>
                                    <div class="font-semibold">
                                        {{ order.customer.name }}
                                    </div>
                                    <div class="text-sm opacity-50">
                                        {{ order.customer.email }}
                                    </div>
                                </div>
                            </NuxtLink>
                        </td>
                        <td>
                            <span
                                :class="[
                                    'font-semibold',
                                    'truncate',
                                    'badge',
                                    getAgentStatusColor(order.agentStatus)
                                        .badge,
                                ]"
                                >{{
                                    agentStatusToLabels[order.agentStatus]
                                }}</span
                            >
                        </td>
                        <td>
                            <div
                                :class="[
                                    'badge',
                                    getStatusColor(order.status).badge,
                                ]"
                            >
                                {{ getStatusText(order.status) }}
                            </div>
                        </td>
                        <td>
                            <div class="flex gap-2">
                                <span
                                    :class="[
                                        'rounded-full flex items-center justify-center w-6 h-6 p-[1px]',
                                        getPaymentStatusColor(
                                            order.paymentStatus,
                                        ).bg + ' bg-opacity-20',
                                    ]"
                                >
                                    <Icon
                                        icon="heroicons:check-circle"
                                        :class="[
                                            'w-5 h-5',
                                            getPaymentStatusColor(
                                                order.paymentStatus,
                                            ).text,
                                        ]"
                                    />
                                </span>
                                <span
                                    :class="[
                                        'font-bold',
                                        getPaymentStatusColor(
                                            order.paymentStatus,
                                        ).text,
                                    ]"
                                >
                                    {{
                                        paymentStatusToLabels[
                                            order.paymentStatus
                                        ] || order.paymentStatus
                                    }}
                                </span>
                            </div>
                        </td>
                        <td>
                            <span class="font-semibold"
                                >{{ order.price }} €</span
                            >
                        </td>
                        <th>
                            <NuxtLink :to="`/orders/${order.bookingCode}`">
                                <button class="btn btn-circle btn-sm">
                                    <Icon
                                        icon="heroicons:eye"
                                        class="w-4 h-4"
                                    />
                                </button>
                            </NuxtLink>
                        </th>
                    </tr>
                </tbody>
                <tbody v-else>
                    <tr>
                        <td colspan="12" class="text-center">
                            <div class="skeleton w-full h-16" />
                        </td>
                    </tr>
                    <tr>
                        <td colspan="12" class="text-center">
                            <div class="skeleton w-full h-16" />
                        </td>
                    </tr>
                    <tr>
                        <td colspan="12" class="text-center">
                            <div class="skeleton w-full h-16" />
                        </td>
                    </tr>
                    <tr>
                        <td colspan="12" class="text-center">
                            <div class="skeleton w-full h-16" />
                        </td>
                    </tr>
                    <tr>
                        <td colspan="12" class="text-center">
                            <div class="skeleton w-full h-16" />
                        </td>
                    </tr>
                    <tr>
                        <td colspan="12" class="text-center">
                            <div class="skeleton w-full h-16" />
                        </td>
                    </tr>
                </tbody>
            </table>
            <!-- Pagination Controls -->
            <div class="flex justify-center my-4">
                <div class="join">
                    <button
                        class="join-item btn"
                        :disabled="page === 1"
                        @click="prevPage"
                    >
                        «
                    </button>
                    <button class="join-item btn">
                        Page {{ page }} of {{ totalPages }}
                    </button>
                    <button
                        class="join-item btn"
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
import {ref, onMounted, onUnmounted, watch, computed} from 'vue';
import Breadcrumbs from '~/components/Breadcrumbs.vue';
import {Icon} from '@iconify/vue';
import {
    type OrderListItem,
    statusToLabels,
    paymentStatusToLabels,
    statusToColor,
    paymentStatusToColor,
    agentStatusToLabels,
    agentStatusToColor,
} from '~/types/client/orders';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const orders = ref<OrderListItem[]>([]);
const page = ref(1);
const pageSize = ref(10); // Keep pageSize limited to 10 or 50
const total = ref(0);
const totalPages = ref(0);
const searchQuery = ref('');
const selectedTab = ref<OrderListItem['status'] | ''>('');
const newOrdersCount = ref<Record<OrderListItem['status'], number>>(
    {} as Record<OrderListItem['status'], number>,
);
const latestUpdateTime = ref<string>(new Date().toISOString());
const showDraftOrderWithoutCustomerName = ref<boolean>(true);

const getStatusColor = (status: OrderListItem['status']) => {
    return (
        statusToColor[status] || {
            bg: 'bg-warning',
            text: 'text-warning',
            badge: 'badge-warning',
        }
    );
};

const getPaymentStatusColor = (status: OrderListItem['paymentStatus']) => {
    return (
        paymentStatusToColor[status] || {
            bg: 'bg-warning',
            text: 'text-warning',
            badge: 'badge-warning',
        }
    );
};

const getAgentStatusColor = (status: OrderListItem['agentStatus']) => {
    return (
        agentStatusToColor[status] || {
            bg: 'bg-warning',
            text: 'text-warning',
            badge: 'badge-warning',
        }
    );
};

const getStatusText = (status: OrderListItem['status']) => {
    return statusToLabels[status] || status;
};

const loading = ref(false);

const fetchOrders = async () => {
    loading.value = true;
    try {
        const response = await $fetch('/api/orders', {
            params: {
                page: page.value,
                pageSize: pageSize.value,
                search: searchQuery.value,
                status: selectedTab.value,
            },
        });

        orders.value = response.orders;
        total.value = response.total;
        totalPages.value = response.totalPages;

        // Update latestOrderDate with the most recent order date
        if (orders.value.length > 0) {
            latestUpdateTime.value = new Date().toISOString();
        }
    } catch (error) {
        console.error('Error fetching orders:', error);
    } finally {
        loading.value = false;
    }
};

const checkForNewOrders = async () => {
    try {
        if (!latestUpdateTime.value) {
            return;
        }

        const response = await $fetch('/api/orders', {
            params: {
                page: 1,
                pageSize: pageSize.value, // Keep pageSize limited
                createdAfter: latestUpdateTime.value,
            },
        });

        const newOrders = response.orders;

        // Update newOrdersCount for the relevant status
        newOrders.forEach((order: OrderListItem) => {
            if (newOrdersCount.value[order.status]) {
                newOrdersCount.value[order.status]++;
            } else {
                newOrdersCount.value[order.status] = 1;
            }
        });
    } catch (error) {
        console.error('Error checking for new orders:', error);
    }
};

const totalNewOrders = computed(() => {
    return Object.values(newOrdersCount.value).reduce(
        (sum, count) => sum + count,
        0,
    );
});

let intervalId: NodeJS.Timeout | undefined;

onMounted(() => {
    fetchOrders();

    intervalId = setInterval(() => {
        checkForNewOrders();
    }, 60000); // Check every minute
});

onUnmounted(() => {
    if (intervalId) {
        clearInterval(intervalId);
    }
});

// Watcher for page and selectedTab changes
watch([page], () => {
    fetchOrders();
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
    fetchOrders();
};

// Tab Selection Method
const selectTab = (status: OrderListItem['status'] | '') => {
    selectedTab.value = status;
    page.value = 1; // Reset to first page when tab changes

    // Reset new orders count for selected status
    if (status) {
        newOrdersCount.value[status] = 0;
    } else {
        // Reset all counts when "Všetky" tab is selected
        newOrdersCount.value = {} as Record<OrderListItem['status'], number>;
    }

    fetchOrders();
};
</script>
