<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs title="Objednávky" />

        <!-- Orders Table -->
        <div class="overflow-x-auto rounded-lg bg-base-100">
            <!-- Filters -->
            <div class="flex items-center gap-2 m-4">
                <!-- Search Bar -->
                <div class="flex items-center gap-2 max-w-[350px] m-4">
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
                </div>
                <!-- Status Dropdown -->
                <select
                    v-model="selectedStatus"
                    class="select select-bordered select-sm w-full max-w-xs"
                    @change="onSearch"
                >
                    <option value="">Všetky statusy</option>
                    <option
                        v-for="(label, status) in statusToLabels"
                        :key="status"
                        :value="status"
                    >
                        {{ label }}
                    </option>
                </select>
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
                        <th>Business Case</th>
                        <th>Status</th>
                        <th>Platba</th>
                        <th>Cena</th>
                        <th />
                    </tr>
                </thead>

                <!-- Table Body -->
                <tbody>
                    <!-- Iterate over orders -->
                    <tr v-for="order in orders" :key="order.id">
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
                            <div class="flex items-center gap-3">
                                <div class="avatar">
                                    <div class="mask mask-squircle h-12 w-12">
                                        <img
                                            :src="
                                                order.customer.avatar ||
                                                'https://avatar.iran.liara.run/public/37'
                                            "
                                            alt="Avatar"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div class="font-semibold">
                                        {{ order.customer.name }}
                                    </div>
                                    <div class="text-sm opacity-50">
                                        {{ order.customer.email }}
                                    </div>
                                </div>
                            </div>
                        </td>
                        <td>
                            <span class="text-primary font-semibold">{{
                                order.businessCase
                            }}</span>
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

                <!-- Table Foot -->
                <tfoot>
                    <tr>
                        <th />
                        <th>Objednávka</th>
                        <th>Zákazník</th>
                        <th>Business Case</th>
                        <th>Status</th>
                        <th>Platba</th>
                        <th>Cena</th>
                        <th />
                    </tr>
                </tfoot>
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
import {ref, onMounted, watch} from 'vue';
import Breadcrumbs from '~/components/Breadcrumbs.vue';
import {Icon} from '@iconify/vue';
import {
    type OrderListItem,
    statusToLabels,
    paymentStatusToLabels,
    statusToColor,
    paymentStatusToColor,
} from '~/types/client/orders';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const orders = ref<OrderListItem[]>([]);
const page = ref(1);
const pageSize = ref(10);
const total = ref(0);
const totalPages = ref(0);
const searchQuery = ref('');
const selectedStatus = ref('');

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

const getStatusText = (status: OrderListItem['status']) => {
    return statusToLabels[status] || status;
};

const fetchOrders = async () => {
    try {
        const response = await $fetch('/api/orders', {
            params: {
                page: page.value,
                pageSize: pageSize.value,
                search: searchQuery.value,
                status: selectedStatus.value,
            },
        });

        orders.value = response.orders;
        total.value = response.total;
        totalPages.value = response.totalPages;
    } catch (error) {
        console.error('Error fetching orders:', error);
        // Handle error appropriately
    }
};

onMounted(() => {
    fetchOrders();
});

// Watcher for page and status changes only
watch([page, selectedStatus], () => {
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
</script>
