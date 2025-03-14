<template>
    <div class="space-y-6">
        <div
            class="bg-base-100 sm:flex-row items-start rounded-bl-[6px] rounded-br-[6px] rounded-tr-[6px] p-[24px] grid grid-cols-3 gap-4"
        >
            <div class="col-span-1 flex-col gap-4 flex h-full">
                <input
                    type="text"
                    class="input input-bordered"
                    placeholder="Hľadať destináciu"
                >
                <!-- Filter by destination components-->
                <div
                    class="flex flex-col border py-[8px] gap-2 max-h-[500px] overflow-y-scroll"
                >
                    <VacationSearchDestinationFilterItem
                        :is-active="true"
                        country="Albánsko"
                        :cities="[
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                        ]"
                    />
                    <div class="w-full bg-gray-200 h-[1px]"/>
                    <VacationSearchDestinationFilterItem
                        country="Albánsko"
                        :cities="[
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                            'Albánsko',
                        ]"
                    />
                </div>
            </div>
            <div class="col-span-2 flex-col gap-4 flex">
                <div class="w-full flex justify-between items-center">
                    <input
                        type="text"
                        class="input input-bordered max-w-[200px]"
                        placeholder="Hľadať hotel"
                    >
                    <div class="flex gap-8 items-center">
                        <div class="form-control">
                            <label class="label cursor-pointer gap-2">
                                <input type="radio" name="radio-10" class="radio checked:bg-primary" checked>
                                <span class="label-text">List</span>
                            </label>
                            </div>
                            <div class="form-control">
                            <label class="label cursor-pointer gap-2">
                                <input type="radio" name="radio-10" class="radio checked:bg-primary"  >
                                <span class="label-text">Mapa</span>
                            </label>
                        </div>
                    </div>
                </div>
                <table class="table border-[1px] border-gray-300">
                    <!-- Table head -->
                    <thead>
                        <tr class="bg-gray-100">
                            <th>Názov</th>
                            <th>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                >
                                    <path
                                        fill-rule="evenodd"
                                        clip-rule="evenodd"
                                        d="M9.99986 14.7913L4.85653 17.4955L5.83903 11.768L1.67236 7.71214L7.42236 6.8788L9.99403 1.66797L12.5657 6.8788L18.3157 7.71214L14.149 11.768L15.1315 17.4955L9.99986 14.7913Z"
                                        fill="#4B465C"
                                        style="
                                            fill: #4b465c;
                                            fill: color(
                                                display-p3 0.2941 0.2745
                                                    0.3608
                                            );
                                            fill-opacity: 1;
                                        "
                                    />
                                    <path
                                        fill-rule="evenodd"
                                        clip-rule="evenodd"
                                        d="M9.99986 14.7913L4.85653 17.4955L5.83903 11.768L1.67236 7.71214L7.42236 6.8788L9.99403 1.66797L12.5657 6.8788L18.3157 7.71214L14.149 11.768L15.1315 17.4955L9.99986 14.7913Z"
                                        fill="white"
                                        fill-opacity="0.2"
                                        style="
                                            fill: white;
                                            fill-opacity: 0.2;
                                        "
                                    />
                                    <path
                                        fill-rule="evenodd"
                                        clip-rule="evenodd"
                                        d="M9.99986 14.7913L4.85653 17.4955L5.83903 11.768L1.67236 7.71214L7.42236 6.8788L9.99403 1.66797L12.5657 6.8788L18.3157 7.71214L14.149 11.768L15.1315 17.4955L9.99986 14.7913Z"
                                        stroke="#4B465C"
                                        style="
                                            stroke: #4b465c;
                                            stroke: color(
                                                display-p3 0.2941 0.2745
                                                    0.3608
                                            );
                                            stroke-opacity: 1;
                                        "
                                        stroke-width="1.5"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
                                    <path
                                        fill-rule="evenodd"
                                        clip-rule="evenodd"
                                        d="M9.99986 14.7913L4.85653 17.4955L5.83903 11.768L1.67236 7.71214L7.42236 6.8788L9.99403 1.66797L12.5657 6.8788L18.3157 7.71214L14.149 11.768L15.1315 17.4955L9.99986 14.7913Z"
                                        stroke="white"
                                        stroke-opacity="0.2"
                                        style="
                                            stroke: white;
                                            stroke-opacity: 0.2;
                                        "
                                        stroke-width="1.5"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                    />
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
                        <!-- row 1 -->
                        <VacationSearchTableRow
                            :hotel-image-url="imgUrl"
                            hotel-name="Zaton Holiday Resort"
                            star="3"
                            type="Hotel"
                            destination="Pag"
                        />
                        <VacationSearchTableRow
                            :hotel-image-url="imgUrl"
                            hotel-name="Zaton Holiday Resort"
                            star="3"
                            type="Hotel"
                            destination="Pag"
                        />
                        <VacationSearchTableRow
                            :hotel-image-url="imgUrl"
                            hotel-name="Zaton Holiday Resort"
                            star="3"
                            type="Hotel"
                            destination="Pag"
                        />
                        <VacationSearchTableRow
                            :hotel-image-url="imgUrl"
                            hotel-name="Zaton Holiday Resort"
                            star="3"
                            type="Hotel"
                            destination="Pag"
                        />
                        <VacationSearchTableRow
                            :hotel-image-url="imgUrl"
                            hotel-name="Zaton Holiday Resort"
                            star="3"
                            type="Hotel"
                            destination="Pag"
                        />
                        <VacationSearchTableRow
                            :hotel-image-url="imgUrl"
                            hotel-name="Zaton Holiday Resort"
                            star="3"
                            type="Hotel"
                            destination="Pag"
                        />
                    </tbody>
                </table>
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
                            Showing 1 to 7 of 100 entries
                        </div>
                    </div>
                    <!-- Pagination Controls -->
                    <div class="flex justify-center">
                        <div class="join">
                            <button
                                class="join-item btn"
                            >
                                «
                            </button>
                            <button class="join-item btn">
                                Page 1 of 10
                            </button>
                            <button
                                class="join-item btn"
                            >
                                »
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="bg-base-100 flex flex-col sm:flex-row items-start rounded-[6px] p-[24px] gap-[26px]">
            <SearchAvailableDates />
        </div>
    </div>
</template>

<script setup lang="ts">
    const imgUrl =
    'https://img.12go.asia/0/fit/1024/0/ce/1/plain/s3://12go-web-static/static/images/upload-media/4319.jpeg';

    /* Refs */
    const dateOptions = ref<string[]>([]);

</script>