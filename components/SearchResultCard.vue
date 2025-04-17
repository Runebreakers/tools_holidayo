<template>
    <div class="space-y-6">
        <div
            class="bg-base-100 sm:flex-row items-start rounded-bl-[6px] rounded-br-[6px] rounded-tr-[6px] p-[24px] grid grid-cols-3 gap-4"
        >
            <!-- Left column with your filter or other UI -->
            <div class="col-span-3 gap-4 flex h-full flex-row grid grid-cols-3">
                <div class="col-span-1">
                    <MultiSelectDropdown
                        v-if="destinations"
                        :model-value="computedSelectedDestinations"
                        :options="destinations"
                        :destination-counts="destinationCounts"
                        placeholder="Vyberte destinácie"
                        @update:model-value="
                            val => $emit('update:selectedDestinations', val)
                        "
                    />
                </div>
                <div class="col-span-2 flex flex-row gap-4 justify-between">
                    <input
                        v-model="hotelNameSearchText"
                        type="text"
                        class="input input-bordered max-w-[200px]"
                        placeholder="Hľadať hotel"
                    />
                    <div class="flex gap-8 items-center">
                        <div class="form-control">
                            <label class="label cursor-pointer gap-2">
                                <input
                                    v-model="selectedView"
                                    type="radio"
                                    name="radio-10"
                                    class="radio checked:bg-primary"
                                    :checked="selectedView === 'list'"
                                    value="list"
                                />
                                <span class="label-text">List</span>
                            </label>
                        </div>
                        <div class="form-control">
                            <label class="label cursor-pointer gap-2">
                                <input
                                    v-model="selectedView"
                                    value="map"
                                    :checked="selectedView === 'map'"
                                    type="radio"
                                    name="radio-10"
                                    class="radio checked:bg-primary"
                                />
                                <span class="label-text">Mapa</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right column with the table -->
            <div class="col-span-3 flex-col gap-4 flex">
                <div class="w-full flex justify-between items-center"></div>

                <!-- Main Table -->

                <GoogleMap
                    v-if="selectedView === 'map'"
                    api-key="AIzaSyBYkq-2ldIaW0TCNLr2N3S_ROYAIljoBys"
                    class="w-full h-[800px]"
                    :center="mapCenterPoint"
                    :zoom="15"
                >
                    <CustomMarker
                        v-for="mapData in hotelMapDatas"
                        :key="`${mapData.position.lat}-${mapData.position.lng}`"
                        :options="{
                            position: mapData.position,
                            anchorPoint: 'BOTTOM_CENTER',
                        }"
                        @click="onSelectHotelPin(mapData.hotelData.hotelId)"
                    >
                        <div
                            class="text-left absolute left-1/2 -translate-x-1/2 transition-all after:absolute after:border-r after:border-b after:rotate-45 translate-y-1/2 min-w-fit px-4 py-1 rounded-full border-cyan-400 after:-bottom-[5px] after:w-2 after:h-2 bottom-2 shadow-md flex justify-center items-center h-fit border cursor-pointer hover:border-2 bg-cyan-400 border-white after:border-white after:bg-cyan-400"
                        >
                            <div
                                v-if="
                                    selectedHotelIdPin ===
                                    mapData.hotelData.hotelId
                                "
                                class="max-w-[350px] h-[120px] bg-white rounded-xl absolute -top-[140px] justify-center items-center p-2 flex flex-row gap-2"
                            >
                                <img
                                    :src="mapData.hotelData.thumbnail"
                                    class="w-[80px] h-[80px] rounded-xl"
                                />
                                <div
                                    class="flex flex-1 flex-col justify-start gap-2"
                                >
                                    <div
                                        class="font-bold text-[16px] text-gray-600 flex flex-row gap-1 items-center"
                                    >
                                        {{ mapData.hotelData.hotelName }}
                                        <svg
                                            v-for="item in Array.from(
                                                {length: 5},
                                                (_, i) => i + 1,
                                            )"
                                            :key="`star-${item}-${mapData.hotelData.hotelId}`"
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                        >
                                            <path
                                                fill-rule="evenodd"
                                                clip-rule="evenodd"
                                                d="M12.4739 19.4866C12.1824 19.333 11.834 19.3329 11.5423 19.4862L6.65262 22.057C5.91898 22.4427 5.06151 21.8197 5.20165 21.0028L6.13575 15.5575C6.19144 15.2328 6.08369 14.9016 5.84766 14.6718L1.887 10.8165C1.29273 10.2381 1.62033 9.22924 2.44108 9.11029L7.90499 8.31842C8.23085 8.2712 8.51258 8.06659 8.6583 7.77132L11.1034 2.81701C11.4702 2.07376 12.53 2.07376 12.8968 2.81701L15.3419 7.77133C15.4876 8.06659 15.7694 8.2712 16.0952 8.31842L21.5591 9.11029C22.3799 9.22924 22.7075 10.2381 22.1132 10.8165L18.1526 14.6718C17.9165 14.9016 17.8088 15.2328 17.8645 15.5575L18.7982 21.0005C18.9384 21.8178 18.08 22.4408 17.3464 22.0542L12.4739 19.4866Z"
                                                fill="#FFBE00"
                                                style="
                                                    fill: #ffbe00;
                                                    fill: color(
                                                        display-p3 1 0.7451 0
                                                    );
                                                    fill-opacity: 1;
                                                "
                                            />
                                        </svg>
                                    </div>

                                    <div class="text-sm text-gray-400">
                                        {{ mapData.hotelData.hotelCountry }},
                                        {{ mapData.hotelData.hotelCity }}
                                    </div>
                                </div>
                            </div>
                            <span
                                className="truncate text-base py-1 text-white font-medium"
                            >
                                {{ mapData.placeholder }}
                            </span>
                        </div>
                    </CustomMarker>
                </GoogleMap>
                <template v-if="selectedView === 'list'">
                    <table class="table border-[1px] border-gray-300">
                        <thead>
                            <tr class="bg-gray-100">
                                <th>Názov</th>
                                <th>
                                    <!-- This column heading includes an SVG for star rating. Left as-is -->
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                        fill="none"
                                    >
                                        <!-- star path details omitted for brevity -->
                                    </svg>
                                </th>

                                <th>Destinácia</th>
                                <th>Typ</th>
                                <th>Letisko</th>
                                <th>Mesto</th>
                                <th>Pláž</th>
                                <th>AR</th>
                                <th>Cena</th>
                                <th />
                            </tr>
                        </thead>
                        <tbody>
                            <!-- Instead of static rows, loop over vacations -->
                            <VacationSearchTableRow
                                v-for="vacation in vacations.filter(v => {
                                    if (hotelNameSearchText) {
                                        return v.hotel.name
                                            .toLowerCase()
                                            .toLowerCase()
                                            .includes(
                                                hotelNameSearchText.toLowerCase(),
                                            );
                                    }
                                    return true;
                                })"
                                :tour-operator="'Hello'"
                                :distance-airport="
                                    vacation.hotel.nearby.find(
                                        n => n.name === 'Letisko',
                                    )?.distance || ''
                                "
                                :distance-city="
                                    vacation.hotel.nearby.find(
                                        n => n.name === 'Centrum mesta',
                                    )?.distance || ''
                                "
                                :id="vacation.vacation_id"
                                :key="vacation.vacation_id"
                                :hotel-image-urls="vacation.hotel.photos ?? []"
                                :hotel-name="vacation.hotel.name"
                                :star="vacation.hotel.hotelStars"
                                :type="'Hotel'"
                                :destination="vacation.hotel.city"
                                :distance-beach="
                                    vacation.hotel.nearby.find(
                                        n => n.name === 'Pláž',
                                    )?.distance || ''
                                "
                                :ar="vacation.hotel.rating"
                                :is-selected="
                                    vacation.hotel.id === selectedHotelId
                                "
                                :price="vacation.hotel.startingPrice"
                                @click="
                                    () =>
                                        $emit(
                                            'selected-hotel-id',
                                            vacation.hotel.id,
                                        )
                                "
                                @select-for-modal="
                                    () =>
                                        $emit(
                                            'select-hotel-for-modal',
                                            vacation.hotel.id,
                                        )
                                "
                            />
                        </tbody>
                    </table>

                    <!-- Table footer (pagination, etc.) -->
                    <div class="flex flex-row justify-between w-full">
                        <div class="flex flex-row gap-3 items-center">
                            <select class="select select-bordered select-md">
                                <option value="">12</option>
                                <option
                                    v-for="(label, status) in dateOptions"
                                    :key="status"
                                    :value="status"
                                >
                                    {{ label }}
                                </option>
                            </select>
                            <div class="text-sm text-gray-300">
                                Showing 1 to {{ vacations.length }} of
                                {{ total }} entries
                            </div>
                        </div>
                        <div class="flex justify-center">
                            <div class="join">
                                <button
                                    class="join-item btn"
                                    @click="
                                        $emit(
                                            'prev-page',
                                            Math.min(currentPage - 1, 1),
                                        )
                                    "
                                >
                                    «
                                </button>
                                <button class="join-item btn">
                                    Page {{ currentPage }} of
                                    {{
                                        Math.ceil(
                                            Number(total / 1) /
                                                Number(vacations.length || 1),
                                        )
                                    }}
                                </button>
                                <button
                                    class="join-item btn"
                                    @click="
                                        $emit(
                                            'next-page',
                                            Math.min(
                                                currentPage + 1,
                                                Math.ceil(
                                                    Number(total / 1) /
                                                        Number(
                                                            vacations.length ||
                                                                1,
                                                        ),
                                                ),
                                            ),
                                        )
                                    "
                                >
                                    »
                                </button>
                            </div>
                        </div>
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref} from 'vue';
import type {Vacation} from '~/types/client/vacations';
import {GoogleMap, CustomMarker} from 'vue3-google-map';

const props = defineProps<{
    vacations: Vacation[];
    total: number;
    currentPage: number;
    destinations: {
        country: string;
        subDestinations: string[];
    }[];
    selectedDestinations: string[];
    destinationCounts: Record<string, number>;
    selectedHotelId?: string;
}>();

const hotelMapDatas = computed(() => {
    console.log(props.vacations);
    return props.vacations
        .map(vacation => {
            return {
                position: {
                    lat: parseFloat(vacation.hotel.latitude),
                    lng: parseFloat(vacation.hotel.longitude),
                },
                placeholder: formatCurrency(
                    parseFloat(vacation.hotel.startingPrice),
                ),
                hotelData: {
                    hotelId: vacation.hotel.id,
                    hotelName: vacation.hotel.name,
                    hotelCity: vacation.hotel.city,
                    hotelCountry: vacation.hotel.country,
                    hotelStars: vacation.hotel.hotelStars,
                    thumbnail: vacation.hotel.photos?.[0],
                },
            };
        })
        .filter(hotelMapData => {
            return (
                !isNaN(hotelMapData.position.lat) &&
                !isNaN(hotelMapData.position.lng)
            );
        });
});

const selectedHotel = computed(() => {
    return props.vacations
        .map(v => v.hotel)
        .find(h => h.id === props.selectedHotelId);
});

const selectedHotelIdPin = ref<string>('');

const onSelectHotelPin = (hotelId: string) => {
    if (selectedHotelIdPin.value === hotelId) {
        selectedHotelIdPin.value = '';
        return;
    }
    selectedHotelIdPin.value = hotelId;
};

const mapCenterPoint = computed(() => {
    return selectedHotel.value
        ? {
              lat: parseFloat(selectedHotel.value?.latitude),
              lng: parseFloat(selectedHotel.value?.longitude),
          }
        : hotelMapDatas.value.length > 0
          ? hotelMapDatas.value?.[0]?.position
          : defaultCenterPoint;
});

const computedSelectedDestinations = computed(() => {
    return props.selectedDestinations;
});
const hotelNameSearchText = ref<string>('');

defineEmits([
    'selected-hotel-id',
    'prev-page',
    'next-page',
    'update:selectedDestinations',
    'select-hotel-for-modal',
]);

const dateOptions = ref<string[]>([]);

const selectedView = ref<'list' | 'map'>('list');

const defaultCenterPoint = {lat: 40.689247, lng: -74.044502};
</script>
