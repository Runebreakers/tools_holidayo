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
            class="absolute top-1/2 left-3 right-3 flex justify-between transform -translate-y-1/2"
        >
            <!-- Left Arrow -->
            <button class="btn btn-circle" @click="moveToPrev">❮</button>
            <!-- Right Arrow -->
            <button class="btn btn-circle" @click="moveToNext">❯</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref} from 'vue';

// Define the images in the carousel
const images = [
    'https://img.daisyui.com/images/stock/photo-1559703248-dcaaec9fab78.webp',
    'https://img.daisyui.com/images/stock/photo-1565098772267-60af42b81ef2.webp',
    'https://img.daisyui.com/images/stock/photo-1572635148818-ef6fd45eb394.webp',
    'https://img.daisyui.com/images/stock/photo-1494253109108-2e30c049369b.webp',
    'https://img.daisyui.com/images/stock/photo-1550258987-190a2d41a8ba.webp',
    'https://img.daisyui.com/images/stock/photo-1559181567-c3190ca9959b.webp',
    'https://img.daisyui.com/images/stock/photo-1601004890684-d8cbf643f5f2.webp',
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
