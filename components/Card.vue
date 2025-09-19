<template>
    <div>
        <div
            class="card bg-base-100 w-96 shadow-sm cursor-pointer"
            @click="openModal"
        >
            <div class="card-body">
                <h2 class="card-title">{{ title }}</h2>
                <p>Click to select a different image for this hotel</p>
            </div>
            <figure>
                <img
                    :src="selectedImg"
                    :alt="title"
                    class="h-48 w-full object-cover"
                />
            </figure>
        </div>

        <!-- DaisyUI Modal -->
        <dialog ref="modal" class="modal" :class="{'modal-open': modalOpen}">
            <div class="modal-box max-w-4xl">
                <h3 class="font-bold text-lg mb-4">
                    Choose an image for {{ title }}
                </h3>
                <div
                    class="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto"
                >
                    <div
                        v-for="(img, idx) in photosUrl"
                        :key="idx"
                        class="cursor-pointer border-2 rounded-lg overflow-hidden transition-all hover:scale-105"
                        :class="{
                            'border-primary border-4': img === selectedImg,
                            'border-gray-200 hover:border-gray-400':
                                img !== selectedImg,
                        }"
                        @click="chooseImg(img)"
                    >
                        <img
                            :src="img"
                            class="w-full h-32 object-cover"
                            :alt="`${title} option ${idx + 1}`"
                        />
                    </div>
                </div>
                <div class="modal-action">
                    <button class="btn btn-error" @click="closeModal">
                        Cancel
                    </button>
                </div>
            </div>
            <div class="modal-backdrop" @click="closeModal" />
        </dialog>
    </div>
</template>

<script setup lang="ts">
import {ref, watch} from 'vue';

const props = defineProps<{
    title: string;
    photosUrl: string[];
    selectedPhoto?: string;
}>();

const emit = defineEmits<{
    photoSelected: [photo: string];
}>();

const modalOpen = ref(false);
const selectedImg = ref(props.selectedPhoto || props.photosUrl[0] || '');
const modal = ref<HTMLDialogElement>();

watch(
    () => props.selectedPhoto,
    newVal => {
        if (newVal) selectedImg.value = newVal;
    },
);

function openModal() {
    modalOpen.value = true;
    modal.value?.showModal();
}

function closeModal() {
    modalOpen.value = false;
    modal.value?.close();
}

function chooseImg(img: string) {
    selectedImg.value = img;
    emit('photoSelected', img);
    closeModal();
}
</script>
