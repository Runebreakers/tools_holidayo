<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Business case detail" />
        <template v-if="businessCaseDetail">
            <div class="grid grid-cols-[1fr_3fr] justify-between gap-6">
                <!-- Left side -->
                <BusinessCaseCard
                    :bc-id="businessCaseDetail.id"
                    :title="`${businessCaseDetail.name} ${businessCaseDetail.surname}`"
                    :full-name="`${businessCaseDetail.name} ${businessCaseDetail.surname}`"
                    :email="businessCaseDetail.email"
                    :phone="businessCaseDetail.phone_number"
                    :status="businessCaseDetail.status"
                />
                <!-- Right side -->
                <div class="space-y-6">
                    <ul class="menu menu-horizontal bg-base-200">
                        <li>
                            <NuxtLink class="active" to="/business-cases/single"
                                >Prehľad</NuxtLink
                            >
                        </li>
                        <!-- <li>
                        <NuxtLink to="/business-cases/single/travelers"
                            >Cestovatelia</NuxtLink
                        >
                    </li>
                    <li>
                        <NuxtLink to="/business-cases/single/vacations"
                            >Dovolenky</NuxtLink
                        >
                    </li> -->
                        <li>
                            <NuxtLink to="/business-cases/single/attachments"
                                >Prílohy</NuxtLink
                            >
                        </li>
                    </ul>

                    <BusinessCasesActivitiesList />

                    <div class="grid grid-cols-3 gap-6">
                        <div class="card bg-base-100 card-bordered">
                            <div class="card-body gap-0">
                                <div class="card-title gap-0">Cestujúci</div>
                                <div class="mt-4 flex items-center gap-3">
                                    <div
                                        class="rounded-xl bg-primary bg-opacity-5 h-12 w-14 flex items-center justify-center"
                                    >
                                        <Icon
                                            icon="tabler:user"
                                            class="text-primary h-6 w-6"
                                        />
                                    </div>
                                    <div
                                        class="flex items-center justify-between w-full"
                                    >
                                        <p class="font-semibold">Dospelí</p>
                                        <p
                                            class="font-semibold text-primary text-end"
                                        >
                                            2
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-4 flex items-center gap-3">
                                    <div
                                        class="rounded-xl bg-info bg-opacity-10 h-12 w-14 flex items-center justify-center"
                                    >
                                        <Icon
                                            icon="tabler:mood-kid"
                                            class="text-info h-6 w-6"
                                        />
                                    </div>
                                    <div
                                        class="flex items-center justify-between w-full"
                                    >
                                        <div>
                                            <p class="font-semibold">Deti</p>
                                            <span class="text-sm text-gray-500"
                                                >Vek detí: 12,6</span
                                            >
                                        </div>
                                        <p
                                            class="font-semibold text-info text-end"
                                        >
                                            2
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="card bg-base-100 card-bordered">
                            <div class="card-body gap-0">
                                <div class="card-title gap-0">
                                    Rozpočet a termíny
                                </div>
                                <div class="mt-4 flex items-center gap-3">
                                    <div
                                        class="rounded-xl bg-primary bg-opacity-5 h-12 w-14 flex items-center justify-center"
                                    >
                                        <Icon
                                            icon="tabler:cash"
                                            class="text-primary h-6 w-6"
                                        />
                                    </div>
                                    <div
                                        class="flex items-center justify-between w-full"
                                    >
                                        <p class="font-semibold">Rozpočet</p>
                                        <p
                                            class="font-semibold text-primary text-end"
                                        >
                                            1 500 €
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-4 flex items-center gap-3">
                                    <div
                                        class="rounded-xl bg-info bg-opacity-10 h-12 w-14 flex items-center justify-center"
                                    >
                                        <Icon
                                            icon="tabler:calendar-month"
                                            class="text-info h-6 w-6"
                                        />
                                    </div>
                                    <div
                                        class="flex items-center justify-between w-full"
                                    >
                                        <p class="font-semibold">Termíny</p>
                                        <p
                                            class="font-semibold text-info text-end"
                                        >
                                            12.08. - 14.09.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="card bg-base-100 card-bordered">
                            <div class="card-body gap-0">
                                <div class="card-title gap-0">
                                    Destinácie a doprava
                                </div>
                                <div class="mt-4 flex items-center gap-3">
                                    <div
                                        class="rounded-xl bg-primary bg-opacity-5 h-12 w-14 flex items-center justify-center"
                                    >
                                        <Icon
                                            icon="tabler:map-pin"
                                            class="text-primary h-6 w-6"
                                        />
                                    </div>
                                    <div
                                        class="flex items-center justify-between w-full"
                                    >
                                        <p class="font-semibold">Destinácie</p>
                                        <p
                                            class="font-semibold text-primary text-end"
                                        >
                                            Tunisko, Turecko
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-4 flex items-center gap-3">
                                    <div
                                        class="rounded-xl bg-info bg-opacity-10 h-12 w-14 flex items-center justify-center"
                                    >
                                        <Icon
                                            icon="tabler:calendar-month"
                                            class="text-info h-6 w-6"
                                        />
                                    </div>
                                    <div
                                        class="flex items-center justify-between w-full"
                                    >
                                        <div>
                                            <p class="font-semibold">Doprava</p>
                                            <span class="text-sm text-gray-500"
                                                >Letecká</span
                                            >
                                        </div>
                                        <p
                                            class="font-semibold text-info text-end"
                                        >
                                            Bratislava
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- <BusinessCasesEmailLog /> -->
                </div>
            </div>
        </template>
    </div>
</template>
<script lang="ts" setup>
import {onMounted} from 'vue';
const slug = useRoute().params.slug;
const businessCaseDetail = ref();
// API calls
const fetchBusinessCaseDetail = async () => {
    const response = await $fetch(`/api/business-cases/${slug}`);
    businessCaseDetail.value = response;
};

// Life cycle
onMounted(() => {
    fetchBusinessCaseDetail();
});
</script>
