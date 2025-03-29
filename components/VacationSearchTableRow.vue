<template>
    <!-- Notice the extra :class binding -->
    <tr class="cursor-pointer" :class="{'bg-base-300': isSelected}">
        <td class="flex flex-row gap-2 items-center">
            <img :src="hotelImageUrl" class="w-[38px] h-[38px] rounded-[6px]" />
            <button @click="onClickHotelName">
                <label class="font-medium text-gray-500">{{ hotelName }}</label>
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
        <td class="text-green-500 font-medium">
            {{ Math.ceil((Number(ar) / 5) * 100) }}%
        </td>
        <td class="text-gray-500 font-bold">{{ price }} €</td>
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
const showModal = () => {
    (document.getElementById('my_modal_3') as any).showModal();
};
const {
    hotelImageUrl,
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
} = defineProps({
    hotelName: String,
    hotelImageUrl: String,
    star: String,
    destination: String,
    type: String,
    ar: String,
    price: String,
    distanceBeach: String,
    // Accept a boolean to indicate selection
    isSelected: Boolean,
    id: Number,
});
const onClickHotelName = (event: Event) => {
    showModal();
    event.stopPropagation();
};
const savedVacationIds = ref<string[]>([]);
const isHotelSaved = ref<boolean>(false);

const SAVED_VACATIONS_KEY = 'saved-vacations-vacation-search-key';

const vacationHotelId = id?.toString() ?? '';
const getSavedVacations = () => {
    const itemStr = sessionStorage.getItem(SAVED_VACATIONS_KEY);
    if (itemStr) {
        savedVacationIds.value = itemStr.split(',');
        isHotelSaved.value = itemStr.includes(vacationHotelId);
    }
};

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
