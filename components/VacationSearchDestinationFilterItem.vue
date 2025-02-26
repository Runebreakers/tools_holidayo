<template>
    <div class="flex flex-col gap-2">
        <div
            :class="[
                'flex flex-row gap-2 justify-between px-[14px]',
                isActive ? 'cursor-pointer' : '',
            ]"
            v-on:click="onExpand"
        >
            <div class="flex flex-row gap-2 items-center">
                <svg
                    v-if="isActive && isExpand"
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                >
                    <rect
                        width="10"
                        height="10"
                        transform="translate(10 0.368164) rotate(90)"
                        fill="white"
                        style="fill: white; fill-opacity: 1"
                    />
                    <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M8.3335 3.28516L1.66683 3.28516L5.00016 8.70182L8.3335 3.28516Z"
                        fill="#7367F0"
                        stroke="#7367F0"
                        style="
                            fill: #7367f0;
                            fill: color(display-p3 0.451 0.4039 0.9412);
                            fill-opacity: 1;
                            stroke: #7367f0;
                            stroke: color(display-p3 0.451 0.4039 0.9412);
                            stroke-opacity: 1;
                        "
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
                <svg
                    v-if="isActive && !isExpand"
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                >
                    <rect
                        width="10"
                        height="10"
                        fill="white"
                        style="fill: white; fill-opacity: 1"
                    />
                    <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M2.9165 1.66699V8.33366L8.33317 5.00033L2.9165 1.66699Z"
                        fill="#7367F0"
                        stroke="#7367F0"
                        style="
                            fill: #7367f0;
                            fill: color(display-p3 0.451 0.4039 0.9412);
                            fill-opacity: 1;
                            stroke: #7367f0;
                            stroke: color(display-p3 0.451 0.4039 0.9412);
                            stroke-opacity: 1;
                        "
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>
                <svg
                    v-if="!isActive"
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                >
                    <circle
                        cx="5"
                        cy="5.68359"
                        r="3"
                        fill="#A8AAAE"
                        style="
                            fill: #a8aaae;
                            fill: color(display-p3 0.6588 0.6667 0.6824);
                            fill-opacity: 1;
                        "
                    />
                </svg>
                <span class="text-gray-500">{{ country }}</span>
            </div>
            <span class="text-gray-500">{{ (cities ?? []).length }}</span>
        </div>
        <div v-if="isExpand" class="w-full bg-gray-200 h-[1px]"></div>
        <div class="flex flex-col gap-2">
            <div
                v-if="isExpand"
                v-for="(city, index) in cities"
                :key="city"
                class="flex flex-col gap-2"
            >
                <label
                    class="pl-8 flex flex-row items-center gap-2 text-gray-500"
                    ><svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="11"
                        viewBox="0 0 10 11"
                        fill="none"
                    >
                        <circle
                            cx="5"
                            cy="5.10547"
                            r="3"
                            fill="#A8AAAE"
                            style="
                                fill: #a8aaae;
                                fill: color(display-p3 0.6588 0.6667 0.6824);
                                fill-opacity: 1;
                            "
                        />
                    </svg>
                    {{ city }}</label
                >
                <div class="w-full bg-gray-200 h-[1px]"></div>
            </div>
        </div>
    </div>
</template>
<script lang="ts" setup>
import {defineProps, ref} from 'vue';
const {isActive} = defineProps({
    country: String,
    cities: Array,
    isActive: Boolean,
});
const isExpand = ref<boolean>(false);
const onExpand = () => {
    if (isActive) {
        isExpand.value = !isExpand.value;
    }
};
</script>
