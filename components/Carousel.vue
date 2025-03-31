<template>
    <div class="relative w-full overflow-hidden rounded-2xl">
        <ImageCarouselModal id="carousel-image-modal" :images="images" />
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
                    class="w-full h-full object-cover p-1 rounded-3xl"
                    @click="onClickImage"
                />
            </div>
        </div>

        <!-- Carousel Navigation Arrows -->
        <div
            class="absolute top-1/2 left-0 right-0 flex justify-between transform -translate-y-1/2 px-4"
        >
            <!-- Left Arrow -->
            <button class="btn btn-circle btn-sm" @click="moveToPrev">
                <Icon icon="tabler:chevron-left" class="h-4 w-4" />
            </button>
            <!-- Right Arrow -->
            <button class="btn btn-circle btn-sm" @click="moveToNext">
                <Icon icon="tabler:chevron-right" class="h-4 w-4" />
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref} from 'vue';

// Accept 'images' as a prop
const props = defineProps<{
    images: string[];
}>();
const onClickImage = () => {
    (document.getElementById('carousel-image-modal') as any).showModal();
};
// Reactive variable for current index
const currentIndex = ref(0);

// Move to the previous slide
const moveToPrev = () => {
    if (!props.images.length) return;
    currentIndex.value =
        currentIndex.value === 0
            ? props.images.length - 3
            : currentIndex.value - 1;
};

// Move to the next slide
const moveToNext = () => {
    if (!props.images.length) return;
    currentIndex.value =
        currentIndex.value === props.images.length - 3
            ? 0
            : currentIndex.value + 1;
};
</script>

<style scoped>
/* Optional: your existing CSS or transitions */
</style>
