<template>
    <div class="overflow-x-auto p-4 w-full">
        <div class="flex gap-2 mb-4">
            <input
                v-model="search"
                type="text"
                placeholder="Hľadať termín"
                class="input input-bordered w-full max-w-xs"
            />
            <select
                v-model="selectedMonth"
                class="select select-bordered w-full"
            >
                <option value="">Vybrať mesiac</option>
                <option v-for="month in months" :key="month" :value="month">
                    {{ month }}
                </option>
            </select>
            <select
                v-model="selectedMonth"
                class="select select-bordered w-full"
            >
                <option value="">Vybrať CK</option>
                <option />
            </select>
            <select
                v-model="selectedMonth"
                class="select select-bordered w-full"
            >
                <option value="">Vybrať dĺžku</option>
                <option />
            </select>
            <select
                v-model="selectedMonth"
                class="select select-bordered w-full"
            >
                <option value="">Vybrať stravu</option>
                <option />
            </select>
            <select
                v-model="selectedMonth"
                class="select select-bordered w-full"
            >
                <option value="">Vybrať dopravu</option>
                <option />
            </select>
        </div>
        <table class="table w-full border">
            <thead>
                <tr class="bg-gray-100">
                    <th @click="sortBy('id')">
                        <div
                            class="flex gap-4 justify-between items-center cursor-pointer"
                        >
                            <span>ID / CK</span>
                            <Icon icon="uil:sort" class="h-6 w-6" />
                        </div>
                    </th>
                    <th @click="sortBy('transport')">
                        <div
                            class="flex gap-4 justify-between items-center cursor-pointer"
                        >
                            <span>DOPRAVA</span>
                            <Icon icon="uil:sort" class="h-6 w-6" />
                        </div>
                    </th>
                    <th @click="sortBy('dateIn')">
                        <div
                            class="flex gap-4 justify-between items-center cursor-pointer"
                        >
                            <span
                                >DÁTUM DO<br />
                                ČAS ODLETU</span
                            >
                            <Icon icon="uil:sort" class="h-6 w-6" />
                        </div>
                    </th>
                    <th>
                        <div
                            class="flex gap-4 justify-between items-center cursor-pointer"
                        >
                            <span
                                >DÁTUM DO<br />
                                ČAS PRÍLETU</span
                            >
                        </div>
                    </th>
                    <th @click="sortBy('days')">
                        <div
                            class="flex gap-4 justify-between items-center cursor-pointer"
                        >
                            <span>DĹŽKA</span>
                            <Icon icon="uil:sort" class="h-6 w-6" />
                        </div>
                    </th>
                    <th>
                        <Icon
                            icon="material-symbols:restaurant-rounded"
                            class="h-6 w-6"
                        />
                    </th>
                    <th>IZBA</th>
                    <th @click="sortBy('price')">
                        <div
                            class="flex gap-4 justify-between items-center cursor-pointer"
                        >
                            <span>CENA</span>
                            <Icon icon="uil:sort" class="h-6 w-6" />
                        </div>
                    </th>
                    <th>DOSTUPNOSŤ</th>
                    <th>
                        <Icon icon="tabler:link" class="h-6 w-6" />
                    </th>
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="entry in sortedData"
                    :key="entry.id"
                    class="cursor-pointer hover:bg-gray-50"
                    @click="
                        $emit('hotel-slug-selected', {
                            hotelSlug,
                            datePoolId: entry.id,
                            adults: selectedAdults,
                            children: childrenCount,
                            childrenAges: selectedChildrenAges,
                        })
                    "
                >
                    <td class="capitalize">{{ entry.agency }}</td>
                    <td>
                        <div class="flex gap-2 items-center">
                            <Icon
                                v-if="entry.transportType === 'plane'"
                                icon="tabler:plane-departure"
                                class="h-6 w-6 text-primary"
                            />
                            <Icon
                                v-if="entry.transportType === 'bus'"
                                icon="tabler:bus"
                                class="h-6 w-6 text-primary"
                            />
                            <Icon
                                v-if="entry.transportType === 'train'"
                                icon="tabler:train"
                                class="h-6 w-6 text-primary"
                            />
                            <Icon
                                v-if="entry.transportType === 'other'"
                                icon="tabler:car"
                                class="h-6 w-6 text-primary"
                            />
                            <span class="capitalize">{{
                                entry.transport
                            }}</span>
                        </div>
                    </td>
                    <td>
                        <div class="flex flex-col">
                            <span>{{ entry.dateIn }}</span>
                            <span class="text-xs">{{ entry.timeIn }}</span>
                        </div>
                    </td>
                    <td>
                        <div class="flex flex-col">
                            <span>{{ entry.dateOut }}</span>
                            <span class="text-xs">{{ entry.timeOut }}</span>
                        </div>
                    </td>
                    <td>
                        <div
                            class="flex flex-col rounded-lg bg-purple-100 text-primary py-1 px-3 w-fit text-xs"
                        >
                            <span>{{ entry.days }}</span>
                            <span>{{ entry.nights }}</span>
                        </div>
                    </td>
                    <td>
                        <div class="tooltip" :data-tip="entry.meal">
                            <div class="max-w-[200px] truncate">
                                {{ entry.meal }}
                            </div>
                        </div>
                    </td>
                    <td>
                        <div class="tooltip" :data-tip="entry.roomLong">
                            <div class="max-w-[200px] truncate">
                                {{ entry.roomLong || entry.room }}
                            </div>
                        </div>
                    </td>
                    <td>
                        <div class="flex flex-col text-right">
                            <span class="text-xs text-gray-400"
                                >{{ entry.personPrice?.toFixed(2) }} €</span
                            >
                            <span class="font-medium"
                                >{{
                                    (
                                        entry.price *
                                        Number(selectedAdults || 2)
                                    ).toFixed(2)
                                }}
                                €</span
                            >
                        </div>
                    </td>
                    <td>
                        <button
                            class="btn btn-sm btn-primary min-w-[113px]"
                            :class="{
                                'btn-primary': !wasAvailabilityChecked.includes(
                                    entry.id,
                                ),
                                'btn-success': wasAvailabilityChecked.includes(
                                    entry.id,
                                ),
                            }"
                            :disabled="loadingAvailability?.length > 0"
                            @click.stop="emitCheckAvailability(entry.id)"
                        >
                            <span
                                v-if="loadingAvailability === entry.id"
                                class="loading loading-spinner"
                            />

                            {{
                                wasAvailabilityChecked.includes(entry.id) &&
                                loadingAvailability !== entry.id
                                    ? 'Overené'
                                    : 'Overiť'
                            }}
                        </button>
                    </td>
                    <td>
                        <NuxtLink :to="entry.link" external target="_blank">
                            <Icon
                                icon="tabler:link"
                                class="h-5 w-5 text-primary"
                            />
                        </NuxtLink>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import {ref, computed} from 'vue';
import type {Vacation} from '~/types/client/vacations';

const props = defineProps<{
    datePools: Vacation['date_pools'];
    selectedAdults: string;
    selectedChildrenAges: string[];
    hotelSlug: string;
    loadingAvailability: string;
    wasAvailabilityChecked: string[];
}>();

const childrenCount = computed(
    () =>
        props.selectedChildrenAges.filter(
            age => Number(age) >= 2 && Number(age) < 18,
        ).length,
);

const emits = defineEmits(['hotel-slug-selected', 'check-availability']);

const search = ref('');
const selectedMonth = ref('');
type DataType = (typeof data.value)[number];
const sortKey = ref<keyof DataType>('price');

const sortOrder = ref(1);
const emitCheckAvailability = (datePoolId: string) => {
    emits('check-availability', {
        hotelSlug: props.hotelSlug,
        datePoolId,
        adults: props.selectedAdults,
        children: childrenCount.value,
        childrenAges: props.selectedChildrenAges,
    });
};

const data = computed(() =>
    props.datePools.map(datePool => ({
        id: datePool.date_pool_id,
        agency: datePool.travel_office,
        dateIn: datePool.start_date,
        timeIn: '--:--',
        dateOut: datePool.end_date,
        timeOut: '--:--',
        days: Number(datePool.nights) + 1 + ' dní',
        nights: datePool.nights + ' nocí',
        meal: datePool.distinct_catering.join(', '),
        transport: datePool.transportation?.split('-')?.[1] || '',
        transportType: datePool.transportation?.split('-')?.[0],
        room: datePool.possible_adults_children_pairs
            ?.filter(
                val =>
                    val ===
                    `${props.selectedAdults || 2}+${childrenCount.value || 0}`,
            )
            .join(', '),
        roomLong: datePool.distinct_room_type
            ?.filter(val =>
                val.startsWith(
                    `${props.selectedAdults || 2}+${childrenCount.value || 0}`,
                ),
            )
            .join(' | ')
            ?.replaceAll(
                `${props.selectedAdults || 2}+${childrenCount.value || 0} `,
                '',
            ),
        personPrice: datePool.price_from,
        price: datePool.price_from,
        link:
            `https://holidayo.com/dovolenka/${props.hotelSlug}?min_nights=${datePool.nights - 1}&max_nights=${datePool.nights}&adults=${props.selectedAdults}&end_date=${datePool.end_date}&start_date=${datePool.start_date}` +
            (props.selectedChildrenAges.length > 0
                ? `&children_ages=${props.selectedChildrenAges.join(',')}&children=${childrenCount.value}`
                : '') +
            (datePool.transportation
                ? `&transportation=${datePool.transportation}`
                : ''),
    })),
);

const months = ref([
    'Január',
    'Február',
    'Marec',
    'Apríl',
    'Máj',
    'Jún',
    'Júl',
    'August',
    'September',
    'Október',
    'November',
    'December',
]);

const filteredData = computed(() => {
    return data.value.filter(entry =>
        entry.agency.toLowerCase().includes(search.value.toLowerCase()),
    );
});

const sortedData = computed(() => {
    return [...filteredData.value].sort((a, b) => {
        const key = sortKey.value;
        return (a[key] > b[key] ? 1 : -1) * sortOrder.value;
    });
});

const sortBy = (key: keyof DataType) => {
    if (sortKey.value === key) {
        sortOrder.value *= -1;
    } else {
        sortKey.value = key;
        sortOrder.value = 1;
    }
};
</script>
