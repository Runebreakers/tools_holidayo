<template>
    <!-- Open modal button -->
    <div>
        <button
            class="btn btn-sm bg-[#e9e7fd] text-[#7367F0]"
            onclick="my_modal_1.showModal()"
        >
            <Icon icon="tabler:plus" class="w-4 h-4" /> aktivita
        </button>

        <dialog id="my_modal_1" class="modal">
            <div class="modal-box w-11/12 max-4xl text-center px-14 py-10">
                <div class="space-y-3 text-sm font-normal">
                    <h3 class="text-2xl font-bold">Nová aktivita</h3>

                    <!-- Activity type selection -->
                    <div class="form-control w-full">
                        <label class="label">
                            <span class="label-text">Vyberte typ aktivity</span>
                        </label>
                        <select
                            v-model="selectedType"
                            class="select select-bordered w-full"
                        >
                            <option
                                value="email"
                                :selected="selectedType === 'email'"
                            >
                                Email
                            </option>
                            <option
                                value="phone"
                                :selected="selectedType === 'phone'"
                            >
                                Telefonát
                            </option>
                            <option
                                value="in_person"
                                :selected="selectedType === 'in_person'"
                            >
                                Osobne
                            </option>
                        </select>
                    </div>

                    <!-- In / Out selection -->
                    <div class="flex gap-6 items-center text-sm font-normal">
                        <label class="label cursor-pointer flex gap-2">
                            <input
                                v-model="editFlow"
                                value="incoming"
                                type="radio"
                                name="radio-2"
                                class="radio radio-primary"
                                :checked="editFlow === 'incoming'"
                            />
                            <span class="label-text">Prichádzajúca</span>
                        </label>
                        <label class="label cursor-pointer flex gap-2">
                            <input
                                v-model="editFlow"
                                value="outgoing"
                                type="radio"
                                name="radio-2"
                                class="radio radio-primary"
                                :checked="editFlow === 'outgoing'"
                            />
                            <span class="label-text">Odchádzajúca</span>
                        </label>
                    </div>

                    <!-- Note field -->
                    <div class="form-control">
                        <textarea
                            v-model="content"
                            placeholder="Poznámka"
                            class="textarea textarea-bordered w-full"
                        />
                    </div>

                    <!-- Show more button -->
                    <!-- <div v-if="!showMore" class="form-control w-full mt-4">
                        <button
                            class="text-sm font-normal connection flex gap-2 items-center"
                            @click="showMore = true"
                        >
                            Ďalšie nastavenia
                            <Icon icon="tabler:chevron-down" class="h-5 w-5" />
                        </button>
                    </div> -->

                    <!-- Date and time fields (shown after clicking "show more") -->
                    <div
                        v-if="showMore"
                        class="mt-6 flex gap-4 justify-between items-center"
                    >
                        <div class="form-control w-full">
                            <label class="label">
                                <span class="label-text">Aktívne od</span>
                            </label>
                            <input
                                type="date"
                                class="input input-bordered"
                                :value="formattedDate"
                            />
                        </div>
                        <div class="form-control">
                            <label class="label">
                                <span class="label-text">Čas</span>
                            </label>
                            <input
                                type="time"
                                class="input input-bordered"
                                :value="formattedTime"
                            />
                        </div>
                    </div>

                    <!-- Agent selector -->
                    <div v-if="showMore" class="form-control w-full">
                        <label class="label">
                            <span class="label-text">Agent</span>
                        </label>
                        <select class="select select-bordered w-full">
                            <option selected>Martin Uhrin</option>
                            <option>Beata Hricová</option>
                            <option>Peter Strnisko</option>
                            <option>TBD</option>
                        </select>
                    </div>

                    <!-- File upload section -->
                    <div v-if="showMore" class="form-control w-full">
                        <label class="label">
                            <span class="label-text">Prílohy</span>
                        </label>
                        <label
                            class="flex flex-col justify-center rounded-xl p-4 items-center w-full h-fit gap-4 transition border-2 border-base-300 border-dashed appearance-none cursor-pointer hover:border-gray-500 focus:outline-none"
                        >
                            <div class="p-4 rounded-xl bg-base-200">
                                <Icon icon="tabler:upload" class="w-6 h-6" />
                            </div>
                            <span class="flex items-center space-x-2">
                                <span class="font-medium text-gray-500">
                                    Sem presuňte súbory alebo ich nahrajte
                                    <span class="text-primary underline"
                                        >kliknutím</span
                                    >
                                </span>
                            </span>
                            <input
                                type="file"
                                name="file_upload"
                                class="hidden"
                            />
                        </label>
                        <div class="mt-2 space-y-1 text-left">
                            <div class="flex items-center gap-2">
                                <Icon
                                    icon="tabler:file-type-pdf"
                                    class="text-error w-5 h-5"
                                />
                                <span class="font-semibold">Passport.pdf</span>
                                <Icon
                                    icon="tabler:x"
                                    class="text-error w-5 h-5"
                                />
                            </div>
                            <div class="flex items-center gap-3">
                                <Icon
                                    icon="tabler:table"
                                    class="text-success w-5 h-5"
                                />
                                <span class="font-semibold"
                                    >Document-sheet.xls</span
                                >
                                <Icon
                                    icon="tabler:x"
                                    class="text-error w-5 h-5"
                                />
                            </div>
                        </div>
                    </div>

                    <!-- Actions -->
                    <div class="modal-action pt-4">
                        <button class="btn btn-primary" @click="onCreate">
                            Uložiť
                        </button>
                        <form method="dialog">
                            <button id="close-btn" class="btn">Close</button>
                        </form>
                    </div>
                </div>
            </div>
        </dialog>
    </div>
</template>

<script setup lang="ts">
import {ref, defineProps, defineEmits} from 'vue';

const emit = defineEmits<{
    (e: 'create-business-case-event-success'): void;
}>();

const selectedType = ref<string>('email');
const content = ref<string>('');
const {bcId} = defineProps<{
    bcId: string;
}>();

const onCreate = async () => {
    const payload = {
        type: selectedType.value,
        text: content.value,
        flow: editFlow.value,
        bcId,
    };
    const response = await $fetch(`/api/business-cases-events/`, {
        method: 'POST',
        body: {
            ...payload,
        },
    });

    if (response === 'success') {
        onClose();
        emit('create-business-case-event-success');
    }
};

// Reactive properties for current date and time
const currentDate = new Date();
const formattedDate = ref(currentDate.toISOString().split('T')[0]);
const formattedTime = ref(
    currentDate.toTimeString().split(':').slice(0, 2).join(':'),
);
const onClose = () => {
    document.getElementById('close-btn')?.click();
};
// Show/hide additional fields
const showMore = ref(false);
const editFlow = ref<'incoming' | 'outgoing'>('incoming');
</script>
