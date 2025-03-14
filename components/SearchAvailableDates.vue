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
                </tr>
            </thead>
            <tbody>
                <tr
                    v-for="entry in paginatedData"
                    :key="entry.id"
                    class="cursor-pointer hover:bg-gray-50"
                >
                    <td>{{ entry.agency }}</td>
                    <td>
                        <div class="flex gap-2 items-center">
                            <Icon
                                icon="tabler:plane-departure"
                                class="h-6 w-6 text-primary"
                            />
                            <span>{{ entry.transport }}</span>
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
                    <td>{{ entry.meal }}</td>
                    <td>{{ entry.room }}</td>
                    <td>
                        <div class="flex flex-col text-right">
                            <span class="text-xs text-gray-400"
                                >{{ entry.personPrice }} €</span
                            >
                            <span class="font-medium">{{ entry.price }} €</span>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import {ref, computed} from 'vue';

const search = ref('');
const selectedMonth = ref('');
const page = ref(1);
const perPage = 5;
type DataType = (typeof data.value)[number];
const sortKey = ref<keyof DataType>('dateIn');

const sortOrder = ref(1);

const data = ref([
    {
        id: 1,
        agency: 'Čedok',
        dateIn: '18.04.2024',
        timeIn: '16:40',
        dateOut: '26.04.2024',
        timeOut: '18:00',
        days: '13 dní',
        nights: '12 nocí',
        meal: 'All inclusive',
        transport: 'Praha',
        room: 'Dvojlôžková izba',
        personPrice: 635.2,
        price: 1339.5,
    },
    {
        id: 2,
        agency: 'Blue Sky Travel',
        dateIn: '18.04.2024',
        timeIn: '14:20',
        dateOut: '26.04.2024',
        timeOut: '18:00',
        days: '8 dní',
        nights: '7 nocí',
        meal: 'Ultra all inclusive',
        transport: 'Bratislava',
        room: 'Izba s bočným výhľadom na more',
        personPrice: 2735.2,
        price: 5339.5,
    },
    {
        id: 3,
        agency: 'Hydrotour',
        dateIn: '18.04.2024',
        timeIn: '08:00',
        dateOut: '26.04.2024',
        timeOut: '18:00',
        days: '15 dní',
        nights: '14 nocí',
        meal: 'Raňajky',
        transport: 'Bratislava',
        room: '10 + 10 Izba štandard Pokoj s výhľadom na more',
        personPrice: 1635.2,
        price: 2339.5,
    },
]);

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

const paginatedData = computed(() => {
    const start = (page.value - 1) * perPage;
    return sortedData.value.slice(start, start + perPage);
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
