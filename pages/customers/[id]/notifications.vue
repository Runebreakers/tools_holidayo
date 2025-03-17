<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Detail zákazníka" />
        <div class="grid grid-cols-[1fr_3fr] justify-between gap-6">
            <!-- Left side -->
            <!-- <CustomerCard /> -->
            <!-- Right side -->
            <div class="space-y-6">
                <ul class="menu menu-horizontal bg-base-200">
                    <li><NuxtLink to="/customers/single">Prehľad</NuxtLink></li>
                    <li>
                        <NuxtLink to="/customers/single/travelers"
                            >Cestovatelia</NuxtLink
                        >
                    </li>
                    <li>
                        <NuxtLink
                            class="active"
                            to="/customers/single/notifications"
                            >Notifikácie</NuxtLink
                        >
                    </li>
                    <li>
                        <NuxtLink to="/customers/single/tracking"
                            >História aktivít</NuxtLink
                        >
                    </li>
                </ul>
                <div class="card bg-base-100 card-bordered">
                    <div>
                        <div class="card-title p-6 pb-4">Notifikácie</div>
                        <div class="mt-1">
                            <table class="table">
                                <!-- Table head -->
                                <thead>
                                    <tr>
                                        <th>Typ</th>
                                        <th>Email</th>
                                        <th>Prehliadač</th>
                                        <th>APP</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- row 1 -->
                                    <tr>
                                        <td>
                                            <span>Newsletter</span>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                    checked="checked"
                                                />
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                />
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                />
                                            </label>
                                        </td>
                                    </tr>
                                    <!-- row 2 -->
                                    <tr>
                                        <td>
                                            <span>Upozornenia objednávok</span>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                />
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                    checked="checked"
                                                />
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                    checked="checked"
                                                />
                                            </label>
                                        </td>
                                    </tr>
                                    <!-- row 3 -->
                                    <tr>
                                        <td>
                                            <span>First Moments</span>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                    checked="checked"
                                                />
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                />
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                    checked="checked"
                                                />
                                            </label>
                                        </td>
                                    </tr>
                                    <!-- row 4 -->
                                    <tr>
                                        <td>
                                            <span>Last minutes</span>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                    checked="checked"
                                                />
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                    checked="checked"
                                                />
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                    checked="checked"
                                                />
                                            </label>
                                        </td>
                                    </tr>
                                    <!-- row 5 -->
                                    <tr>
                                        <td>
                                            <span
                                                >Iné marketingové
                                                upozornenia</span
                                            >
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                    checked="checked"
                                                />
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                />
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    :disabled="!isEditing"
                                                    class="checkbox"
                                                    checked="checked"
                                                />
                                            </label>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="flex p-6">
                            <button class="btn btn-sm" @click="toggleEditMode">
                                {{
                                    isEditing
                                        ? 'Uložiť'
                                        : 'Upraviť na žiadosť zákazníka'
                                }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import {ref} from 'vue';

const isEditing = ref(false);

const toggleEditMode = () => {
    isEditing.value = !isEditing.value;
};
</script>
