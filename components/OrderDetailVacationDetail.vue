<template>
    <div class="overflow-x-auto rounded-lg bg-base-100">
        <div class="flex-col items-center gap-3">
            <div class="mask h-auto w-full p-4">
                <img
                    :src="hotelData.image"
                    alt="Product Image"
                    class="rounded-lg"
                />
            </div>
            <div class="p-5 pt-0 space-y-2">
                <div class="flex justify-between gap-3 text-sm opacity-60">
                    <div>
                        📍 {{ hotelData.vacationCity }},
                        {{ hotelData.vacationCountry }}
                    </div>
                    <div>#{{ hotelData.id }} - Term ID</div>
                </div>
                <div class="font-bold flex gap-2 items-center">
                    {{ hotelData.name }}
                    <div class="flex">
                        <Icon
                            icon="heroicons:star-solid"
                            class="w-4 h-4 text-yellow-500"
                        />
                        <Icon
                            icon="heroicons:star-solid"
                            class="w-4 h-4 text-yellow-500"
                        />
                        <Icon
                            icon="heroicons:star-solid"
                            class="w-4 h-4 text-yellow-500"
                        />
                        <Icon
                            icon="heroicons:star-solid"
                            class="w-4 h-4 text-yellow-500"
                        />
                        <Icon
                            icon="heroicons:star-solid"
                            class="w-4 h-4 text-yellow-500"
                        />
                    </div>
                </div>
                <div class="text-sm">🛏️ {{ hotelData.roomType }}</div>
                <div class="text-sm">
                    📆 {{ dayjs(hotelData.startDate).format('DD.MM.YYYY') }} -
                    {{ dayjs(hotelData.endDate).format('DD.MM.YYYY') }}
                </div>
                <div class="text-sm">🍴 {{ hotelData.catering }}</div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import type {OrderItem} from '~/types/client/orders';
import dayjs from 'dayjs';

defineProps<{
    hotelData: OrderItem['hotelData'];
}>();
</script>
