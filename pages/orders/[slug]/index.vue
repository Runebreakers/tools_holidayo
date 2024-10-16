<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs title="Detail Objednávky" />
        <div class="overflow-x-auto rounded-lg bg-base-100">
            <table class="table">
                <!-- head -->
                <thead>
                    <tr>
                        <th>Produkt</th>
                        <th>Cena</th>
                        <th>Počet</th>
                        <th>Spolu</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- row 1 -->
                    <tr>
                        <td>
                            <div class="flex items-center gap-3">
                                <div class="avatar">
                                    <div class="mask mask-squircle h-12 w-12">
                                        <img
                                            src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                            alt="Avatar Tailwind CSS Component"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div class="font-bold">Hotel Bla Bla</div>
                                    <div class="text-sm opacity-50">
                                        ID: 123456
                                    </div>
                                </div>
                            </div>
                        </td>
                        <td>
                            <span class="font-semibold">680,00 €</span>
                        </td>
                        <td>2x</td>
                        <th>
                            <span class="font-semibold">1360,00 €</span>
                        </th>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup lang="ts">
import Breadcrumbs from '~/components/Breadcrumbs.vue';
</script>
