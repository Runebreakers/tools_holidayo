<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Detail zákazníka" />
        <div class="grid grid-cols-[1fr_3fr] justify-between gap-6">
            <!-- Left side -->
            <CustomerCard :account="account" :orders="orders" />
            <!-- Right side -->
            <div class="space-y-6">
                <UserNavigation :user-id="userId" />
                <div class="grid grid-cols-2 gap-6">
                    <!-- <div class="card bg-base-100 card-bordered">
                        <div class="card-body gap-0">
                            <div class="card-title flex items-center gap-3">
                                <div
                                    class="rounded-xl bg-success bg-opacity-20 h-10 w-10 flex items-center justify-center"
                                >
                                    <Icon
                                        icon="heroicons:shopping-cart"
                                        class="text-success h-6 w-6"
                                    />
                                </div>
                                <div class="items-start">
                                    <p class="font-semibold">Loyalty Program</p>
                                    <span
                                        class="text-base font-semibold text-success"
                                        >2 100</span
                                    >
                                    <span
                                        class="text-sm font-normal text-gray-500"
                                        >&nbsp; Travel coins</span
                                    >
                                </div>
                            </div>
                        </div>
                    </div> -->
                    <div class="card bg-base-100 card-bordered">
                        <div class="card-body gap-0">
                            <div class="card-title flex items-center gap-3">
                                <div
                                    class="rounded-xl bg-info bg-opacity-20 h-10 w-10 flex items-center justify-center"
                                >
                                    <Icon
                                        icon="heroicons:heart"
                                        class="text-info h-6 w-6"
                                    />
                                </div>
                                <div class="items-start">
                                    <p class="font-semibold">Wishlist</p>
                                    <span
                                        class="text-base font-semibold text-info"
                                        >{{ wishlistItems.length }}</span
                                    >
                                    <span
                                        class="text-sm font-normal text-gray-500"
                                        >&nbsp; Dovoleniek vo wishliste</span
                                    >
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- <div class="card bg-base-100 card-bordered">
                    <div>
                        <div class="card-title p-6 pb-4">Business Cases</div>
                        <div class="mt-1">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Status</th>
                                        <th>Agent</th>
                                        <th>Poznámka</th>
                                        <th />
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>
                                            <NuxtLink to="#">
                                                <div
                                                    class="flex items-center gap-4"
                                                >
                                                    <div>
                                                        <div
                                                            class="font-semibold text-base"
                                                        >
                                                            #BC0293
                                                        </div>
                                                        <div
                                                            class="badge text-white badge-primary badge-sm gap-1"
                                                        >
                                                            <Icon
                                                                icon="heroicons:link-20-solid"
                                                                class="h-3 w-3"
                                                            />
                                                            #BC0298
                                                        </div>
                                                    </div>
                                                </div>
                                            </NuxtLink>
                                        </td>
                                        <td>
                                            <div class="badge badge-success">
                                                Rozpracované
                                            </div>
                                        </td>
                                        <td>
                                            <div
                                                class="avatar gap-2 items-center"
                                            >
                                                <div
                                                    class="mask mask-circle h-9 w-9"
                                                >
                                                    <img
                                                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                                                    />
                                                </div>
                                                <span
                                                    class="text-sm font-medium"
                                                    >MUH</span
                                                >
                                            </div>
                                        </td>
                                        <td>
                                            <span class="text-sm"
                                                >Lorem ipsum dolor sit amet,
                                                consectetur adipiscing
                                                elit.</span
                                            >
                                        </td>
                                        <th>
                                            <button
                                                class="btn btn-ghost btn-sm px-2"
                                            >
                                                <Icon
                                                    icon="tabler:dots-vertical"
                                                    class="w-5 h-5"
                                                />
                                            </button>
                                        </th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div> -->

                <div class="card bg-base-100 card-bordered">
                    <div>
                        <div class="card-title p-6 pb-4">Objednávky</div>
                        <div class="mt-1">
                            <table class="table">
                                <!-- Table head -->
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Dátum</th>
                                        <th>Status</th>
                                        <th>Hodnota</th>
                                        <th />
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="order in orders.filter(
                                            order =>
                                                !['draft', 'canceled'].includes(
                                                    order.status,
                                                ),
                                        )"
                                        :key="order.id"
                                    >
                                        <td>
                                            <NuxtLink
                                                :to="`/orders/${order.id}`"
                                            >
                                                <div
                                                    class="font-semibold text-base"
                                                >
                                                    #{{ order.id }}
                                                </div>
                                            </NuxtLink>
                                        </td>
                                        <td>
                                            <span>{{
                                                formatDate(order.created_at)
                                            }}</span>
                                        </td>
                                        <td>
                                            <div
                                                :class="[
                                                    'badge',
                                                    getStatusBadge(
                                                        order.status,
                                                    ),
                                                ]"
                                            >
                                                {{
                                                    getStatusLabel(order.status)
                                                }}
                                            </div>
                                        </td>
                                        <td>
                                            <span class="text-base font-medium"
                                                >{{ order.full_price }} €</span
                                            >
                                        </td>
                                        <th>
                                            <button
                                                class="btn btn-ghost btn-sm px-2"
                                            >
                                                <Icon
                                                    icon="tabler:dots-vertical"
                                                    class="w-5 h-5"
                                                />
                                            </button>
                                        </th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="card bg-base-100 card-bordered">
                    <div>
                        <div class="card-title p-6 pb-4">
                            Nedokončené objednávky
                            <span class="text-base font-normal text-gray-500"
                                >- za posledných 30 dní</span
                            >
                        </div>
                        <div class="mt-1">
                            <table class="table">
                                <!-- Table head -->
                                <thead>
                                    <tr>
                                        <th>Názov</th>
                                        <th>ID / CK</th>
                                        <th>Dátum</th>
                                        <th>Doprava</th>
                                        <th>Cena</th>
                                        <th />
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- row 1 -->
                                    <tr
                                        v-for="order in orders.filter(order =>
                                            ['draft', 'canceled'].includes(
                                                order.status,
                                            ),
                                        )"
                                        :key="order.id"
                                    >
                                        <td>
                                            <NuxtLink
                                                :to="`${getAppRequestUrl()}/dovolenka/${order.ORDER_DETAILS[0].vacation_slug}`"
                                                class="flex items-center gap-2"
                                            >
                                                <div class="avatar">
                                                    <div
                                                        class="w-10 rounded-xl"
                                                    >
                                                        <img
                                                            :src="
                                                                order
                                                                    .ORDER_DETAILS[0]
                                                                    .vacation_thumbnail ||
                                                                ''
                                                            "
                                                        />
                                                    </div>
                                                </div>
                                                <div class="space-y-1">
                                                    <span
                                                        class="text-sm font-medium"
                                                        >{{
                                                            order
                                                                .ORDER_DETAILS[0]
                                                                .vacation_name
                                                        }}</span
                                                    >
                                                    <div
                                                        class="flex text-yellow-500"
                                                    >
                                                        <Icon
                                                            v-for="(
                                                                _, index
                                                            ) in new Array(
                                                                order.ORDER_DETAILS[0].vacation_stars,
                                                            )"
                                                            :key="index"
                                                            icon="heroicons:star-16-solid"
                                                            class="w-4 h-4"
                                                        />
                                                    </div>
                                                </div>
                                            </NuxtLink>
                                        </td>
                                        <td>
                                            <p class="text-sm text-gray-500">
                                                {{ order.booking_code }}
                                            </p>
                                            <span class="font-medium">{{
                                                order.travel_office
                                            }}</span>
                                        </td>
                                        <td>
                                            <span>{{
                                                dayjs(
                                                    order.ORDER_DETAILS[0]
                                                        .date_from,
                                                ).format('DD.MM.YYYY')
                                            }}</span>
                                            <p class="text-primary font-medium">
                                                {{
                                                    getNightsCount(
                                                        order.ORDER_DETAILS[0]
                                                            .date_from,
                                                        order.ORDER_DETAILS[0]
                                                            .date_to,
                                                    )
                                                }}
                                                nocí
                                            </p>
                                        </td>
                                        <td>
                                            <div class="flex gap-3">
                                                <Icon
                                                    icon="tabler:plane-departure"
                                                    class="text-primary w-6 h-6"
                                                />
                                                {{
                                                    order.ORDER_DETAILS[0]
                                                        .departure_location
                                                }}
                                            </div>
                                        </td>
                                        <td>
                                            <div
                                                class="tooltip tooltip-bottom text-base font-medium"
                                                data-tip="dospelí: 2, deti: 1"
                                            >
                                                {{
                                                    order.full_price +
                                                    order.insurance_price
                                                }}
                                                €
                                            </div>
                                        </td>
                                        <th>
                                            <button
                                                class="btn btn-ghost btn-sm px-2"
                                            >
                                                <Icon
                                                    icon="tabler:dots-vertical"
                                                    class="w-5 h-5"
                                                />
                                            </button>
                                        </th>
                                    </tr>
                                    <!-- row 2 -->
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import {ref, onMounted} from 'vue';
import {useRoute} from 'vue-router';
import Breadcrumbs from '~/components/Breadcrumbs.vue';
import CustomerCard from '~/components/CustomerCard.vue';
import {Icon} from '@iconify/vue';
import type {Account, Order, Traveler, WishlistItem} from '~/types/client/user';
import dayjs from 'dayjs';
import {statusToColor, statusToLabels} from '~/types/client/orders';

const formatDate = (dateStr: string) => {
    return dayjs(dateStr).format('DD.MM.YYYY, HH:mm');
};

const getStatusLabel = (status: Order['status']) => {
    return statusToLabels[status] || status;
};

const getStatusBadge = (status: Order['status']) => {
    return statusToColor[status].badge || 'badge-default';
};

const getNightsCount = (dateFrom?: string | null, dateTo?: string | null) => {
    if (!dateFrom || !dateTo) return 0;

    const from = dayjs(dateFrom);
    const to = dayjs(dateTo);
    return to.diff(from, 'days');
};

const route = useRoute();
const userId = route.params.id as string;

const account = ref<Account>();
const orders = ref<Order[]>([]);
const travelers = ref<Traveler[]>([]);
const wishlistItems = ref<WishlistItem[]>([]);

const fetchUserData = async () => {
    try {
        const response = await $fetch(`/api/users/${userId}`);
        account.value = response.account;
        orders.value = response.orders;
        travelers.value = response.travelers;
        wishlistItems.value = response.wishlistItems;
    } catch (error) {
        console.error('Error fetching user data:', error);
    }
};

onMounted(() => {
    fetchUserData();
});
</script>
