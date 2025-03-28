<template>
    <!-- Notice the extra :class binding -->
    <tr class="cursor-pointer" :class="{'bg-base-300': isSelected}">
        <td class="flex flex-row gap-2 items-center">
            <img :src="hotelImageUrl" class="w-[38px] h-[38px] rounded-[6px]" />
            <button @click="showModal">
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
            <Icon
                icon="tabler:eye"
                class="text-gray-400 h-5 w-5"
                onclick="my_modal_3.showModal()"
            />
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
});
</script>
