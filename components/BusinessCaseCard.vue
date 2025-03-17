<template>
    <div class="space-y-6">
        <div class="card bg-base-100 card-bordered h-min">
            <div class="card-body gap-0">
                <div class="items-center space-y-6">
                    <div class="space-y-8 text-center">
                        <div class="flex gap-4 justify-between items-center">
                            <div class="flex items-center gap-1">
                                <span class="font-medium text-lg"
                                    >#{{ bcId }}</span
                                >
                                <!-- <Icon
                                    icon="heroicons:link-16-solid"
                                    class="text-primary h-4 w-4"
                                />
                                <NuxtLink class="badge badge-primary" to="#"
                                    >#BC0298</NuxtLink
                                > -->
                            </div>
                            <div
                                class="bg-base-200 px-2 py-1 rounded-lg text-xs text-gray-500"
                            >
                                Zákazník: 19282
                            </div>
                        </div>
                        <div class="flex justify-center">
                            <h2 class="card-title font-semibold">
                                {{ title }}
                            </h2>
                        </div>
                        <select
                            v-model="selectedStatus"
                            class="select select-bordered bg-primary/10 select-primary w-full max-w-[240px]"
                            @change="onStatusChange"
                        >
                            <option
                                v-for="status in allStatuses"
                                :key="status"
                                :value="status"
                            >
                                {{ getBusinessCaseStatusLabel(status) }}
                            </option>
                        </select>
                    </div>
                    <div class="bg-base-content/10 mx-1 h-px" />
                    <div class="space-y-4">
                        <span class="text-sm opacity-50">KONTAKTNÉ ÚDAJE</span>
                        <div class="space-y-3">
                            <div class="flex gap-2 items-center">
                                <span class="font-semibold"
                                    >Meno a Priezvisko:</span
                                >
                                <span>{{ fullName }}</span>
                            </div>
                            <div class="flex gap-2 items-center">
                                <span class="font-semibold">Email:</span>
                                <span>{{ email }}</span>
                            </div>
                            <div class="flex gap-2 items-center">
                                <span class="font-semibold">Tel:</span>
                                <span>{{ phone }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="justify-center flex">
                        <!-- You can open the modal using ID.showModal() method -->
                        <button
                            class="btn btn-primary"
                            onclick="my_modal_4.showModal()"
                        >
                            Upraviť
                        </button>
                        <dialog id="my_modal_4" class="modal">
                            <div
                                class="modal-box w-11/12 max-4xl text-center px-14 py-10"
                            >
                                <h3 class="text-2xl font-bold">
                                    {{ fullName }}
                                </h3>

                                <!-- First name and Last name -->
                                <div
                                    class="mt-6 flex gap-4 justify-between items-center"
                                >
                                    <label class="form-control w-full max-w-xs">
                                        <div class="label">
                                            <span class="label-text">Meno</span>
                                        </div>
                                        <input
                                            v-model="firstNameEdit"
                                            type="text"
                                            placeholder=""
                                            class="input input-md input-bordered w-full max-w-xs"
                                        />
                                    </label>
                                    <label class="form-control w-full max-w-xs">
                                        <div class="label">
                                            <span class="label-text"
                                                >Priezvisko</span
                                            >
                                        </div>
                                        <input
                                            v-model="lastNameEdit"
                                            type="text"
                                            placeholder=""
                                            class="input input-md input-bordered w-full max-w-xs"
                                        />
                                    </label>
                                </div>
                                <label class="form-control w-full max-w-xs">
                                    <div class="label">
                                        <span class="label-text">Email</span>
                                    </div>
                                    <input
                                        v-model="emailEdit"
                                        type="text"
                                        placeholder=""
                                        class="input input-md input-bordered w-full max-w-xs"
                                    />
                                </label>

                                <label class="form-control w-full max-w-xs">
                                    <div class="label">
                                        <span class="label-text"
                                            >Tel. číslo</span
                                        >
                                    </div>
                                    <input
                                        v-model="phoneEdit"
                                        type="text"
                                        placeholder=""
                                        class="input input-md input-bordered w-full max-w-xs"
                                    />
                                </label>

                                <!-- <div
                                    v-for="(email, index) in emails"
                                    :key="`email-${index}`"
                                    class="flex gap-4 justify-between items-end"
                                >
                                    <label class="form-control w-full max-w-xs">
                                        <div class="label">
                                            <span class="label-text"
                                                >Email</span
                                            >
                                        </div>
                                        <input
                                            v-model="email.value"
                                            type="text"
                                            placeholder=""
                                            class="input input-md input-bordered w-full max-w-xs"
                                        />
                                    </label>
                                    <div class="flex gap-2">
                                        <button
                                            v-if="emails.length > 1"
                                            class="remove-email p-4 bg-error/5 rounded-xl text-error h-full w-auto"
                                            @click="removeEmail(index)"
                                        >
                                            <Icon
                                                icon="tabler:minus"
                                                class="w-5 h-5"
                                            />
                                        </button>
                                        <button
                                            v-if="index === emails.length - 1"
                                            class="add-email p-4 bg-primary/5 rounded-xl text-primary h-full w-auto"
                                            @click="addEmail"
                                        >
                                            <Icon
                                                icon="tabler:plus"
                                                class="w-5 h-5"
                                            />
                                        </button>
                                    </div>
                                </div>

                                <div
                                    v-for="(tel, index) in tels"
                                    :key="`tel-${index}`"
                                    class="flex gap-4 justify-between items-end"
                                >
                                    <label class="form-control w-full max-w-xs">
                                        <div class="label">
                                            <span class="label-text"
                                                >Tel. číslo</span
                                            >
                                        </div>
                                        <input
                                            v-model="tel.value"
                                            type="text"
                                            placeholder=""
                                            class="input input-md input-bordered w-full max-w-xs"
                                        />
                                    </label>
                                    <div class="flex gap-2">
                                        <button
                                            v-if="tels.length > 1"
                                            class="remove-tel p-4 bg-error/5 rounded-xl text-error h-full w-auto"
                                            @click="removeTel(index)"
                                        >
                                            <Icon
                                                icon="tabler:minus"
                                                class="w-5 h-5"
                                            />
                                        </button>
                                        <button
                                            v-if="index === tels.length - 1"
                                            class="add-tel p-4 bg-primary/5 rounded-xl text-primary h-full w-auto"
                                            @click="addTel"
                                        >
                                            <Icon
                                                icon="tabler:plus"
                                                class="w-5 h-5"
                                            />
                                        </button>
                                    </div>
                                </div> -->

                                <!-- Agent selector -->
                                <!-- <div class="form-control w-full">
                                    <label class="label">
                                        <span class="label-text"
                                            >Realizuje aggent</span
                                        >
                                    </label>
                                    <select
                                        class="select select-bordered w-full"
                                    >
                                        <option selected>Martin Uhrin</option>
                                        <option>Beata Hricová</option>
                                        <option>Peter Strnisko</option>
                                        <option>TBD</option>
                                    </select>
                                </div> -->

                                <!-- Connected BC -->
                                <!-- <div class="form-control w-full mt-4">
                                    <button
                                        class="connection flex gap-2 items-center"
                                        @click="showSelector = true"
                                    >
                                        <Icon
                                            icon="heroicons:link-16-solid"
                                            class="text-primary h-4 w-4"
                                        />
                                        Prepojiť s iným biznis prípadom
                                    </button>

                                    <div
                                        v-if="showSelector"
                                        class="mt-4 space-y-4"
                                    >
                                        <div class="flex gap-4 items-center">
                                            <select
                                                class="select select-bordered w-full"
                                            >
                                                <option>
                                                    Vyberte biznis prípad
                                                </option>
                                                <option>#BC0294</option>
                                                <option>#BC0295</option>
                                                <option>#BC0296</option>
                                            </select>
                                            <button
                                                class="remove-connection p-4 bg-error/5 rounded-xl text-error h-full w-auto"
                                                @click="removeConnection"
                                            >
                                                <Icon
                                                    icon="tabler:minus"
                                                    class="w-5 h-5"
                                                />
                                            </button>
                                        </div>
                                    </div>
                                </div> -->

                                <!-- Poznámka k prepojeniu (Note for connection) -->
                                <label
                                    v-if="showSelector"
                                    class="form-control w-full mt-4"
                                >
                                    <textarea
                                        class="textarea textarea-bordered w-full"
                                        placeholder="Poznámka k prepojeniu"
                                    />
                                </label>

                                <!-- actions -->
                                <div class="modal-action">
                                    <button
                                        class="btn btn-primary"
                                        @click="editBusinessCaseDetail"
                                    >
                                        Uložiť
                                    </button>
                                    <form method="dialog">
                                        <!-- if there is a button, it will close the modal -->
                                        <button
                                            id="close-btn-edit-business-case"
                                            class="btn"
                                        >
                                            Zrušiť
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </dialog>
                    </div>
                </div>
            </div>
        </div>

        <div class="card bg-base-100 card-bordered">
            <div class="card-body gap-0">
                <div class="card-title gap-0">Poznámky</div>

                <!-- Editing mode -->
                <div v-if="editNoteMode" class="edit-note">
                    <div class="mt-4">
                        <textarea
                            v-model="noteText"
                            class="textarea h-32 textarea-bordered w-full text-sm"
                        />
                    </div>
                    <div class="mt-4 items-center flex justify-between">
                        <button
                            class="btn btn-primary btn-sm gap-1 px-2"
                            @click="onEditNote"
                        >
                            Uložiť
                        </button>
                        <button
                            class="btn btn-ghost btn-sm gap-1 px-2"
                            @click="cancelEdit"
                        >
                            Zrušiť
                        </button>
                    </div>
                </div>

                <!-- New note mode -->
                <div v-else-if="newNoteMode" class="new-note">
                    <div class="mt-4">
                        <textarea
                            v-model="newNoteText"
                            class="textarea h-32 textarea-bordered w-full"
                            placeholder="New note..."
                        />
                    </div>
                    <div class="mt-4 items-center flex justify-between">
                        <button
                            class="btn btn-primary btn-sm gap-1 px-2"
                            @click="onAddNote"
                        >
                            Uložiť
                        </button>
                        <button
                            class="btn btn-ghost btn-sm gap-1 px-2"
                            @click="cancelNewNote"
                        >
                            Zrušiť
                        </button>
                    </div>
                </div>

                <!-- Default note display -->
                <div v-else class="swap-note">
                    <div class="max-h-[300px] overflow-y-scroll">
                        <div
                            v-for="note in notes"
                            :key="note.id"
                            class="flex flex-col"
                        >
                            <div
                                class="mt-4 flex items-center justify-between w-full"
                            >
                                <p class="text-gray-500 capitalize">
                                    {{ note.agencyName }}
                                </p>
                                <p class="text-sm text-gray-500 text-end">
                                    {{
                                        dayjs(note.created_at).format(
                                            'DD.MM.YYYY, HH:mm',
                                        )
                                    }}
                                </p>
                                <button
                                    class="btn btn-ghost btn-sm gap-1 px-2"
                                    @click="editNote(note.id, note.text ?? '')"
                                >
                                    <Icon
                                        icon="tabler:edit"
                                        class="text-primary h-4 w-4"
                                    />
                                </button>
                            </div>
                            <div class="mt-4">
                                <p>{{ note.text }}</p>
                            </div>
                        </div>
                    </div>

                    <div
                        class="mt-4 items-center flex justify-center text-[#7367F0]"
                    >
                        <!-- <button class="btn btn-ghost btn-sm gap-1 px-2">
                            <Icon
                                icon="tabler:arrow-back-up"
                                class="h-4 w-4"
                            />Zobraziť predošlú
                        </button> -->
                        <button
                            class="btn btn-ghost btn-sm gap-1 px-2"
                            @click="createNewNote"
                        >
                            <Icon icon="tabler:plus" class="h-4 w-4" />Nová
                            poznámka
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref, defineProps, defineEmits} from 'vue';
import type {BusinessCaseNote} from '~/types/client/business-cases';
import dayjs from 'dayjs';

const {status, bcId, email, phone, fullName} = defineProps<{
    bcId: string;
    title: string;
    fullName: string;
    email: string;
    phone: string;
    status: string;
    notes: BusinessCaseNote[];
}>();

const selectedStatus = ref(status ?? 'in_progress');
const allStatuses = ref<string[]>([
    'in_progress',
    'reservation',
    'paid',
    'ended',
    'closed',
]);

const getBusinessCaseStatusLabel = (status: string) => {
    switch (status) {
        case 'in_progress':
            return 'Rozpracované';
        case 'reservation':
            return 'Rezervácia';
        case 'paid':
            return 'Zaplatené';
        case 'ended':
            return 'Ukončené';
        case 'closed':
            return 'Uzavreté';
        default:
            return '';
    }
};

const changeBusinessCaseStatus = async (status: string) => {
    await $fetch(`/api/business-cases`, {
        method: 'PUT',
        body: {
            id: bcId,
            status,
        },
    });
};

const onCloseEditBusinessCaseModal = () => {
    document.getElementById('close-btn-edit-business-case')?.click();
};

const editBusinessCaseDetail = async () => {
    const payload = {
        name: firstNameEdit.value,
        surname: lastNameEdit.value,
        email: emailEdit.value,
        phone_number: phoneEdit.value,
    };
    const response = await $fetch(`/api/business-cases`, {
        method: 'PUT',
        body: {
            id: bcId,
            ...payload,
        },
    });

    if (response === 'success') {
        onCloseEditBusinessCaseModal();
        emits('add-new-business-case-note-success');
    }
};

const emits = defineEmits<{
    (e: 'add-new-business-case-note-success'): void;
}>();

const addNewBusinessCaseNote = async (text: string) => {
    return await $fetch(`/api/business-case-notes`, {
        method: 'POST',
        body: {
            text,
            bcId,
        },
    });
};
const updateNewBusinessCaseNote = async () => {
    if (selectedNoteId.value && noteText.value) {
        return await $fetch(`/api/business-case-notes`, {
            method: 'PUT',
            body: {
                text: noteText.value,
                id: selectedNoteId.value,
            },
        });
    }
    return 'Error while update the note';
};

const onStatusChange = (event: Event) => {
    const target = event.target as HTMLSelectElement;
    changeBusinessCaseStatus(target.value as string);
};
// States to manage the note modes and note texts
const selectedNoteId = ref<number>();
const editNoteMode = ref(false);
const newNoteMode = ref(false);
const noteText = ref('');
const newNoteText = ref('');
const emailEdit = ref(email ?? '');
const phoneEdit = ref(phone ?? '');
const firstNameEdit = ref(fullName?.split(' ')?.[0] ?? '');
const lastNameEdit = ref(fullName?.split(' ')?.[1] ?? '');

// Function to handle editing an existing note
const editNote = (noteId: number, currentText: string) => {
    selectedNoteId.value = noteId;
    noteText.value = currentText;
    editNoteMode.value = true;
    newNoteMode.value = false;
};

// Function to cancel editing an existing note
const cancelEdit = () => {
    editNoteMode.value = false;
};

// Function to create a new note UI
const createNewNote = () => {
    newNoteText.value = '';
    newNoteMode.value = true;
    editNoteMode.value = false;
};

const onAddNote = async () => {
    const res = await addNewBusinessCaseNote(newNoteText.value);
    newNoteText.value = '';
    newNoteMode.value = false;
    editNoteMode.value = false;
    if (res === 'success') {
        emits('add-new-business-case-note-success');
    }
};

const onEditNote = async () => {
    const res = await updateNewBusinessCaseNote();
    noteText.value = '';
    if (res === 'success') {
        emits('add-new-business-case-note-success');
    }
    newNoteMode.value = false;
    editNoteMode.value = false;
};

// Function to cancel new note creation
const cancelNewNote = () => {
    newNoteMode.value = false;
};

// Initialize email and telephone fields with a default empty field
// const emails = ref([{value: ''}]);
// const tels = ref([{value: ''}]);

// Function to add a new email field
// const addEmail = () => {
//     emails.value.push({value: ''});
// };

// Function to remove an email field
// const removeEmail = index => {
//     if (emails.value.length > 1) {
//         emails.value.splice(index, 1);
//     }
// };

// Function to add a new telephone field
// const addTel = () => {
//     tels.value.push({value: ''});
// };

// // Function to remove a telephone field
// const removeTel = index => {
//     if (tels.value.length > 1) {
//         tels.value.splice(index, 1);
//     }
// };

// Ref to track when to show the selector field
const showSelector = ref(false);

// Function to remove the connection and hide the selector field
// const removeConnection = () => {
//     showSelector.value = false;
// };
</script>
