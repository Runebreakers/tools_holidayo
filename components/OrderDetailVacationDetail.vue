<template>
    <div class="overflow-x-auto rounded-lg bg-base-100">
        <div class="flex-col items-center gap-3">
            <div class="mask h-auto w-full p-4">
                <img :src="hotelData.image" alt="Product Image" class="rounded-lg" >
            </div>
            <div class="p-5 pt-0 space-y-2">
                <div class="flex justify-between gap-3 text-sm opacity-60">
                    <div>📍 Turecko, Alanya</div>
                    <div>#{{ hotelData.id }} - Term ID</div>
                </div>  
                <div class="font-bold flex gap-2 items-center">
                    {{ hotelData.name }} 
                    <div class="flex">
                        <Icon icon="heroicons:star-solid" class="w-4 h-4 text-yellow-500" />
                        <Icon icon="heroicons:star-solid" class="w-4 h-4 text-yellow-500" />
                        <Icon icon="heroicons:star-solid" class="w-4 h-4 text-yellow-500" />
                        <Icon icon="heroicons:star-solid" class="w-4 h-4 text-yellow-500" />
                        <Icon icon="heroicons:star-solid" class="w-4 h-4 text-yellow-500" />
                    </div>
                </div>
                <div class="text-sm">🛏️ Dvojlôžková izba s výhľadom na more 2+1</div>
                <div class="text-sm">📆 24.01.2024 - 04.02.2024</div>
                <div class="text-sm">🍴 All Inclusive</div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">

// Props Definition
const props = defineProps<{
    hotelData: {
        id: string | number;
        name: string;
        image: string;
    };
}>();
</script>
