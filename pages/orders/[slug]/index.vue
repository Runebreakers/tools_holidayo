<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs
            :title="`Detail Objednávky - ${order?.sessionId || 'Načítavam...'}`"
        />
        <div v-if="order" class="grid grid-cols-[3fr_1fr] gap-x-6">
            <div id="left-side" class="flex flex-col gap-6">
                <!-- Use the OrderProductDetail Component -->
                <OrderProductDetail
                    :external-product-id="order.external_id"
                    :order-id="order.bookingCode"
                    :order-date="order.date"
                    :payment-status="order.paymentStatus"
                    :order-status="order.agentStatus"
                    :order-state-status="order.status"
                    :is-canceled="order.status === 'canceled'"
                    :products="order.products"
                    :subtotal="''"
                    :tax="''"
                    :price="order.price"
                    @status-change="onStatusChange"
                    @order-status-change="onOrderStatusChange"
                    @cancel-order="onCancelOrder"
                />
                <OrderPaymentsList
                    :payments="order.payments"
                    :booking-code="order.bookingCode"
                    @payment-to-ck="onPaymentToCK"
                />
                <OrderTravelerList :travelers="order.travelers" />
                <OrderDocumentsList
                    :order-id="orderId"
                    :documents="order.documents"
                    :uploaded-attachments="order.uploadedAttachments"
                    @delete-document-success="fetchOrderById"
                    @upload-document-success="fetchOrderById"
                />
            </div>
            <div id="right-side" class="flex flex-col gap-6">
                <OrderDetailVacationDetail :hotel-data="order.hotelData" />
                <!-- CustomerDetail -->
                <div class="flex flex-col gap-6 bg-base-100 rounded-lg p-6">
                    <h3 class="font-semibold">Zákazník (objednávateľ)</h3>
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
                                Zákazník ID {{ order.customer.id }}
                            </div>
                        </div>
                    </NuxtLink>
                    <div class="flex items-center gap-3">
                        <div
                            class="rounded-full bg-success bg-opacity-20 h-12 w-12 flex items-center justify-center"
                        >
                            <Icon
                                icon="heroicons:shopping-cart"
                                class="text-success h-6 w-6"
                            />
                        </div>
                        <div>3 Objednávky</div>
                    </div>
                    <div class="flex flex-col">
                        <h4 class="font-semibold">Kontaktné údaje</h4>
                        <p class="opacity-70">
                            Email: {{ order.customer.email }}
                        </p>
                        <p class="opacity-70">
                            Telefón: {{ order.customer.phone }}
                        </p>
                    </div>
                    <div class="flex flex-col">
                        <h4 class="font-semibold">Adresa objednávateľa</h4>
                        <p class="opacity-70">{{ order.customer.street }}</p>
                        <p class="opacity-70">
                            {{ order.customer.zip }}, {{ order.customer.city }},
                            {{ order.customer.country }}
                        </p>
                    </div>
                </div>

                <!-- Travel office detail -->
                <div
                    v-if="travelOfficeData"
                    class="flex flex-col gap-6 bg-base-100 rounded-lg p-6"
                >
                    <h3 class="font-semibold">Cestovná kancelária</h3>
                    <div class="flex items-center gap-3">
                        <div class="avatar">
                            <div class="mask mask-squircle h-12 w-12">
                                <img
                                    :src="travelOfficeData.logo"
                                    alt="Avatar"
                                />
                            </div>
                        </div>
                        <div>
                            <div class="font-semibold">
                                {{ travelOfficeData.name }}
                            </div>
                            <div class="text-sm opacity-50">
                                {{ travelOfficeData.email }}
                            </div>
                        </div>
                    </div>
                    <div>
                        <h4 class="font-semibold">Rezervačný systém</h4>
                        <a
                            :href="travelOfficeData.system"
                            target="_blank"
                            class="link link-primary"
                            >Otvoriť</a
                        >
                    </div>
                </div>

                <!-- Activity log -->
                <div class="flex flex-col gap-6 bg-base-100 rounded-lg p-6">
                    <h3 class="font-semibold">Aktivita</h3>
                    <ul class="timeline timeline-vertical -ml-[90%]">
                        <li v-for="item in order.activity" :key="item.date">
                            <div class="timeline-middle">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    class="h-5 w-5"
                                >
                                    <path
                                        fill-rule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                                        clip-rule="evenodd"
                                    />
                                </svg>
                            </div>
                            <div class="timeline-end">
                                <div class="text-sm opacity-70">
                                    {{ item.date }}
                                </div>
                                <div class="font-semibold">
                                    {{
                                        orderActivityToLabel[
                                            item.message as keyof typeof orderActivityToLabel
                                        ]
                                    }}
                                </div>
                            </div>
                            <hr />
                        </li>
                    </ul>
                </div>
            </div>
        </div>
        <div v-else>
            <div
                class="h-[50vh] w-full flex flex-col justify-center items-center"
            >
                Načítavam...
                <Icon
                    icon="svg-spinners:blocks-scale"
                    class="w-12 h-12 text-primary"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref, onMounted} from 'vue';
import Breadcrumbs from '~/components/Breadcrumbs.vue';
import OrderProductDetail from '~/components/OrderProductDetail.vue';
import OrderPaymentsList from '~/components/OrderPaymentsList.vue';
import OrderTravelerList from '~/components/OrderTravelerList.vue';
import {
    travelOfficeMapping,
    type OrderItem,
    orderActivityToLabel,
} from '~/types/client/orders';
import {Icon} from '@iconify/vue';
import {toast} from '@steveyuowo/vue-hot-toast';

// Sample Order Data (Replace with actual data fetching)
const order = ref<OrderItem | null>();

const slug = useRoute().params.slug;
const orderId = slug as string;

const travelOfficeData = computed(() => {
    if (order.value) {
        return travelOfficeMapping[order.value.travelOffice];
    }

    return null;
});

// Handle Payment to CK Action
const onPaymentToCK = (payment: OrderItem['payments'][0]) => {
    // Handle the action when the CTA button is clicked
    // For example, mark the payment as sent to CK (travel office)
    // await sendPaymentToCK(payment.id);
    console.log('Payment to CK action triggered for payment:', payment);
};

// Handle Status Change
const onStatusChange = async (newStatus: OrderItem['agentStatus']) => {
    console.log('Status change triggered:', newStatus);
    if (!order.value) return;
    if (order.value.agentStatus === newStatus) return;
    // Update the order status

    const response = await $fetch(
        `/api/orders/${order.value.bookingCode}/status`,
        {
            method: 'PUT',
            body: {
                status: newStatus,
                session_id: order.value.sessionId,
            },
        },
    );

    if (response.statusCode === 200) {
        // Show success toast
        toast.success('Stav objednávky bol úspešne zmenený.', {
            position: 'bottom-center',
        });
        // order.value.status = newStatus;
    } else {
        // Show error toast
        toast.error('Nastala chyba pri zmene stavu objednávky.', {
            position: 'bottom-center',
        });
    }
};

// call orders/bookingCode/order-status
const onOrderStatusChange = async (newStatus: OrderItem['status']) => {
    console.log('Order status change triggered:', newStatus);
    if (!order.value) return;
    if (order.value.status === newStatus) return;
    // Update the order status

    const response = await $fetch(
        `/api/orders/${order.value.bookingCode}/order-status`,
        {
            method: 'PUT',
            body: {
                status: newStatus,
                session_id: order.value.sessionId,
            },
        },
    );

    if (response.statusCode === 200) {
        // Show success toast
        toast.success('Stav objednávky bol úspešne zmenený.', {
            position: 'bottom-center',
        });
        // order.value.status = newStatus;
    } else {
        // Show error toast
        toast.error('Nastala chyba pri zmene stavu objednávky.', {
            position: 'bottom-center',
        });
    }

    // reload the order data
    await fetchOrderById();
};

const onCancelOrder = async () => {
    if (!order.value) return;
    const response = await $fetch(`/api/orders/${order.value.bookingCode}`, {
        method: 'DELETE',
    });

    if (response.statusCode === 200) {
        // Show success toast
        toast.success('Stav objednávky bol úspešne zmenený.', {
            position: 'bottom-center',
        });
        // order.value.status = newStatus;

        // reload the order data
        await fetchOrderById();
    } else {
        // Show error toast
        toast.error('Nastala chyba pri zmene stavu objednávky.', {
            position: 'bottom-center',
        });
    }
};

const fetchOrderById = async () => {
    const response = await $fetch(`/api/orders/${slug}`);
    order.value = response.orderDetail;
};

onMounted(async () => {
    // Fetch order data from API
    await fetchOrderById();
});
</script>
