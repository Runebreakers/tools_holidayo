<template>
    <div class="overflow-x-auto rounded-lg bg-base-100">
        <div class="flex justify-between items-center">
            <!-- Title -->
            <h2 class="font-semibold text-lg p-4">Platba</h2>

            <!-- "Pripíš platbu" button above the table -->
            <div class="px-4 py-2">
                <button
                    class="btn btn-primary btn-sm"
                    @click="showPaymentModal = true"
                >
                    Pripísať platbu
                </button>
            </div>
        </div>
        <!-- Modal for manual payment -->
        <!-- DaisyUI: add `modal-open` to parent div if the modal should be open -->
        <div :class="['modal', showPaymentModal ? 'modal-open' : '']">
            <div class="modal-box">
                <h3 class="font-bold text-lg mb-2">Pridať platbu</h3>
                <div class="form-control mb-4">
                    <label class="label" for="payment_option">
                        <span class="label-text">Typ platby</span>
                    </label>
                    <select
                        id="payment_option"
                        v-model="paymentOption"
                        class="select select-bordered"
                    >
                        <option value="fullPayment">Plná platba</option>
                        <option value="partialPayment">Záloha</option>
                    </select>
                </div>

                <div class="form-control mb-4">
                    <label class="label" for="amount">
                        <span class="label-text">Suma (€)</span>
                    </label>
                    <input
                        id="amount"
                        v-model.number="amount"
                        type="number"
                        class="input input-bordered"
                        min="0"
                    />
                </div>

                <!-- Modal footer buttons -->
                <div class="modal-action">
                    <button class="btn btn-primary" @click="submitPayment">
                        Pridať platbu
                    </button>
                    <button class="btn" @click="showPaymentModal = false">
                        Zrušiť
                    </button>
                </div>
            </div>
        </div>

        <!-- Payments Table -->
        <table class="table">
            <thead>
                <tr>
                    <th>Typ platby</th>
                    <th>Spôsob platby</th>
                    <th>Stav</th>
                    <th>Dátum úhrady</th>
                    <th>Deadline</th>
                    <th>VS</th>
                    <th>Suma</th>
                    <th />
                </tr>
            </thead>
            <tbody>
                <tr v-for="payment in payments" :key="payment.date">
                    <td>
                        <div
                            class="rounded-full bg-info bg-opacity-10 h-8 w-8 flex items-center justify-center"
                        >
                            <Icon
                                icon="tabler:circle-half-2"
                                class="text-info h-6 w-6"
                            />
                        </div>
                    </td>
                    <td>
                        <span class="font-semibold text-primary">
                            {{
                                paymentLogsMethodsToLabel[payment.method] ||
                                payment.method
                            }}
                        </span>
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
                    <td>10.12.2024</td>
                    <td>{{ payment.vs }}</td>
                    <td>{{ formatCurrency(payment.amount) }}</td>
                    <td>
                        <button
                            class="btn btn-primary btn-sm"
                            @click="onPaymentToCK(payment)"
                        >
                            <Icon icon="tabler:cash" class="w-5 h-5" />
                            Úhrada CK
                        </button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import {ref} from 'vue';
import {formatDate} from '@/utils/date';
import {formatCurrency} from '@/utils/currency';
import {
    paymentStatusToLabels,
    paymentStatusToColor,
    type OrderItem,
    paymentLogsMethodsToLabel,
} from '~/types/client/orders';

// Props for existing payments
const props = defineProps<{
    payments: Array<OrderItem['payments'][0]>;
    bookingCode: number;
}>();

// Emitted event to handle 'payment to CK'
const emit = defineEmits<{
    (e: 'payment-to-ck', payment: OrderItem['payments'][0]): void;
}>();

// Payment status helpers
const onPaymentToCK = (payment: OrderItem['payments'][0]) => {
    emit('payment-to-ck', payment);
};

// UI State for the modal
const showPaymentModal = ref(false);

// Payment form fields
const paymentOption = ref<'fullPayment' | 'partialPayment'>('fullPayment');
const amount = ref<number>(0);

// Submitting the new payment
const submitPayment = async () => {
    // Double-check with the user
    const confirmed = window.confirm(
        'Ste si istý, že chcete pridať túto platbu?',
    );
    if (!confirmed) {
        return;
    }

    try {
        await $fetch(`/api/orders/${props.bookingCode}/payment-log`, {
            method: 'PUT',
            body: {
                payment_option: paymentOption.value,
                amount: amount.value,
            },
        });
        alert('Platba bola úspešne pridaná!');

        // Close the modal & reset form
        showPaymentModal.value = false;
        paymentOption.value = 'fullPayment';
        amount.value = 0;
    } catch (error: any) {
        alert(`Nepodarilo sa pridať platbu: ${error?.message || error}`);
    }
};
</script>
