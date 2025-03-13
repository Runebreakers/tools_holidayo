<template>
    <div class="overflow-x-auto p-4 w-full">
      <div class="flex gap-2 mb-4">
        <input
          v-model="search"
          type="text"
          placeholder="Hľadať termín"
          class="input input-bordered w-full max-w-xs"
        />
        <select v-model="selectedMonth" class="select select-bordered w-full">
            <option value="">Vybrať mesiac</option>
            <option v-for="month in months" :key="month" :value="month">{{ month }}</option>
        </select>
        <select v-model="selectedMonth" class="select select-bordered w-full">
            <option value="">Vybrať CK</option>
            <option></option>
        </select>
        <select v-model="selectedMonth" class="select select-bordered w-full">
            <option value="">Vybrať dĺžku</option>
            <option></option>
        </select>
        <select v-model="selectedMonth" class="select select-bordered w-full">
            <option value="">Vybrať stravu</option>
            <option></option>
        </select>
        <select v-model="selectedMonth" class="select select-bordered w-full">
            <option value="">Vybrať dopravu</option>
            <option></option>
        </select>
      </div>
      <table class="table w-full">
        <thead>
          <tr class="bg-gray-100">
            <th @click="sortBy('id')">
                <div class="flex gap-4 justify-between items-center cursor-pointer">
                    <span>ID / CK</span> 
                    <Icon
                        icon="uil:sort"
                        class="h-6 w-6"
                    />
                </div>
            </th>
            <th @click="sortBy('date')">
                <div class="flex gap-4 justify-between items-center cursor-pointer">
                    <span>DÁTUM</span> 
                    <Icon
                        icon="uil:sort"
                        class="h-6 w-6"
                    />
                </div>
            </th>
            <th @click="sortBy('days')">
                <div class="flex gap-4 justify-between items-center cursor-pointer">
                    <span>DĹŽKA</span> 
                    <Icon
                        icon="uil:sort"
                        class="h-6 w-6"
                    />
                </div>
            </th>
            <th @click="sortBy('transport')">
                <div class="flex gap-4 justify-between items-center cursor-pointer">
                    <span>DOPRAVA</span> 
                    <Icon
                        icon="uil:sort"
                        class="h-6 w-6"
                    />
                </div>
            </th>
            <th>IZBA</th>
            <th @click="sortBy('price')">
                <div class="flex gap-4 justify-between items-center cursor-pointer">
                    <span>CENA</span> 
                    <Icon
                        icon="uil:sort"
                        class="h-6 w-6"
                    />
                </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="entry in paginatedData" :key="entry.id">
            <td>
                <div class="flex flex-col">
                    <span class="text-gray-400 text-xs"> AD2547522684555</span>
                    <span class="font-medium">{{ entry.agency }}</span>
                </div>
            </td>
            <td>{{ entry.date }}</td>
            <td>
                <div class="flex flex-col rounded-lg bg-purple-100 text-primary py-1 px-3 w-fit text-xs">
                    <span>{{ entry.days }}</span>
                    <span>{{ entry.nights }}</span>
                </div>
            </td>
            <td>{{ entry.transport }}</td>
            <td>{{ entry.room }}</td>
            <td>{{ entry.price }} €</td>
          </tr>
        </tbody>
      </table>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed } from 'vue';
  
  const search = ref('');
  const selectedMonth = ref('');
  const page = ref(1);
  const perPage = 5;
  type DataType = (typeof data.value)[number];
    const sortKey = ref<keyof DataType>('date');

  const sortOrder = ref(1);
  
  const data = ref([
    { id: 1, agency: 'Čedok', date: '18.04.2024', days: '13 dní', nights: '12 nocí', transport: 'Praha', room: 'Dvojlôžková izba', price: 1339.50 },
    { id: 2, agency: 'Blue Sky Travel', date: '18.04.2024', days: '8 dní', nights: '7 nocí', transport: 'Bratislava', room: 'Izba s výhľadom', price: 5339.50 },
    { id: 3, agency: 'Hydrotour', date: '18.04.2024', days: '15 dní', nights: '14 nocí', transport: 'Bratislava', room: 'Dvojlôžková izba', price: 2339.50 },
  ]);

  const months = ref([
  "Január", "Február", "Marec", "Apríl", "Máj", "Jún",
  "Júl", "August", "September", "Október", "November", "December"
]);

  
  const filteredData = computed(() => {
    return data.value.filter(entry =>
      entry.agency.toLowerCase().includes(search.value.toLowerCase())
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
  
  const maxPage = computed(() => Math.ceil(filteredData.value.length / perPage));
  
  const sortBy = (key: keyof DataType) => {
  if (sortKey.value === key) {
    sortOrder.value *= -1;
  } else {
    sortKey.value = key;
    sortOrder.value = 1;
  }
};

  </script>
  