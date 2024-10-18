<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Detail zákazníka" />
        <div class="grid grid-cols-[1fr_3fr] justify-between gap-6">
            <!-- Left side -->
            <div class="card bg-base-100 card-bordered">
                <div class="card-body gap-0">
                    <div class="items-center space-y-6">
                        <div class="mt-8 space-y-4 text-center">
                            <div class="avatar">
                                <div class="w-24 rounded-xl">
                                    <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp">
                                </div>
                            </div>
                            <div class="flex flex-col items-center gap-2">
                                <h2 class="card-title font-semibold">Lorine Hischke</h2>
                                <span class="text-sm opacity-50">ID #634759</span>
                            </div>
                            <div class="flex gap-6 items-center justify-center">
                                <div class="flex items-center gap-3">
                                    <div
                                        class="rounded-xl bg-primary bg-opacity-20 h-10 w-10 flex items-center justify-center">
                                        <Icon icon="heroicons:shopping-cart" class="text-primary h-6 w-6" />
                                    </div>
                                    <div class="flex flex-col items-start">
                                        <span class="font-semibold">3</span>
                                        <span class="text-sm text-gray-500">Objednávky</span>
                                    </div>
                                </div>
                                <div class="flex items-center gap-3">
                                    <div
                                        class="rounded-xl bg-primary bg-opacity-20 h-10 w-10 flex items-center justify-center">
                                        <Icon icon="tabler:currency-euro" class="text-primary h-6 w-6" />
                                    </div>
                                    <div class="flex flex-col items-start">
                                        <span class="font-semibold">12 378 €</span>
                                        <span class="text-sm text-gray-500">Spotreba</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="bg-base-content/10 mx-1 h-px" />
                        <div class="space-y-4">
                            <span class="text-sm opacity-50">DETAILY</span>
                            <div class="space-y-3">
                                <div class="flex gap-2 items-center">
                                    <span class="font-semibold">Status:</span>
                                    <div class="badge badge-success">Aktívny</div>
                                    <div class="rounded-full bg-success bg-opacity-20 h-7 w-7 flex items-center justify-center">
                                        <Icon icon="heroicons:globe-alt" class="text-success h-5 w-5" />
                                    </div>
                                    <div class="rounded-full bg-neutral-content bg-opacity-20 h-7 w-7 flex items-center justify-center">
                                        <Icon icon="heroicons:device-phone-mobile-20-solid" class="text-gray-400 h-5 w-5" />
                                    </div>
                                </div>
                                <div class="flex gap-2 items-center">
                                    <span class="font-semibold">Email:</span>
                                    <span>hischke@gmail.com</span>
                                </div>
                                <div class="flex gap-2 items-center">
                                    <span class="font-semibold">Tel:</span>
                                    <span>+421 905 123 456</span>
                                </div>
                                <div class="flex gap-2">
                                    <span class="font-semibold">Krajina:</span>
                                    <span>SK</span>
                                </div>
                            </div>
                        </div>
                        <div class="justify-center flex">
                            <div class="btn btn-primary">Upraviť</div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Right side -->
            <div class="space-y-6">
                <ul class="menu menu-horizontal bg-base-200">
                    <li class="active"><NuxtLink>Prehľad</NuxtLink></li>
                    <li><NuxtLink>Cestovatelia</NuxtLink></li>
                    <li><NuxtLink>Notifikácie</NuxtLink></li>
                    <li><NuxtLink>História aktivít</NuxtLink></li>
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
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox" checked="checked">
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox">
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox">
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
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox">
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox" checked="checked">
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox" checked="checked">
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
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox" checked="checked">
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox">
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox" checked="checked">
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
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox" checked="checked">
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox" checked="checked">
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox" checked="checked">
                                            </label>
                                        </td>
                                    </tr>
                                    <!-- row 5 -->
                                    <tr>
                                        <td>
                                            <span>Iné marketingové upozornenia</span>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox" checked="checked">
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox">
                                            </label>
                                        </td>
                                        <td>
                                            <label>
                                                <input type="checkbox" :disabled="!isEditing" class="checkbox" checked="checked">
                                            </label>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="flex p-6">
                            <button class="btn btn-sm" @click="toggleEditMode">{{ isEditing ? 'Uložiť' : 'Upraviť na žiadosť zákazníka' }}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const isEditing = ref(false)

const toggleEditMode = () => {
  isEditing.value = !isEditing.value
}
</script>
