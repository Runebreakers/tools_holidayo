<template>
    <tr class="cursor-pointer">
        <td class="flex flex-row gap-2 items-center">
            <img :src="hotelImageUrl" class="w-[38px] h-[38px] rounded-[6px]" />
            <label class="font-medium text-gray-500">{{ hotelName }}</label>
        </td>
        <td class="text-gray-500">{{ star }}*</td>
        <td class="text-gray-500">{{ destination }}</td>
        <td>
            <div
                class="text-green-500 bg-green-100 px-[6px] py-[4px] rounded-[6px]"
            >
                {{ type }}
            </div>
        </td>
        <td class="text-gray-500">150m</td>
        <td class="text-green-500 font-medium">90%</td>
        <td class="text-gray-500 font-bold">999€</td>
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
import {defineProps} from 'vue';
const {hotelImageUrl, hotelName, star, destination, type} = defineProps({
    hotelName: String,
    hotelImageUrl: String,
    star: String,
    destination: String,
    type: String,
});
</script>
