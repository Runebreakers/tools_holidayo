<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs title="Vacation Search" />
        <!-- Filter tabs -->
        <SearchGreatFilter
            :selected-destinations="selectedDestinations"
            @search="handleSearch"
            @update:selected-destinations="updateSelectedDestinations"
        />

        <span
            v-if="loadingVacations"
            class="loading loading-bars loading-xl mx-auto text-primary"
        />

        <!-- Result table -->
        <div class="flex-col">
            <div class="flex flex-row gap-6">
                <div
                    v-if="vacations.length"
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
                v-if="activeTab === 'results' && vacations.length"
                :vacations="vacations"
                :total="total"
                :destinations="destinations"
                :destination-counts="destinationCounts"
                :current-page="currentPage"
                :selected-destinations="selectedDestinations"
                :selected-hotel-id="selectedHotel?.id"
                @selected-hotel-id="selectHotel"
                @select-hotel-for-modal="selectHotelForModal"
                @prev-page="page => handleSearchNextPage(page)"
                @next-page="page => handleSearchNextPage(page)"
                @update:selected-destinations="updateSelectedDestinations"
            />
            <VacationDetailCard v-if="activeTab !== 'results'" />
        </div>

        <div
            v-if="
                selectedHotel?.name &&
                activeTab === 'results' &&
                datePools.length
            "
            id="search-available-dates-result"
            class="bg-base-100 w-full flex flex-col gap-2 justify-center items-center py-4"
        >
            <h3 class="text-xl font-medium">Turnusy pre hotel:</h3>
            <table class="table w-full max-w-[800px] bg-base-200" />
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
                :selected-children-ages="selectedChildrenAges"
                :hotel-slug="selectedHotel.urlSlug"
                :was-availability-checked="wasAvailabilityCheckedFor"
                :loading-availability="loadingAvailabilityForDatePoolId"
                @hotel-slug-selected="handleHotelSlugSelected"
                @check-availability="checkAvailability"
            />
        </div>

        <!-- Modal Hotel Details -->
        <SearchModalHotel
            v-if="selectedHotelForModal"
            :hotel-data="selectedHotelForModal"
            :travel-offices="travelOffices"
        />

        <!-- Availability Modal (shows when availabilityResult is not empty) -->
        <div
            v-if="
                currentAvailabilityDatePoolId &&
                availabilityResult?.[currentAvailabilityDatePoolId]
            "
            class="modal modal-open"
        >
            <div class="modal-box relative max-w-[80vw]">
                <h3 class="text-lg font-bold mb-4">
                    Aktuálna dostupnosť izieb
                </h3>

                <div class="overflow-x-auto">
                    <table class="table w-full">
                        <thead>
                            <tr>
                                <th>Typ izby</th>
                                <th>Strava</th>
                                <th>Stav</th>
                                <th>Poplatky</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="(res, idx) in availabilityResult[
                                    currentAvailabilityDatePoolId
                                ].sort((a, b) => {
                                    // sort by price
                                    return (
                                        a.availability?.addons.reduce(
                                            (acc, curr) =>
                                                acc +
                                                Number(curr.discountedPrice) *
                                                    Number(curr.count),
                                            0,
                                        ) -
                                        b.availability?.addons.reduce(
                                            (acc, curr) =>
                                                acc +
                                                Number(curr.discountedPrice) *
                                                    Number(curr.count),
                                            0,
                                        )
                                    );
                                })"
                                :key="res.externalDateId + idx"
                            >
                                <!-- Room Type -->
                                <td>{{ res.roomType }}</td>

                                <!-- Catering -->
                                <td>{{ res.catering }}</td>

                                <!-- Availability Status -->
                                <td>
                                    <span
                                        v-if="res.availability?.available"
                                        class="font-semibold text-green-600"
                                    >
                                        Dostupné
                                    </span>
                                    <span
                                        v-else
                                        class="font-semibold text-red-600"
                                    >
                                        Vypredané
                                    </span>
                                </td>

                                <!-- Addons -->
                                <td>
                                    <div
                                        v-if="
                                            res.availability?.addons &&
                                            res.availability.addons.length
                                        "
                                        class="flex gap-2 whitespace-nowrap"
                                    >
                                        <div
                                            v-for="addon in res.availability
                                                .addons"
                                            :key="addon.id + idx"
                                        >
                                            <template
                                                v-if="addon.id === 'per-adult'"
                                            >
                                                Dosp.
                                                <strong>{{
                                                    formatCurrency(
                                                        parseFloat(
                                                            addon.discountedPrice,
                                                        ),
                                                    )
                                                }}</strong>
                                            </template>
                                            <template
                                                v-else-if="
                                                    addon.id === 'per-child'
                                                "
                                            >
                                                | Dieťa
                                                <strong>{{
                                                    formatCurrency(
                                                        parseFloat(
                                                            addon.discountedPrice,
                                                        ),
                                                    )
                                                }}</strong>
                                            </template>
                                            <template
                                                v-else-if="
                                                    addon.id === 'per-infant'
                                                "
                                            >
                                                | Novor.
                                                <strong>{{
                                                    formatCurrency(
                                                        parseFloat(
                                                            addon.discountedPrice,
                                                        ),
                                                    )
                                                }}</strong>
                                            </template>
                                            <template v-else>
                                                {{ addon.name }}:
                                                <strong>{{
                                                    formatCurrency(
                                                        parseFloat(
                                                            addon.discountedPrice,
                                                        ),
                                                    )
                                                }}</strong>
                                            </template>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <strong class="whitespace-nowrap">
                                        {{
                                            formatCurrency(
                                                res.availability?.addons.reduce(
                                                    (acc, curr) =>
                                                        acc +
                                                        Number(
                                                            curr.discountedPrice,
                                                        ) *
                                                            Number(curr.count),
                                                    0,
                                                ),
                                            ) || '--.--'
                                        }}
                                    </strong>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div class="modal-action mt-4">
                    <button
                        class="btn"
                        @click="currentAvailabilityDatePoolId = null"
                    >
                        Zavrieť
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import {ref, computed} from 'vue';
import type {Vacation} from '~/types/client/vacations';

// ACTIVE TAB
const activeTab = ref<'results' | string>('results');
const loadingVacations = ref(false);

// VACATIONS & HOTEL
const vacations = ref<Vacation[]>([]);
const selectedHotel = ref<Vacation['hotel'] | null>(null);
const selectedHotelForModal = ref<Vacation['hotel'] | null>(null);

// STORES THE AVAILABILITY RESPONSE
const availabilityResult = ref<{
    [key: string]: {
        availability: {
            available: boolean;
            addons: {
                id: string;
                name: string;
                discountedPrice: string;
                price: string;
                count: number;
            }[];
        };
        catering: string | null;
        roomType: string | null;
        externalDateId: string;
    }[];
}>(); // or a more specific type if you have one

const loadingAvailabilityForDatePoolId = ref<string[]>([]);
const wasAvailabilityCheckedFor = ref<string[]>([]);
const currentAvailabilityDatePoolId = ref<string | null>(null);

// DATE POOLS
const datePools = computed(() => {
    // return datepolls of selected hotel
    const vacationData = vacations.value.find(
        v => v.hotel.id === selectedHotel.value?.id,
    );
    if (!vacationData) return [];
    return vacationData?.date_pools || [];
});

// TABS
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

// PAGINATION
const currentPage = ref(1);

// HANDLE HOTEL SLUG
const handleHotelSlugSelected = async (entry: {
    hotelSlug: string;
    datePoolId: string;
    adults: string;
    children: string;
    childrenAges: string[];
}) => {
    handleOpenTab(entry.hotelSlug);
    // get availability dates data if needed
};

// CHECK AVAILABILITY
const checkAvailability = async (entry: {
    hotelSlug: string;
    datePoolId: string;
    adults: string;
    children: string;
    childrenAges: string[];
}) => {
    // if already checked, do not check again and show modal
    if (wasAvailabilityCheckedFor.value.includes(entry.datePoolId)) {
        console.warn('Availability already checked for this date pool');
        currentAvailabilityDatePoolId.value = entry.datePoolId;
        return;
    }

    handleOpenTab(entry.hotelSlug);
    loadingAvailabilityForDatePoolId.value = [
        ...loadingAvailabilityForDatePoolId.value,
        entry.datePoolId,
    ];

    const availabilityRes = await $fetch(
        `/api/vacations/tours/availability/${entry.datePoolId}`,
        {
            query: {
                adults: entry.adults,
                children: entry.children,
                children_ages: entry.childrenAges,
            },
        },
    );

    // Store the response in a ref so we can show it in a modal
    availabilityResult.value = availabilityRes
        ? {
              ...availabilityResult.value,
              [entry.datePoolId]: [...availabilityRes],
          }
        : availabilityResult.value;
    loadingAvailabilityForDatePoolId.value =
        loadingAvailabilityForDatePoolId.value.filter(
            id => id !== entry.datePoolId,
        );
    wasAvailabilityCheckedFor.value.push(entry.datePoolId);
};

// SELECT HOTEL
const selectHotel = (hotelId: string) => {
    console.log('selected hotel', hotelId);
    const hotelById = vacations.value.find(v => v.hotel.id === hotelId);
    if (hotelById) {
        selectedHotel.value = hotelById.hotel;
    }
    setTimeout(() => {
        document
            .getElementById('search-available-dates-result')
            ?.scrollIntoView({behavior: 'smooth'});
    }, 500);
};

const selectHotelForModal = (hotelId: string) => {
    console.log('selected hotel for modal', hotelId);
    const hotelById = vacations.value.find(v => v.hotel.id === hotelId);
    console.log(hotelById);
    if (hotelById) {
        selectedHotelForModal.value = hotelById.hotel;
        (document.getElementById('hotel_modal') as any)?.showModal();
    }
};

// TRAVEL OFFICES
const travelOffices = computed(() => {
    const vacationData = vacations.value.find(
        v => v.hotel.id === selectedHotelForModal.value?.id,
    );
    const offices = vacationData?.date_pools?.map(dp => dp.travel_office) || [];
    return Array.from(new Set(offices));
});

// OTHER REFS
const selectedAdults = ref('2');
const selectedChildrenAges = ref<string[]>([]);

const selectedDestinations = ref<string[]>([]);
const destinations = ref<
    {
        country: string;
        subDestinations: string[];
    }[]
>([]);
const destinationCounts = ref<Record<string, number>>({});

const total = ref(0);

const lastQuery = ref<string>('');

const updateSelectedDestinations = (val: string[]) => {
    selectedDestinations.value = val;
};

// MAIN SEARCH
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
    selectedTravelOffice: string[];
    tourId: string;
    page: string;
}) {
    loadingVacations.value = true;
    const query = new URLSearchParams();
    query.set('adults', params.adults || '2');
    selectedAdults.value = params.adults || '2';

    if (params.childrenAges) {
        selectedChildrenAges.value =
            params.childrenAges?.filter(val => val?.length > 0) || [];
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
    if (params.tourId) query.set('tourId', params.tourId);
    if (params.selectedTravelOffice)
        query.set('travel_office', params.selectedTravelOffice.join(','));

    currentPage.value = 1;
    query.set('page', '1');

    lastQuery.value = query.toString();

    try {
        // @ts-ignore
        const response = (await $fetch(`/api/vacations/search?${query}`)) as {
            vacations: Vacation[];
        };

        loadingVacations.value = false;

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

        if (totalResponse?.numberOfHotelsPerCityObject) {
            destinationCounts.value = {
                ...destinationCounts.value,
                ...totalResponse.numberOfHotelsPerCityObject,
            };
        }

        if (totalResponse?.numberOfHotelsPerCountryObject) {
            destinationCounts.value = {
                ...destinationCounts.value,
                ...totalResponse.numberOfHotelsPerCountryObject,
            };
        }
    } catch (error) {
        console.error('Error fetching vacations:', error);
        loadingVacations.value = false;
        // handle error (toast, etc.)
    }
}

async function handleSearchNextPage(page: string) {
    const query = new URLSearchParams(lastQuery.value);
    query.set('page', page);
    currentPage.value = Number(page);

    try {
        // @ts-ignore
        const response = (await $fetch(`/api/vacations/search?${query}`)) as {
            vacations: Vacation[];
        };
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
