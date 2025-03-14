<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs title="Vacation Search" />
        <!-- Filter tabs -->
        <SearchGreatFilter />
        <!-- Result table -->
        <div class="flex-col">
            <div class="flex flex-row gap-6">
                <div
                    :class="{
                        'bg-gray-100 text-gray-500': activeTab !== 'results',
                        'bg-white text-primary': activeTab === 'results',
                    }"
                    class="justify-center border-gray-200 card-bordered cursor-pointer items-center px-[20px] py-[15px] inline-block rounded-tl-[6px] rounded-tr-[6px] font-bold"
                    @click="
                        activeTab = 'results';
                        showVacationDetailCard = false;
                    "
                >
                    Výsledky
                </div>

                <div
                    :class="{
                        'bg-gray-100 text-gray-500':
                            activeTab !== 'vacationDetail',
                        'bg-white text-primary': activeTab === 'vacationDetail',
                    }"
                    class="cursor-pointer relative justify-center px-[20px] py-[10px] inline-block rounded-tl-[6px] rounded-tr-[6px] border-gray-200 card-bordered"
                    @click="
                        activeTab = 'vacationDetail';
                        showVacationDetailCard = true;
                    "
                >
                    <div class="flex flex-col gap-1 items-start font-bold">
                        Fafa Premium Resort*****
                        <div class="text-sm text-gray-400">3.6. | 8 dní</div>
                    </div>
                    <div
                        class="cursor-pointer absolute top-0 right-0 p-1 hover:bg-gray-200 rounded-sm hover:text-gray-700 text-gray-400"
                    >
                        <Icon icon="tabler:x" class="h-4 w-4" />
                    </div>
                </div>
            </div>

            <!-- Conditionally render components based on activeTab -->
            <SearchResultCard v-if="activeTab === 'results'" />
            <VacationDetailCard v-if="activeTab === 'vacationDetail'" />
        </div>
        <!-- Modal Hotel Details -->
        <SearchModalHotel />
    </div>
</template>

<script lang="ts">
export default {
    data() {
        return {
            activeTab: 'results',
            showVacationDetailCard: false,
        };
    },
};
</script>
