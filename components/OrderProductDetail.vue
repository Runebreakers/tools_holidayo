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
                    {{
                        orderStatus === 'canceled'
                            ? 'Zrušená'
                            : paymentStatusLabel
                    }}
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
                    :disabled="orderStatus === 'canceled'"
                    @change="$emit('status-change', selectedStatus)"
                >
                    <option
                        v-for="(
                            label, status
                        ) in statusToLabelsWithoutCancellationRequested"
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
        <div class="w-full flex justify-end p-8">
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
}>();

// Emit Event Definition
const emits = defineEmits<{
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
    return props.orderStatus === 'canceled'
        ? 'badge-error'
        : paymentStatusToColor[props.paymentStatus]?.badge || 'badge-primary';
});

const statusToLabelsWithoutCancellationRequested = computed(() => {
    return Object.fromEntries(
        Object.entries(statusToLabels).filter(
            ([status]) => status !== 'cancelation_requested',
        ),
    );
});

// Watch for changes in selectedStatus
watch(selectedStatus, newStatus => {
    console.log(newStatus);
    // Emit the status-change event to the parent component
    // This allows the parent to handle status updates (e.g., saving to the database)
    // The @change event on the select element also handles this

    emits('status-change', newStatus);
});
</script>
