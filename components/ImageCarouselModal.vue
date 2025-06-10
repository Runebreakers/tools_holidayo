<template>
    <!-- Full‑screen lightbox overlay -->
    <dialog :id="id" class="modal z-50" @click.self="onCloseModal">
        <div
            class="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center"
        >
            <!-- Carousel wrapper -->
            <div
                class="relative w-full max-w-screen-xl h-full flex flex-col px-4 sm:px-8 py-10 select-none"
            >
                <!-- Close button -->
                <button
                    aria-label="Close lightbox"
                    class="absolute top-5 right-5 rounded-full p-2 bg-white/20 hover:bg-white/40 transition backdrop-blur-md"
                    @click.stop="onCloseModal"
                >
                    <Icon icon="tabler:x" class="h-6 w-6 text-white" />
                </button>

                <!-- MAIN IMAGE -->
                <div class="flex-1 flex items-center justify-center">
                    <img
                        :src="images[currentIndex]"
                        :alt="`image-${currentIndex}`"
                        class="max-h-full max-w-full object-contain rounded-lg shadow-lg"
                    />

                    <!-- ARROWS -->
                    <button
                        v-if="images.length > 1"
                        class="absolute left-0 h-2/3 px-4 flex items-center justify-center text-white/70 hover:text-white"
                        @click.stop="prev"
                    >
                        ❮
                    </button>
                    <button
                        v-if="images.length > 1"
                        class="absolute right-0 h-2/3 px-4 flex items-center justify-center text-white/70 hover:text-white"
                        @click.stop="next"
                    >
                        ❯
                    </button>
                </div>

                <!-- FILMSTRIP THUMBNAILS -->
                <div
                    v-if="images.length > 1"
                    class="mt-6 flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-white/30 scrollbar-track-transparent"
                >
                    <template v-for="(img, i) in images" :key="img">
                        <img
                            :src="img"
                            :alt="`thumb-${i}`"
                            class="h-20 w-auto object-cover rounded-md cursor-pointer border-2 transition-opacity duration-150"
                            :class="
                                i === currentIndex
                                    ? 'border-white opacity-100'
                                    : 'border-transparent opacity-60 hover:opacity-90'
                            "
                            @click="select(i)"
                        />
                    </template>
                </div>
            </div>
        </div>
    </dialog>
</template>

<script lang="ts" setup>
import {ref} from 'vue';
import {Icon} from '@iconify/vue';

const props = defineProps<{
    id: string;
    images: string[];
}>();

const currentIndex = ref(0);

function select(i: number) {
    currentIndex.value = i;
}
function next() {
    currentIndex.value = (currentIndex.value + 1) % props.images.length;
}
function prev() {
    currentIndex.value =
        (currentIndex.value - 1 + props.images.length) % props.images.length;
}
function onCloseModal(event?: Event) {
    (document.getElementById(props.id) as HTMLDialogElement).close();
    event?.stopPropagation();
}

// Expose for template
const images = props.images;
const id = props.id;
</script>

<!-- Optional tiny styling enhancements -->
<style scoped>
/* Hide native dialog backdrop */
dialog::backdrop {
    background: transparent;
}

/* Tailwind already provides scrollbars, but for WebKit we can further style */
.scrollbar-thin::-webkit-scrollbar {
    height: 6px;
}
</style>
