<template>
    <div class="drawer drawer-end z-10">
        <input id="my-drawer-4" type="checkbox" class="drawer-toggle" />
        <div class="drawer-content">
            <label
                for="my-drawer-4"
                class="drawer-button btn btn-sm btn-primary"
                >Nový business case</label
            >
        </div>
        <div class="drawer-side z-10">
            <label
                for="my-drawer-4"
                aria-label="close sidebar"
                class="drawer-overlay"
            />
            <div
                class="menu bg-base-200 text-base-content min-h-full w-96 p-4 z-11 space-y-4"
            >
                <!-- Sidebar content here -->

                <div class="items-center justify-between flex">
                    <h3 class="card-title">Nový business case</h3>
                    <!-- Close button with click event to close the drawer -->
                    <button
                        class="p-2 bg-neutral/5 rounded-xl text-neutral"
                        @click="closeDrawer"
                    >
                        <Icon icon="tabler:x" class="w-5 h-5" />
                    </button>
                </div>

                <!-- Gender selection -->
                <div class="space-y-4">
                    <div class="flex gap-6 items-center">
                        <label class="label cursor-pointer flex gap-2">
                            <input
                                type="radio"
                                name="radio-2"
                                class="radio radio-primary"
                                checked="checked"
                            />
                            <span class="label-text">Muž</span>
                        </label>
                        <label class="label cursor-pointer flex gap-2">
                            <input
                                type="radio"
                                name="radio-2"
                                class="radio radio-primary"
                            />
                            <span class="label-text">Žena</span>
                        </label>
                    </div>

                    <!-- First name and Last name -->
                    <div class="flex gap-4 justify-between items-center">
                        <label class="form-control w-full max-w-xs">
                            <div class="label">
                                <span class="label-text">Meno</span>
                            </div>
                            <input
                                type="text"
                                placeholder=""
                                class="input input-md input-bordered w-full max-w-xs"
                            />
                        </label>
                        <label class="form-control w-full max-w-xs">
                            <div class="label">
                                <span class="label-text">Priezvisko</span>
                            </div>
                            <input
                                type="text"
                                placeholder=""
                                class="input input-md input-bordered w-full max-w-xs"
                            />
                        </label>
                    </div>
                </div>

                <!-- Email Fields -->
                <div
                    v-for="(email, index) in emails"
                    :key="`email-${index}`"
                    class="flex gap-4 justify-between items-end"
                >
                    <label class="form-control w-full max-w-xs">
                        <div class="label">
                            <span class="label-text">Email</span>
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
                            <Icon icon="tabler:minus" class="w-5 h-5" />
                        </button>
                        <button
                            v-if="index === emails.length - 1"
                            class="add-email p-4 bg-primary/5 rounded-xl text-primary h-full w-auto"
                            @click="addEmail"
                        >
                            <Icon icon="tabler:plus" class="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <!-- Telephone Fields -->
                <div
                    v-for="(tel, index) in tels"
                    :key="`tel-${index}`"
                    class="flex gap-4 justify-between items-end"
                >
                    <label class="form-control w-full max-w-xs">
                        <div class="label">
                            <span class="label-text">Tel. číslo</span>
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
                            <Icon icon="tabler:minus" class="w-5 h-5" />
                        </button>
                        <button
                            v-if="index === tels.length - 1"
                            class="add-tel p-4 bg-primary/5 rounded-xl text-primary h-full w-auto"
                            @click="addTel"
                        >
                            <Icon icon="tabler:plus" class="w-5 h-5" />
                        </button>
                    </div>
                </div>

                <!-- Address Fields -->
                <div class="space-y-4">
                    <div class="form-control">
                        <label class="label">
                            <span class="label-text">Ulica a č.</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Potočná 35"
                            class="input input-md input-bordered w-full"
                        />
                    </div>

                    <div class="flex gap-4">
                        <div class="form-control w-full">
                            <label class="label">
                                <span class="label-text">Obec</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Michalová"
                                class="input input-md input-bordered w-full"
                            />
                        </div>
                        <div class="form-control w-full">
                            <label class="label">
                                <span class="label-text">PSČ</span>
                            </label>
                            <input
                                type="text"
                                placeholder="97657"
                                class="input input-md input-bordered w-full"
                            />
                        </div>
                    </div>

                    <div class="form-control w-full">
                        <label class="label">
                            <span class="label-text">Krajina</span>
                        </label>
                        <select class="select select-bordered w-full">
                            <option selected>Slovensko</option>
                            <option>Česko</option>
                            <option>Rakúsko</option>
                            <option>TBD</option>
                        </select>
                    </div>

                    <div class="form-control">
                        <label class="label">
                            <span class="label-text">Poznámka</span>
                        </label>
                        <textarea
                            placeholder="Poznámka"
                            class="textarea textarea-bordered w-full"
                        />
                    </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex justify-start gap-4 mt-6">
                    <button class="btn btn-primary">Vytvoriť</button>
                    <button class="btn btn-ghost" @click="closeDrawer">
                        Zrušiť
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import {ref} from 'vue';

// Initialize email and telephone fields with a default empty field
const emails = ref([{value: ''}]);
const tels = ref([{value: ''}]);

// Function to add a new email field
const addEmail = () => {
    emails.value.push({value: ''});
};

// Function to remove an email field
const removeEmail = index => {
    if (emails.value.length > 1) {
        emails.value.splice(index, 1);
    }
};

// Function to add a new telephone field
const addTel = () => {
    tels.value.push({value: ''});
};

// Function to remove a telephone field
const removeTel = index => {
    if (tels.value.length > 1) {
        tels.value.splice(index, 1);
    }
};

// Function to close the drawer
const closeDrawer = () => {
    const drawerCheckbox = document.getElementById('my-drawer-4');
    if (drawerCheckbox) {
        drawerCheckbox.checked = false;
    }
};
</script>
