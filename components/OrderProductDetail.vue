<template>
    <div class="overflow-x-auto rounded-lg bg-base-100">
        <!-- Header Section -->
        <div class="flex justify-between items-center p-4">
            <!-- Order Info -->
            <div>
                <h2 class="text-lg font-semibold">Order #{{ orderId }}</h2>
                <div class="flex flex-col">
                    <span class="text-sm opacity-50"
                        >External ID: {{ externalProductId }}</span
                    >
                    <span class="text-sm opacity-50">{{
                        formattedOrderDate
                    }}</span>
                </div>
            </div>

            <!-- Payment Status and Order Status -->
            <div class="flex items-center gap-4">
                <div :class="['badge', paymentStatusColorClass]">
                    {{ isCanceled ? 'Zrušená' : paymentStatusLabel }}
                </div>
                <div class="badge badge-primary">Odoslané do CK</div>

                <label for="order-status">Stav:</label>
                <!-- Order Status Dropdown -->
                <select
                    id="order-status"
                    :value="currentStatus"
                    name="order-status"
                    class="select select-bordered select-sm"
                    :class="statusColorClass"
                    :disabled="isCanceled"
                    @change="onStatusChange"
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

                <!-- Cancel order button -->
                <!-- Instead of directly showing 'Zrušiť objednávku', do: -->
                <div v-if="currentOrderStateStatus === 'waiting_for_approval'">
                    <!-- Two buttons: Approve and Cancel -->
                    <button
                        class="btn btn-primary btn-sm"
                        @click="onApproval(true)"
                    >
                        Approve Order
                    </button>
                    <button
                        class="btn btn-error btn-sm"
                        @click="onApproval(false)"
                    >
                        Cancel Order
                    </button>
                </div>
                <div v-else>
                    <!-- Original single cancel button -->
                    <button
                        class="btn btn-error btn-sm"
                        :disabled="isCanceled"
                        @click="onCancelOrder"
                    >
                        Zrušiť objednávku
                    </button>
                </div>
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
                        <span class="font-semibold">{{
                            formatCurrency(product.price)
                        }}</span>
                    </td>
                    <td>{{ product.quantity }}x</td>
                    <th>
                        <span class="font-semibold"
                            >{{ formatCurrency(product.total) }}
                        </span>
                    </th>
                </tr>
            </tbody>
        </table>

        <!-- Order Summary -->
        <div class="w-full flex justify-end p-8">
            <div class="grid grid-cols-2 gap-1 gap-x-6 w-fit">
                <p>Medzisúčet:</p>
                <p class="text-right">
                    {{ formatCurrency(parseFloat(subtotal)) }}
                </p>
                <p>DPH:</p>
                <p class="text-right">{{ formatCurrency(parseFloat(tax)) }}</p>
                <p class="font-semibold">Spolu:</p>
                <p class="font-semibold text-right">
                    {{ formatCurrency(parseFloat(price)) }}
                </p>
            </div>
        </div>

        <!-- Status Change Confirmation Modal -->
        <input
            id="status-change-modal"
            v-model="showStatusChangeModal"
            type="checkbox"
            class="modal-toggle"
        />
        <div class="modal">
            <div class="modal-box">
                <h3 class="font-bold text-lg">Potvrdiť zmenu stavu</h3>
                <p class="py-4">
                    Ste si istý, že chcete zmeniť stav objednávky na
                    <strong>{{
                        agentStatusToLabels[
                            pendingStatus as OrderItem['agentStatus']
                        ]
                    }}</strong
                    >?
                </p>
                <div class="modal-action">
                    <button class="btn btn-outline" @click="cancelStatusChange">
                        Zrušiť
                    </button>
                    <button
                        class="btn btn-primary"
                        @click="confirmStatusChange"
                    >
                        Potvrdiť
                    </button>
                </div>
            </div>
        </div>

        <!-- Cancel Order Confirmation Modal -->
        <input
            id="cancel-order-modal"
            v-model="showCancelOrderModal"
            type="checkbox"
            class="modal-toggle"
        />
        <div class="modal">
            <div class="modal-box">
                <h3 class="font-bold text-lg">Potvrdiť zrušenie objednávky</h3>
                <p class="py-4">
                    Ste si istý, že chcete zrušiť túto objednávku? Táto akcia je
                    nevratná.
                </p>
                <div class="modal-action">
                    <button class="btn btn-outline" @click="cancelCancelOrder">
                        Zrušiť
                    </button>
                    <button class="btn btn-error" @click="confirmCancelOrder">
                        Potvrdiť
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref, computed} from 'vue';
import dayjs from 'dayjs';

// Import necessary data
import {
    paymentStatusToLabels,
    paymentStatusToColor,
    type OrderItem,
    agentStatusToColor,
    agentStatusToLabels,
} from '~/types/client/orders';

// Props Definition
const props = defineProps<{
    orderId: string | number;
    orderDate: string;
    paymentStatus: OrderItem['paymentStatus'];
    orderStatus: OrderItem['agentStatus'];
    orderStateStatus: OrderItem['status'];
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
    isCanceled: boolean;
    externalProductId: string | null;
}>();

// Emit Event Definition
const emits = defineEmits<{
    (e: 'status-change', newStatus: OrderItem['agentStatus']): void;
    (
        e: 'order-status-change',
        newStatus: OrderItem['status'],
        approvalFlag: boolean,
    ): void;
    (e: 'cancel-order'): void;
}>();

// Reactive Variables
const currentStatus = ref(props.orderStatus);
const currentOrderStateStatus = ref(props.orderStateStatus);
const pendingStatus = ref<OrderItem['agentStatus'] | undefined>();
const showStatusChangeModal = ref(false);
const showCancelOrderModal = ref(false);

// Computed Properties
const formattedOrderDate = computed(() => {
    return dayjs(props.orderDate).format('DD.MM.YYYY, HH:mm (Z)');
});

const statusColorClass = computed(() => {
    return agentStatusToColor[currentStatus.value]?.select || 'select-primary';
});

const paymentStatusLabel = computed(() => {
    return paymentStatusToLabels[props.paymentStatus] || props.paymentStatus;
});

const paymentStatusColorClass = computed(() => {
    return props.isCanceled
        ? 'badge-error'
        : paymentStatusToColor[props.paymentStatus]?.badge || 'badge-primary';
});

const statusToLabelsWithoutCancellationRequested = computed(() => {
    return Object.fromEntries(
        Object.entries(agentStatusToLabels).filter(
            ([status]) => status !== 'cancelation_requested',
        ),
    );
});

// Methods for Status Change
const onStatusChange = (event: Event) => {
    const target = event.target as HTMLSelectElement;
    pendingStatus.value = target.value as OrderItem['agentStatus'];
    // Show the confirmation modal
    showStatusChangeModal.value = true;
};

const confirmStatusChange = () => {
    if (!pendingStatus.value) return;
    showStatusChangeModal.value = false;
    currentStatus.value = pendingStatus.value;
    // Emit the status-change event to the parent component
    emits('status-change', currentStatus.value);
};

function onApproval(approve: boolean) {
    // You could set your new status name as needed
    // e.g. "approved" vs "canceled"
    const newStatus = approve ? 'approved' : 'canceled';
    // second param is the 'approvalFlag' for parent logic
    emits('order-status-change', newStatus, approve);
}

const cancelStatusChange = () => {
    showStatusChangeModal.value = false;
    // No need to change currentStatus; it remains the same
};

// Methods for Order Cancellation
const onCancelOrder = () => {
    showCancelOrderModal.value = true;
};

const confirmCancelOrder = () => {
    showCancelOrderModal.value = false;
    // Emit the cancel-order event to the parent component
    emits('cancel-order');
};

const cancelCancelOrder = () => {
    showCancelOrderModal.value = false;
};
</script>
