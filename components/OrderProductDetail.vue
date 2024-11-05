<template>
    <div class="overflow-x-auto rounded-lg bg-base-100">
        <!-- Header Section -->
        <div class="flex justify-between items-center p-4">
            <!-- Order Info -->
            <div>
                <h2 class="text-lg font-semibold">Order #{{ orderId }}</h2>
                <span class="text-sm opacity-50">{{ formattedOrderDate }}</span>
            </div>

            <div class="flex gap-2">
                <div :class="['badge', paymentStatusColorClass]">
                    {{ paymentStatusLabel }}
                </div>
                <div class="badge badge-primary">Odoslané do CK</div>
            </div>

            <!-- Payment Status and Order Status -->
            <div class="flex items-center gap-4">
                <label for="order-status">Stav:</label>
                <!-- Order Status Dropdown -->
                <select
                    id="order-status"
                    v-model="selectedStatus"
                    name="order-status"
                    class="select select-bordered select-sm"
                    :class="statusColorClass"
                    @change="$emit('status-change', selectedStatus)"
                >
                    <option
                        v-for="(label, status) in statusToLabels"
                        :key="status"
                        :value="status"
                    >
                        {{ label }}
                    </option>
                </select>
            </div>
        </div>

        <!-- Products Table -->
        <table class="table">
            <!-- Table Head -->
            <thead>
                <tr>
                    <th>Produkt</th>
                    <th>Cena</th>
                    <th>Počet</th>
                    <th>Spolu</th>
                </tr>
            </thead>
            <!-- Table Body -->
            <tbody>
                <tr v-for="product in products" :key="product.id">
                    <td>
                        <div class="flex items-center gap-3">
                            <div>
                                <div class="font-bold">{{ product.name }}</div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <span class="font-semibold">{{ product.price }} €</span>
                    </td>
                    <td>{{ product.quantity }}x</td>
                    <th>
                        <span class="font-semibold">{{ product.total }} €</span>
                    </th>
                </tr>
            </tbody>
        </table>

        <!-- Order Summary -->
        <div class="w-full flex justify-between p-8">
            <div class="flex items-center gap-3">
                <div class="avatar">
                    <div class="mask mask-squircle h-12 w-12">
                        <img :src="hotelData.image" alt="Product Image" >
                    </div>
                </div>
                <div>
                    <div class="font-bold">#{{ hotelData.id }}: {{ hotelData.name }}</div>
                    <div class="text-sm">📆 24.01.2024 - 04.02.2024</div>
                    <div class="text-sm">🛏️ Dvojlôžková izba s výhľadom na more 2+1</div>
                    <div class="text-sm">🍴 All Inclusive</div>
                </div>
            </div>
            <div class="grid grid-cols-2 gap-1 gap-x-6 w-fit">
                <p>Medzisúčet:</p>
                <p class="text-right">{{ subtotal }} €</p>
                <p>DPH:</p>
                <p class="text-right">{{ tax }} €</p>
                <p class="font-semibold">Spolu:</p>
                <p class="font-semibold text-right">{{ price }} €</p>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref, computed, watch} from 'vue';
import {
    statusToColor,
    statusToLabels,
    paymentStatusToLabels,
    paymentStatusToColor,
    type OrderItem,
} from '~/types/client/orders';
import dayjs from 'dayjs';

// Props Definition
const props = defineProps<{
    orderId: string | number;
    orderDate: string;
    paymentStatus: OrderItem['paymentStatus'];
    orderStatus: OrderItem['status'];
    products: Array<{
        id: string | number;
        name: string;
        price: number;
        quantity: number;
        total: number;
    }>;
    subtotal: string;
    tax: string;
    price: string;
    hotelData: {
        id: string | number;
        name: string;
        image: string;
    };
}>();

// Emit Event Definition
defineEmits<{
    (e: 'status-change', newStatus: OrderItem['status']): void;
}>();

// Reactive Variables
const selectedStatus = ref(props.orderStatus);

// Computed Properties
const formattedOrderDate = computed(() => {
    return dayjs(props.orderDate).format('DD.MM.YYYY, HH:mm (Z)');
});

const statusColorClass = computed(() => {
    return statusToColor[selectedStatus.value]?.select || 'select-primary';
});

const paymentStatusLabel = computed(() => {
    return paymentStatusToLabels[props.paymentStatus] || props.paymentStatus;
});

const paymentStatusColorClass = computed(() => {
    return paymentStatusToColor[props.paymentStatus]?.badge || 'badge-primary';
});

// Watch for changes in selectedStatus
watch(selectedStatus, newStatus => {
    console.log(newStatus);
    // Emit the status-change event to the parent component
    // This allows the parent to handle status updates (e.g., saving to the database)
    // The @change event on the select element also handles this
});
</script>
