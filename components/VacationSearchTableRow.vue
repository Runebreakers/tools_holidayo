<template>
    <!-- Notice the extra :class binding -->
    <tr class="cursor-pointer" :class="{'bg-base-300': isSelected}">
        <ImageCarouselModal
            :id="`vacation-search-table-row_${id}`"
            :images="hotelImageUrls ?? []"
        />
        <td class="flex flex-row gap-2 items-center">
            <button @click.stop="onClickImage">
                <img
                    :src="hotelImageUrls?.[0] ?? imgUrl"
                    class="w-[38px] h-[38px] rounded-[6px] hover:scale-105 transition-all"
                />
            </button>
            <button @click.stop="onClickHotelName">
                <label
                    class="font-medium text-gray-500 hover:text-[102%] hover:font-bold transition-all hover:text-primary hover:cursor-pointer"
                    >{{ hotelName }}</label
                >
            </button>
        </td>
        <td class="text-gray-500">{{ star }}*</td>
        <td class="text-gray-500">{{ destination }}</td>
        <td>
            <div
                class="text-green-500 bg-green-100 px-[6px] py-[4px] text-center rounded-[6px]"
            >
                {{ type }}
            </div>
        </td>
        <td class="text-gray-500">{{ distanceBeach }}</td>
        <td class="text-gray-500">{{ distanceAirport }}</td>
        <td class="text-gray-500">{{ distanceCity }}</td>
        <td>
            <span
                class="badge font-bold text-xs"
                :class="{
                    'bg-red-500 text-white': Number(ar) < 3,
                    'bg-yellow-500 text-white':
                        Number(ar) >= 3 && Number(ar) < 4,
                    'bg-green-500 text-white': Number(ar) >= 4,
                }"
                >{{ ar }} / 5</span
            >
        </td>
        <td class="text-gray-500 font-bold">
            {{ formatCurrency(Number(price ?? ''), '.') }}
        </td>
        <td>
            <button @click="onSave">
                <div>
                    <Icon
                        icon="tabler:heart-filled"
                        :class="[
                            'text-gray-400 h-5 w-5',
                            isHotelSaved ? 'text-red-600' : '',
                        ]"
                    />
                </div>
            </button>
        </td>
    </tr>
</template>

<script lang="ts" setup>
const {
    hotelImageUrls,
    hotelName,
    star,
    destination,
    type,
    ar,
    price,
    distanceBeach,
    // New prop for highlighting
    isSelected,
    id,
    distanceCity,
    distanceAirport,
} = defineProps({
    hotelName: String,
    hotelImageUrls: Array as PropType<string[]>,
    star: String,
    destination: String,
    type: String,
    ar: String,
    price: String,
    distanceBeach: String,
    // Accept a boolean to indicate selection
    isSelected: Boolean,
    id: Number,
    distanceAirport: String,
    distanceCity: String,
});

const emit = defineEmits(['select-for-modal']);

const showModal = () => {
    emit('select-for-modal', id);
};

const imgUrl =
    'https://img.12go.asia/0/fit/1024/0/ce/1/plain/s3://12go-web-static/static/images/upload-media/4319.jpeg';

const onClickHotelName = (event: Event) => {
    showModal();
    event.stopPropagation();
};
const onClickImage = (event: Event) => {
    (
        document.getElementById('vacation-search-table-row' + `_${id}`) as any
    ).showModal();
    event.stopPropagation();
};
const savedVacationIds = ref<string[]>([]);

const SAVED_VACATIONS_KEY = 'saved-vacations-vacation-search-key';

const vacationHotelId = id?.toString() ?? '';
const getSavedVacations = () => {
    const itemStr = sessionStorage.getItem(SAVED_VACATIONS_KEY);
    if (itemStr) {
        savedVacationIds.value = itemStr.split(',');
    }
};

const isHotelSaved = computed(() => {
    return savedVacationIds.value.includes(vacationHotelId);
});

const addItemToSavedVacation = (item: string) => {
    if (!savedVacationIds.value.includes(item)) {
        savedVacationIds.value.push(item);
        sessionStorage.setItem(
            SAVED_VACATIONS_KEY,
            savedVacationIds.value.join(','),
        );
        getSavedVacations();
    }
};

const removeItemFromSavedVacation = (item: string) => {
    savedVacationIds.value = savedVacationIds.value.filter(v => v !== item);
    sessionStorage.setItem(
        SAVED_VACATIONS_KEY,
        savedVacationIds.value.join(','),
    );
    getSavedVacations();
};

const onSave = (event: Event) => {
    if (isHotelSaved.value) {
        removeItemFromSavedVacation(vacationHotelId);
    } else {
        addItemToSavedVacation(vacationHotelId);
    }
    event.stopPropagation();
};

onMounted(() => {
    getSavedVacations();
});
</script>
