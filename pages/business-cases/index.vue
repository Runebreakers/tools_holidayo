<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs title="Business cases" />
        <BusinessCasesStats />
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
                        >
                        <Icon icon="tabler:search" class="text-gray-500 w-4 h-4" />
                    </label>
                    <button class="btn btn-primary btn-sm" @click="onSearch">
                        Hľadať
                    </button>
                </div>
                <!-- Dropdowns -->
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
                <select
                    v-model="selectedStatus"
                    class="select select-bordered select-sm w-full max-w-xs"
                    @change="onSearch"
                >
                    <option value="">Všetci agenti</option>
                    <option
                       value="MUH">Martin Uhrin
                    </option>
                    <option
                       value="BHR">Beáta Hricová
                    </option>
                </select>
                <!-- Add new button -->
                <button class="btn btn-primary btn-sm">
                    Nový business case
                </button>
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
                    <tr v-for="order in orders" :key="order.id">
                        <NuxtLink :to="`/business-cases/${order.id}`">
                            <td>
                                <span class="text-primary font-semibold">{{
                                    order.id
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
                                        >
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
                            <div class="avatar gap-2 items-center">
                                <div class="mask mask-circle h-9 w-9">
                                    <img
                                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                                    >
                                </div>
                                <span class="text-sm font-medium">MUH</span>
                            </div>    
                        </td>
                        <td>
                            <span class="text-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>    
                        </td>
                        <th>
                            <button class="btn btn-ghost btn-sm px-2"><Icon icon="tabler:dots-vertical" class="w-5 h-5"/></button>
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
import {
    type OrderListItem,
    statusToLabels,
    paymentStatusToLabels,
    statusToColor,
    paymentStatusToColor,
} from '~/types/client/orders';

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
