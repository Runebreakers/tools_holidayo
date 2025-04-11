<template>
    <dialog :id="id" class="modal z-50">
        <div class="carousel w-screen h-screen">
            <div
                v-for="(image, index) in images"
                :id="`${id}-slide${index + 1}`"
                :key="image"
                class="carousel-item relative w-full items-center justify-center"
            >
                <button
                    class="btn btn-circle btn-md absolute top-[30px] right-[30px]"
                    @click="onCloseModal"
                >
                    <Icon icon="tabler:x" class="h-6 w-6" />
                </button>
                <img
                    :src="image"
                    class="w-[calc(100vw-20vw)] h-[calc(100vh-20vh)] items-center justify-center"
                />
                <div
                    class="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between"
                >
                    <a
                        onclick="event.stopPropagation()"
                        :href="`#${id}-slide${index === 0 ? images.length : index}`"
                        class="btn btn-circle z-50"
                        >❮</a
                    >
                    <a
                        onclick="event.stopPropagation()"
                        :href="`#${id}-slide${index === images.length - 1 ? `1` : index + 2}`"
                        class="btn btn-circle z-50"
                        >❯</a
                    >
                </div>
            </div>
        </div>
    </dialog>
</template>
<script lang="ts" setup>
const {id} = defineProps<{
    id: string;
    images: string[];
}>();
const onCloseModal = (event: Event) => {
    (document.getElementById(id) as any).close();
    event.stopPropagation();
};
</script>
