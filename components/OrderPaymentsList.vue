<template>
    <div class="overflow-x-auto rounded-lg bg-base-100">
        <h2 class="font-semibold text-lg p-4">Platba</h2>
        <!-- Payments Table -->
        <table class="table">
            <!-- Table Head -->
            <thead>
                <tr>
                    <th>Spôsob platby</th>
                    <th>Stav</th>
                    <th>Dátum úhrady</th>
                    <th>VS</th>
                    <th>Suma</th>
                    <th />
                    <!-- For the CTA button -->
                </tr>
            </thead>
            <!-- Table Body -->
            <tbody>
                <tr v-for="payment in payments" :key="payment.date">
                    <td>
                        <span class="font-semibold text-primary">{{
                            paymentLogsMethodsToLabel[payment.method] ||
                            payment.method
                        }}</span>
                    </td>
                    <td>
                        <div
                            :class="[
                                'badge',
                                paymentStatusToColor[payment.status]?.badge ||
                                    'badge-primary',
                            ]"
                        >
                            {{
                                paymentStatusToLabels[payment.status] ||
                                payment.status
                            }}
                        </div>
                    </td>
                    <td>{{ formatDate(payment.date) }}</td>
                    <td>{{ payment.vs }}</td>
                    <td>{{ formatCurrency(payment.amount) }}</td>
                    <td>
                        <button
                            class="btn btn-primary btn-sm"
                            @click="onPaymentToCK(payment)"
                        >
                            Úhrada do CK
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import {defineProps, defineEmits} from 'vue';
import {formatDate} from '@/utils/date';
import {formatCurrency} from '@/utils/currency';
import {
    paymentStatusToLabels,
    paymentStatusToColor,
    type OrderItem,
    paymentLogsMethodsToLabel,
} from '~/types/client/orders';

// Props Definition
defineProps<{
    payments: Array<OrderItem['payments'][0]>;
}>();

// Emit Event Definition
const emit = defineEmits<{
    (e: 'payment-to-ck', payment: OrderItem['payments'][0]): void;
}>();

// Methods
const onPaymentToCK = (payment: OrderItem['payments'][0]) => {
    // Emit the event to the parent component
    emit('payment-to-ck', payment);
};
</script>
