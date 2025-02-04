<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Detail zákazníka" />
        <div class="grid grid-cols-[1fr_3fr] justify-between gap-6">
            <!-- Left side (Main User) -->
            <CustomerCard :account="account" :orders="orders" />

            <!-- Right side -->
            <div class="space-y-6">
                <UserNavigation :user-id="userId" />

                <!-- Travelers Grid -->
                <div class="grid grid-cols-2 gap-6">
                    <div
                        v-for="traveler in filteredTravelers"
                        :key="traveler.id"
                        class="card bg-base-100 card-bordered"
                    >
                        <div class="card-body gap-0">
                            <div class="items-center space-y-6">
                                <div class="mt-8 space-y-4 text-center">
                                    <div class="avatar">
                                        <div class="w-24 rounded-full">
                                            <img
                                                :src="
                                                    getTravelerAvatar(traveler)
                                                "
                                            />
                                        </div>
                                    </div>
                                    <div
                                        class="flex flex-col items-center gap-2"
                                    >
                                        <h2 class="card-title font-semibold">
                                            {{ traveler.first_name }}
                                            {{ traveler.last_name }}
                                        </h2>
                                    </div>
                                </div>
                                <div class="bg-base-content/10 mx-1 h-px" />
                                <div class="space-y-3">
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Email:</span
                                        >
                                        <span>{{ traveler.email }}</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold">Tel:</span>
                                        <span>{{ traveler.phone_number }}</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Dátum narodenia:</span
                                        >
                                        <span>{{
                                            dayjs(
                                                traveler.date_of_birth,
                                            ).format('DD.MM.YYYY')
                                        }}</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Národnosť:</span
                                        >
                                        <span>{{
                                            traveler.nationality || 'N/A'
                                        }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- If no filtered travelers, you may display a message -->
                    <div
                        v-if="filteredTravelers.length === 0"
                        class="col-span-2 text-center text-gray-500"
                    >
                        Žiadni ďalší cestovatelia.
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs';
import {ref, onMounted, computed} from 'vue';
import {useRoute} from 'vue-router';
import Breadcrumbs from '~/components/Breadcrumbs.vue';
import CustomerCard from '~/components/CustomerCard.vue';
import type {Account, Order, Traveler, WishlistItem} from '~/types/client/user';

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
        // Handle errors gracefully
    }
};

onMounted(() => {
    fetchUserData();
});

const filteredTravelers = computed(() => {
    if (!account.value) return [];

    const mainDOB = account.value.date_of_birth || '';
    const mainFullName = (
        (account.value.first_name || '') +
        ' ' +
        (account.value.last_name || '')
    )
        .trim()
        .toLowerCase();

    return travelers.value.filter(t => {
        const travelerFullName = (t.first_name + ' ' + t.last_name)
            .trim()
            .toLowerCase();
        return !(
            travelerFullName === mainFullName && t.date_of_birth === mainDOB
        );
    });
});

const getTravelerAvatar = (traveler: Traveler) => {
    if (traveler.gender?.toLowerCase() === 'male') {
        return 'https://avatar.iran.liara.run/public/37';
    } else if (traveler.gender?.toLowerCase() === 'female') {
        return 'https://avatar.iran.liara.run/public/55';
    } else {
        return 'https://avatar.iran.liara.run/public/11';
    }
};
</script>
