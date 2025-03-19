<!-- CustomerCard.vue -->
<template>
    <div class="card bg-base-100 card-bordered h-min">
        <div v-if="account" class="card-body gap-0">
            <div class="items-center space-y-6">
                <div class="mt-8 space-y-4 text-center">
                    <div class="avatar">
                        <div class="w-24 rounded-xl">
                            <img
                                :src="account.avatar || defaultAvatarUrl"
                                alt="Avatar"
                            />
                        </div>
                    </div>
                    <div class="flex flex-col items-center gap-2">
                        <h2 class="card-title font-semibold">
                            {{ getUserName }}
                        </h2>
                        <span class="text-sm opacity-50"
                            >ID #{{ account.sb_user_id }}</span
                        >
                    </div>
                    <div class="flex gap-6 items-center justify-center">
                        <div class="flex items-center gap-3">
                            <div
                                class="rounded-xl bg-primary bg-opacity-20 h-10 w-10 flex items-center justify-center"
                            >
                                <Icon
                                    icon="heroicons:shopping-cart"
                                    class="text-primary h-6 w-6"
                                />
                            </div>
                            <div class="flex flex-col items-start">
                                <span class="font-semibold">{{
                                    orders.length
                                }}</span>
                                <span class="text-sm text-gray-500"
                                    >Objednávky</span
                                >
                            </div>
                        </div>
                        <div class="flex items-center gap-3">
                            <div
                                class="rounded-xl bg-primary bg-opacity-20 h-10 w-10 flex items-center justify-center"
                            >
                                <Icon
                                    icon="tabler:currency-euro"
                                    class="text-primary h-6 w-6"
                                />
                            </div>
                            <div class="flex flex-col items-start">
                                <span class="font-semibold truncate"
                                    >{{ totalSpent }} €</span
                                >
                                <span class="text-sm text-gray-500"
                                    >Spotreba</span
                                >
                            </div>
                        </div>
                    </div>
                </div>
                <div class="bg-base-content/10 mx-1 h-px" />
                <div class="space-y-4">
                    <span class="text-sm opacity-50">DETAILY</span>
                    <div class="space-y-3">
                        <div class="flex gap-2 items-center">
                            <span class="font-semibold">Status:</span>
                            <div class="badge badge-success">Aktívny</div>
                            <div
                                v-if="
                                    orders.some(order => order.source === 'web')
                                "
                                class="rounded-full bg-success bg-opacity-20 h-7 w-7 flex items-center justify-center"
                            >
                                <Icon
                                    icon="heroicons:globe-alt"
                                    class="text-success h-5 w-5"
                                />
                            </div>
                            <div
                                v-if="
                                    orders.some(order => order.source === 'app')
                                "
                                class="rounded-full bg-neutral-content bg-opacity-20 h-7 w-7 flex items-center justify-center"
                            >
                                <Icon
                                    icon="heroicons:device-phone-mobile-20-solid"
                                    class="text-gray-400 h-5 w-5"
                                />
                            </div>
                        </div>
                        <div class="flex gap-2 items-center">
                            <span class="font-semibold">Email:</span>
                            <span>{{ account.email }}</span>
                        </div>
                        <div class="flex gap-2 items-center">
                            <span class="font-semibold">Tel:</span>
                            <span>{{ account.phone || 'N/A' }}</span>
                        </div>
                        <div class="flex gap-2">
                            <span class="font-semibold">Krajina:</span>
                            <span>{{ account.country || 'N/A' }}</span>
                        </div>
                    </div>
                </div>
                <!-- <div class="justify-center flex">
                    <div class="btn btn-primary">Upraviť</div>
                </div> -->
            </div>
        </div>

        <div
            v-else
            class="flex flex-col gap-4 py-16 px-4 items-center justify-center w-full"
        >
            <div class="skeleton h-32 w-full" />
            <div class="skeleton h-4 w-28" />
            <div class="skeleton h-4 w-full" />
            <div class="skeleton h-4 w-full" />
            <div class="skeleton h-4 w-full" />
            <div class="skeleton h-4 w-full" />
        </div>
    </div>
</template>

<script setup lang="ts">
import {computed} from 'vue';
import {Icon} from '@iconify/vue';
import type {Account, Order} from '~/types/client/user';

const props = defineProps<{
    orders: Order[];
    account?: Account;
}>();

const defaultAvatarUrl =
    'https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp';

const getUserName = computed(() => {
    if (!props.account) return '';
    const {first_name, last_name, name, email} = props.account;
    if (first_name || last_name) {
        return `${first_name || ''} ${last_name || ''}`.trim();
    } else if (name) {
        return name;
    } else {
        return email;
    }
});

const totalSpent = computed(() => {
    const allPayments = props.orders.flatMap(order => order.PAYMENTS_LOG);

    return allPayments.reduce((acc, payment) => acc + payment.amount, 0);
});
</script>
