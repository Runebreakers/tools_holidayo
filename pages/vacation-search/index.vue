<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs title="Vacation Search" />
        <!-- Filter tabs -->
        <SearchGreatFilter
            :selected-destinations="selectedDestinations"
            @search="handleSearch"
            @update:selected-destinations="updateSelectedDestinations"
        />

        <!-- Result table -->
        <div class="flex-col">
            <div class="flex flex-row gap-6">
                <div
                    :class="{
                        'bg-gray-100 text-gray-500': activeTab !== 'results',
                        'bg-white text-primary': activeTab === 'results',
                    }"
                    class="justify-center border-gray-200 card-bordered cursor-pointer items-center px-[20px] py-[15px] inline-block rounded-tl-[6px] rounded-tr-[6px] font-bold"
                    @click="activeTab = 'results'"
                >
                    Výsledky
                </div>

                <!-- Dynamically render each opened tab -->
                <div
                    v-for="tab in openedTabs"
                    :key="tab.slug"
                    :class="{
                        'bg-gray-100 text-gray-500': activeTab !== tab.slug,
                        'bg-white text-primary': activeTab === tab.slug,
                    }"
                    class="cursor-pointer relative justify-center px-[20px] py-[10px] inline-block rounded-tl-[6px] rounded-tr-[6px] border-gray-200 card-bordered"
                    @click="activeTab = tab.slug"
                >
                    <!-- Tab title, rating, date info, etc. -->
                    <div class="flex flex-col gap-1 items-start font-bold">
                        {{ tab.title }}
                        <div class="text-sm text-gray-400">
                            {{ tab.subTitle }}
                        </div>
                    </div>

                    <!-- Close button on tab -->
                    <div
                        class="cursor-pointer absolute top-0 right-0 p-1 hover:bg-gray-200 rounded-sm hover:text-gray-700 text-gray-400"
                        @click.stop="closeTab(tab.slug)"
                    >
                        <Icon icon="tabler:x" class="h-4 w-4" />
                    </div>
                </div>
            </div>

            <!-- Conditionally render components based on activeTab -->
            <SearchResultCard
                v-if="activeTab === 'results'"
                :vacations="vacations"
                :total="total"
                :destinations="destinations"
                :current-page="currentPage"
                :selected-destinations="selectedDestinations"
                @selected-hotel-id="selectHotel"
                @prev-page="page => handleSearchNextPage(page)"
                @next-page="page => handleSearchNextPage(page)"
                @update:selected-destinations="updateSelectedDestinations"
            />
            <VacationDetailCard v-else />
        </div>

        <div
            v-if="
                selectedHotel?.urlSlug &&
                datePools.length &&
                activeTab === 'results'
            "
            class="bg-base-100 flex flex-col sm:flex-row items-start rounded-[6px] p-[24px] gap-[26px]"
        >
            <SearchAvailableDates
                :date-pools="datePools"
                :selected-adults="selectedAdults"
                :selected-children="selectedChildren"
                :selected-children-ages="selectedChildrenAges"
                :hotel-slug="selectedHotel.urlSlug"
                @hotel-slug-selected="slug => handleOpenTab(slug)"
            />
        </div>
        <!-- Modal Hotel Details -->
        <SearchModalHotel
            v-if="selectedHotel"
            :hotel-data="selectedHotel"
            :travel-offices="travelOffices"
        />
    </div>
</template>

<script lang="ts" setup>
import {ref} from 'vue';
import type {Vacation} from '~/types/client/vacations';

const activeTab = ref<'results' | string>('results');

const vacations = ref<Vacation[]>([]);

const selectedHotel = ref<Vacation['hotel'] | null>(null);

const datePools = computed(() => {
    // return datepolls of selected hotel
    const vacationData = vacations.value.find(
        v => v.hotel.id === selectedHotel.value?.id,
    );

    if (!vacationData) return [];

    return vacationData?.date_pools || [];
});

const openedTabs = ref<{slug: string; title: string; subTitle: string}[]>([]);
const closeTab = (slug: string) => {
    openedTabs.value = openedTabs.value.filter(t => t.slug !== slug);
    if (activeTab.value === slug) {
        activeTab.value = 'results';
    }
};

const handleOpenTab = (slug: string) => {
    const vacationData = vacations.value.find(v => v.hotel.urlSlug === slug);

    if (!vacationData) return;

    const tab = {
        slug: vacationData.hotel.urlSlug,
        title: vacationData.hotel.name,
        subTitle: `${vacationData.date_pools[0].start_date} | ${vacationData.date_pools[0].nights} dní`,
    };

    if (!openedTabs.value.find(t => t.slug === tab.slug)) {
        openedTabs.value.push(tab);
    }
};

const currentPage = ref(1);

const selectHotel = (hotelId: string) => {
    console.log('selected hotel', hotelId);
    const hotelById = vacations.value.find(v => v.hotel.id === hotelId);
    if (hotelById) {
        selectedHotel.value = hotelById.hotel;
    }
};

const travelOffices = computed(() => {
    const vacationData = vacations.value.find(
        v => v.hotel.id === selectedHotel.value?.id,
    );

    const travelOffices =
        vacationData?.date_pools?.map(dp => dp.travel_office) || [];

    return Array.from(new Set(travelOffices));
});

const selectedAdults = ref('2');
const selectedChildren = ref('0');
const selectedChildrenAges = ref<string[]>([]);

const selectedDestinations = ref<string[]>([]);
const destinations = ref<
    {
        country: string;
        subDestinations: string[];
    }[]
>([]);

const total = ref(0);

const lastQuery = ref<string>('');

const updateSelectedDestinations = (val: string[]) => {
    selectedDestinations.value = val;
};

async function handleSearch(params: {
    minPrice: string;
    maxPrice: string;
    adults: string;
    childrenAges: string[];
    hotelSearch: string;
    selectedOperators: string[];
    nights: number[];
    centerDistance?: number[];
    beachDistance?: number[];
    dateRange: string[];
    discountType: 'all' | 'last-minute' | 'first-moment';
    hotelStars: number[];
    selectedFacility: string[];
    selectedMeal: string[];
    selectedTransport: string[];
    selectedTourType: string[];
    tourId: string;
    page: string;
}) {
    // 1. Construct the query. You can do it manually or with something like URLSearchParams
    const query = new URLSearchParams();

    query.set('adults', params.adults || '2');
    selectedAdults.value = params.adults || '2';

    if (params.childrenAges) {
        selectedChildrenAges.value = params.childrenAges;
        selectedChildren.value = params.childrenAges
            ?.filter(val => Number(val) >= 2 || Number(val) <= 17)
            .length.toString();
    }

    if (selectedDestinations.value.length)
        query.set('location', selectedDestinations.value.join(','));
    if (params.selectedTransport)
        query.set('transportation', params.selectedTransport.join(','));
    if (params.dateRange) query.set('start_date', params.dateRange[0]);
    if (params.dateRange) query.set('end_date', params.dateRange[1]);
    if (params.hotelStars)
        query.set('hotel_stars', params.hotelStars?.join(','));
    if (params.minPrice) query.set('min_price', params.minPrice);
    if (params.maxPrice) query.set('max_price', params.maxPrice);
    if (params.hotelSearch) query.set('hotel_search', params.hotelSearch);
    if (params.centerDistance)
        query.set('distance_center', params.centerDistance.toString());
    if (params.beachDistance)
        query.set('distance_beach', params.beachDistance.toString());
    if (params.selectedFacility)
        query.set('facilities', params.selectedFacility.join(','));
    if (params.selectedMeal)
        query.set('catering', params.selectedMeal.join(','));
    if (params.selectedTourType)
        query.set('vacation_type', params.selectedTourType.join(','));
    if (params.childrenAges)
        query.set('children_ages', params.childrenAges.join(','));
    if (params.nights) query.set('min_nights', params.nights[0].toString());
    if (params.nights) query.set('max_nights', params.nights[1].toString());
    if (params.discountType) query.set('view', params.discountType);
    if (params.tourId) query.set('tourId', params.tourId); // TODO: not yet supported

    currentPage.value = 1;
    query.set('page', '1');

    lastQuery.value = query.toString();

    try {
        // 2. Call the Nuxt 3 endpoint.
        //    If you are using the Nuxt composition API:
        //    - `useFetch` automatically prepends your site URL, or
        //    - `$fetch('/api/vacations-search?'+query.toString())` also works.
        //    Below we use the `$fetch` approach for clarity.

        // @ts-ignore
        const response = (await $fetch(`/api/vacations/search?${query}`)) as {
            vacations: Vacation[];
        };

        // 3. The response should match what your endpoint returns:
        //    { vacations: [...], total: ... }

        if (response && response.vacations) {
            console.log('setting vacations', response.vacations);
            vacations.value = response.vacations;
            activeTab.value = 'results';
        }

        // @ts-ignore
        const totalResponse = await $fetch(
            `/api/vacations/total?${query.toString()}`,
            {
                method: 'GET',
            },
        );

        if (totalResponse && totalResponse.total) {
            console.log('setting total', totalResponse.total);
            total.value = totalResponse.total;
        }

        if (totalResponse?.countries) {
            destinations.value = totalResponse.countries;
        }
    } catch (error) {
        console.error('Error fetching vacations:', error);
        // handle error (toast, etc.)
    }
}

async function handleSearchNextPage(page: string) {
    const query = new URLSearchParams(lastQuery.value);

    query.set('page', page);
    currentPage.value = Number(page);

    try {
        // 2. Call the Nuxt 3 endpoint.
        //    If you are using the Nuxt composition API:
        //    - `useFetch` automatically prepends your site URL, or
        //    - `$fetch('/api/vacations-search?'+query.toString())` also works.
        //    Below we use the `$fetch` approach for clarity.

        // @ts-ignore
        const response = (await $fetch(`/api/vacations/search?${query}`)) as {
            vacations: Vacation[];
        };

        // 3. The response should match what your endpoint returns:
        //    { vacations: [...], total: ... }

        if (response && response.vacations) {
            console.log('setting vacations', response.vacations);
            vacations.value = response.vacations;
            activeTab.value = 'results';
        }
    } catch (error) {
        console.error('Error fetching vacations:', error);
        // handle error (toast, etc.)
    }
}
</script>
