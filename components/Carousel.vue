<template>
    <div class="relative w-full overflow-hidden rounded-2xl">
        <!-- Carousel Container -->
        <div
            class="flex transition-transform duration-300 ease-in-out"
            :style="{transform: `translateX(-${currentIndex * 33.3333}%)`}"
        >
            <!-- Carousel Items -->
            <div
                v-for="(item, index) in images"
                :key="index"
                class="w-1/3 flex-shrink-0"
            >
                <img
                    :src="item"
                    alt="Drink"
                    class="w-full object-cover p-1 rounded-3xl"
                />
            </div>
        </div>

        <!-- Carousel Navigation Arrows -->
        <div
            class="absolute top-1/2 left-0 right-0 flex justify-between transform -translate-y-1/2"
        >
            <!-- Left Arrow -->
            <button class="btn btn-circle btn-sm" @click="moveToPrev">❮</button>
            <!-- Right Arrow -->
            <button class="btn btn-circle btn-sm" @click="moveToNext">❯</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref} from 'vue';

// Define the images in the carousel
const images = [
    'https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/hotel-images/thumbnail-1a5c139d-9acb-46ab-94e4-64ecb260d2e3-118.webp',
    'https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/hotel-images/thumbnail-ab49fe6b-02fa-4814-b64e-d9c6435168eb-119.webp',
    'https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/hotel-images/thumbnail-77e5afc4-1b33-4bf9-b68e-f04daa4cb652-353.webp',
    'https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/hotel-images/thumbnail-73072bf5-1f13-42ae-b674-4d0e2e6fc6b0-1603.webp',
    'https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/hotel-images/thumbnail-178155bf-90e6-4c11-8271-684bab3628cb-1605.webp',
    'https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/hotel-images/thumbnail-19058a2a-2b36-412b-98e7-57e735ab00e4-2457.webp',
    'https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/hotel-images/thumbnail-ced79d76-7255-48cb-9bbb-3b473f759450-2450.webp',
];

// Reactive variable to track the current index of the carousel
const currentIndex = ref(0);

// Move to the previous slide
const moveToPrev = () => {
    currentIndex.value =
        currentIndex.value === 0 ? images.length - 3 : currentIndex.value - 1;
};

// Move to the next slide
const moveToNext = () => {
    currentIndex.value =
        currentIndex.value === images.length - 3 ? 0 : currentIndex.value + 1;
};
</script>

<style scoped>
.carousel-item {
    display: none;
}

.carousel-item.block {
    display: block;
}
</style>
