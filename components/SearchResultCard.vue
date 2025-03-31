<template>
    <div class="space-y-6">
        <div
            class="bg-base-100 sm:flex-row items-start rounded-bl-[6px] rounded-br-[6px] rounded-tr-[6px] p-[24px] grid grid-cols-3 gap-4"
        >
            <!-- Left column with your filter or other UI -->
            <div class="col-span-1 flex-col gap-4 flex h-full">
                <MultiSelectDropdown
                    v-if="destinations"
                    :model-value="computedSelectedDestinations"
                    :options="destinations"
                    :destination-counts="destinationCounts"
                    placeholder="Vyberte destinácie"
                    always-open
                    @update:model-value="
                        val => $emit('update:selectedDestinations', val)
                    "
                />
            </div>

            <!-- Right column with the table -->
            <div class="col-span-2 flex-col gap-4 flex">
                <div class="w-full flex justify-between items-center">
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
                                    value="map"
                                    :checked="selectedView === 'map'"
                                    v-model="selectedView"
                                    type="radio"
                                    name="radio-10"
                                    class="radio checked:bg-primary"
                                />
                                <span class="label-text">Mapa</span>
                            </label>
                        </div>
                    </div>
                </div>

                <!-- Main Table -->
                <template v-if="selectedView === 'map'">
                    <GoogleMap
                        api-key="AIzaSyBYkq-2ldIaW0TCNLr2N3S_ROYAIljoBys"
                        class="w-full h-[500px]"
                        :center="mapCenterPoint"
                        :zoom="15"
                    >
                        <!-- <CustomMarker
                            v-for="point in hotelMapDatas"
                            :key="`${point.lat}-${point.lng}`"
                            :options="{position: point}"
                        /> -->
                        <CustomMarker
                            v-for="mapData in hotelMapDatas"
                            :key="`${mapData.position.lat}-${mapData.position.lng}`"
                            :options="{
                                position: mapData.position,
                                anchorPoint: 'BOTTOM_CENTER',
                            }"
                        >
                            <div
                                class="text-left absolute left-1/2 -translate-x-1/2 transition-all after:absolute after:border-r after:border-b after:rotate-45 translate-y-1/2 min-w-fit px-4 py-1 rounded-full border-cyan-400 after:-bottom-[5px] after:w-2 after:h-2 bottom-2 shadow-md flex justify-center items-center h-fit border cursor-pointer hover:border-2 bg-cyan-400 border-white after:border-white after:bg-cyan-400"
                            >
                                <span
                                    className="truncate text-base py-1 text-white font-medium"
                                >
                                    {{ mapData.placeholder }}
                                </span>
                            </div>
                        </CustomMarker>
                    </GoogleMap>
                </template>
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
    return props.vacations.map(vacation => {
        return {
            position: {
                lat: parseFloat(vacation.hotel.latitude),
                lng: parseFloat(vacation.hotel.longitude),
            },
            placeholder: formatCurrency(
                parseFloat(vacation.hotel.startingPrice),
            ),
        };
    });
});

const selectedHotel = computed(() => {
    return props.vacations
        .map(v => v.hotel)
        .find(h => h.id === props.selectedHotelId);
});

const mapCenterPoint = computed(() => {
    return selectedHotel.value
        ? {
              lat: parseFloat(selectedHotel.value?.latitude),
              lng: parseFloat(selectedHotel.value?.longitude),
          }
        : hotelMapDatas.value.length > 0
          ? hotelMapDatas.value?.[0].position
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
