<template>
    <div
        class="relative space-y-6 shadow-sm justify-items-center overflow-hidden rounded-2xl border bg-white p-4 transition-shadow hover:shadow-lg sm:p-6"
    >
        <div class="relative sm:pr-20 w-full">
            <button
                class="absolute bottom-0 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-neutral-50 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
                @click="toggleFullInfoDeparture"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    aria-hidden="true"
                    data-slot="icon"
                    class="h-5 w-5"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m19.5 8.25-7.5 7.5-7.5-7.5"
                    />
                </svg>
            </button>
            <div
                class="flex flex-col space-y-6 sm:flex-row sm:items-center sm:space-y-0"
            >
                <div class="flex-shrink-0 w-14">
                    <Icon
                        icon="tabler:plane-departure"
                        class="text-primary h-8 w-8"
                    />
                </div>
                <div class="block space-y-1 lg:hidden">
                    <div class="flex font-semibold">
                        <div>
                            <span>11:00</span>
                            <span
                                class="mt-0.5 flex items-center text-sm font-normal text-neutral-500"
                                >HND</span
                            >
                        </div>
                        <span class="flex w-12 justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke-width="1.5"
                                stroke="currentColor"
                                aria-hidden="true"
                                data-slot="icon"
                                class="h-5 w-5"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                                />
                            </svg>
                        </span>
                        <div>
                            <span>20:00</span>
                            <span
                                class="mt-0.5 flex items-center text-sm font-normal text-neutral-500"
                                >SIN</span
                            >
                        </div>
                    </div>
                    <div class="mt-0.5 text-sm font-normal text-neutral-500">
                        <span class="VG3hNb">Nonstop</span>
                        <span class="mx-2">·</span>
                        <span>7h 45m</span>
                        <span class="mx-2">·</span>
                        <span>HAN</span>
                    </div>
                </div>
                <div class="hidden min-w-[150px] flex-[4] lg:block">
                    <div class="text-lg font-medium">11:00 - 20:00</div>
                    <div class="mt-0.5 text-sm font-normal text-neutral-500">
                        Philippine Airlines
                    </div>
                </div>
                <div class="hidden flex-[4] whitespace-nowrap lg:block">
                    <div class="text-lg font-medium">HND - SIN</div>
                    <div class="mt-0.5 text-sm font-normal text-neutral-500">
                        7 hours 15 minutes
                    </div>
                </div>
                <div class="hidden flex-[4] whitespace-nowrap lg:block">
                    <div class="text-lg font-medium">1 stop</div>
                    <div class="mt-0.5 text-sm font-normal text-neutral-500">
                        2 hours 15 minutes BKK
                    </div>
                </div>
            </div>
        </div>

        <!-- Flight Full Info -->
        <div
            v-show="isOpenDeparture"
            class="full-info rounded-2xl border border-neutral-200 p-4 bg-gray-50 md:p-8 w-full"
        >
            <div class="flex flex-col md:flex-row">
                <!-- Airline Logo -->
                <div class="w-24 flex-shrink-0 md:w-20 md:pt-7 lg:w-24">
                    <img
                        src="https://www.gstatic.com/flights/airline_logos/70px/multi.png"
                        alt="Airline Logo"
                        class="w-10"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                    />
                </div>

                <!-- Route Info -->
                <div class="my-5 flex md:my-0">
                    <div class="flex flex-shrink-0 flex-col items-center py-2">
                        <span
                            class="block h-6 w-6 rounded-full border border-neutral-400"
                        />
                        <span
                            class="my-1 block flex-grow border-l border-dashed border-neutral-400"
                        />
                        <span
                            class="block h-6 w-6 rounded-full border border-neutral-400"
                        />
                    </div>
                    <div class="ml-4 space-y-10 text-sm">
                        <div class="flex flex-col space-y-1">
                            <span class="text-neutral-500"
                                >Monday, August 12 · 10:00</span
                            >
                            <span class="font-semibold"
                                >Tokyo International Airport (HND)</span
                            >
                        </div>
                        <div class="flex flex-col space-y-1">
                            <span class="text-neutral-500"
                                >Monday, August 16 · 10:00</span
                            >
                            <span class="font-semibold"
                                >Singapore International Airport (SIN)</span
                            >
                        </div>
                    </div>
                </div>

                <!-- Divider -->
                <div class="border-l border-neutral-200 md:mx-6 lg:mx-10" />

                <!-- Flight Info -->
                <ul class="space-y-1 text-sm text-neutral-500 md:space-y-2">
                    <li>Trip time: 7 hours 45 minutes</li>
                    <li>ANA · Business class · Boeing 787 · NH 847</li>
                </ul>
            </div>

            <!-- Transit Section -->
            <div class="my-7 space-y-5 md:my-10 md:pl-24">
                <div class="border-t border-neutral-200" />
                <div class="text-sm text-neutral-700 md:text-base">
                    Transit time: 15 hours 45 minutes - Bangkok (BKK)
                </div>
                <div class="border-t border-neutral-200" />
            </div>

            <!-- Second Flight Section -->
            <div class="flex flex-col md:flex-row">
                <!-- Airline Logo -->
                <div class="w-24 flex-shrink-0 md:w-20 md:pt-7 lg:w-24">
                    <img
                        src="https://www.gstatic.com/flights/airline_logos/70px/multi.png"
                        alt="Airline Logo"
                        class="w-10"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                    />
                </div>

                <!-- Route Info -->
                <div class="my-5 flex md:my-0">
                    <div class="flex flex-shrink-0 flex-col items-center py-2">
                        <span
                            class="block h-6 w-6 rounded-full border border-neutral-400"
                        />
                        <span
                            class="my-1 block flex-grow border-l border-dashed border-neutral-400"
                        />
                        <span
                            class="block h-6 w-6 rounded-full border border-neutral-400"
                        />
                    </div>
                    <div class="ml-4 space-y-10 text-sm">
                        <div class="flex flex-col space-y-1">
                            <span class="text-neutral-500"
                                >Monday, August 12 · 10:00</span
                            >
                            <span class="font-semibold"
                                >Tokyo International Airport (HND)</span
                            >
                        </div>
                        <div class="flex flex-col space-y-1">
                            <span class="text-neutral-500"
                                >Monday, August 16 · 10:00</span
                            >
                            <span class="font-semibold"
                                >Singapore International Airport (SIN)</span
                            >
                        </div>
                    </div>
                </div>

                <!-- Divider -->
                <div class="border-l border-neutral-200 md:mx-6 lg:mx-10" />

                <!-- Flight Info -->
                <ul class="space-y-1 text-sm text-neutral-500 md:space-y-2">
                    <li>Trip time: 7 hours 45 minutes</li>
                    <li>ANA · Business class · Boeing 787 · NH 847</li>
                </ul>
            </div>
        </div>

        <div class="border-b w-[90%]" />

        <div class="relative sm:pr-20 w-full" @click="toggleFullInfoArrival">
            <button
                class="absolute bottom-0 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-neutral-50 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    aria-hidden="true"
                    data-slot="icon"
                    class="h-5 w-5"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="m19.5 8.25-7.5 7.5-7.5-7.5"
                    />
                </svg>
            </button>
            <div
                class="flex flex-col space-y-6 sm:flex-row sm:items-center sm:space-y-0"
            >
                <div class="flex-shrink-0 w-14">
                    <Icon
                        icon="tabler:plane-departure"
                        class="text-primary h-8 w-8 scale-x-[-1]"
                    />
                </div>
                <div class="block space-y-1 lg:hidden">
                    <div class="flex font-semibold">
                        <div>
                            <span>11:00</span>
                            <span
                                class="mt-0.5 flex items-center text-sm font-normal text-neutral-500"
                                >HND</span
                            >
                        </div>
                        <span class="flex w-12 justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke-width="1.5"
                                stroke="currentColor"
                                aria-hidden="true"
                                data-slot="icon"
                                class="h-5 w-5"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                                />
                            </svg>
                        </span>
                        <div>
                            <span>20:00</span>
                            <span
                                class="mt-0.5 flex items-center text-sm font-normal text-neutral-500"
                                >SIN</span
                            >
                        </div>
                    </div>
                    <div class="mt-0.5 text-sm font-normal text-neutral-500">
                        <span class="VG3hNb">Nonstop</span>
                        <span class="mx-2">·</span>
                        <span>7h 45m</span>
                        <span class="mx-2">·</span>
                        <span>HAN</span>
                    </div>
                </div>
                <div class="hidden min-w-[150px] flex-[4] lg:block">
                    <div class="text-lg font-medium">11:00 - 20:00</div>
                    <div class="mt-0.5 text-sm font-normal text-neutral-500">
                        Philippine Airlines
                    </div>
                </div>
                <div class="hidden flex-[4] whitespace-nowrap lg:block">
                    <div class="text-lg font-medium">HND - SIN</div>
                    <div class="mt-0.5 text-sm font-normal text-neutral-500">
                        7 hours 15 minutes
                    </div>
                </div>
                <div class="hidden flex-[4] whitespace-nowrap lg:block">
                    <div class="text-lg font-medium">1 stop</div>
                    <div class="mt-0.5 text-sm font-normal text-neutral-500">
                        2 hours 15 minutes BKK
                    </div>
                </div>
            </div>
        </div>

        <!-- Flight Full Info -->
        <div
            v-show="isOpenArrival"
            class="full-info rounded-2xl border border-neutral-200 p-4 bg-gray-50 md:p-8 w-full"
        >
            <div class="flex flex-col md:flex-row">
                <!-- Airline Logo -->
                <div class="w-24 flex-shrink-0 md:w-20 md:pt-7 lg:w-24">
                    <img
                        src="https://www.gstatic.com/flights/airline_logos/70px/multi.png"
                        alt="Airline Logo"
                        class="w-10"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                    />
                </div>

                <!-- Route Info -->
                <div class="my-5 flex md:my-0">
                    <div class="flex flex-shrink-0 flex-col items-center py-2">
                        <span
                            class="block h-6 w-6 rounded-full border border-neutral-400"
                        />
                        <span
                            class="my-1 block flex-grow border-l border-dashed border-neutral-400"
                        />
                        <span
                            class="block h-6 w-6 rounded-full border border-neutral-400"
                        />
                    </div>
                    <div class="ml-4 space-y-10 text-sm">
                        <div class="flex flex-col space-y-1">
                            <span class="text-neutral-500"
                                >Monday, August 12 · 10:00</span
                            >
                            <span class="font-semibold"
                                >Tokyo International Airport (HND)</span
                            >
                        </div>
                        <div class="flex flex-col space-y-1">
                            <span class="text-neutral-500"
                                >Monday, August 16 · 10:00</span
                            >
                            <span class="font-semibold"
                                >Singapore International Airport (SIN)</span
                            >
                        </div>
                    </div>
                </div>

                <!-- Divider -->
                <div class="border-l border-neutral-200 md:mx-6 lg:mx-10" />

                <!-- Flight Info -->
                <ul class="space-y-1 text-sm text-neutral-500 md:space-y-2">
                    <li>Trip time: 7 hours 45 minutes</li>
                    <li>ANA · Business class · Boeing 787 · NH 847</li>
                </ul>
            </div>

            <!-- Transit Section -->
            <div class="my-7 space-y-5 md:my-10 md:pl-24">
                <div class="border-t border-neutral-200" />
                <div class="text-sm text-neutral-700 md:text-base">
                    Transit time: 15 hours 45 minutes - Bangkok (BKK)
                </div>
                <div class="border-t border-neutral-200" />
            </div>

            <!-- Second Flight Section -->
            <div class="flex flex-col md:flex-row">
                <!-- Airline Logo -->
                <div class="w-24 flex-shrink-0 md:w-20 md:pt-7 lg:w-24">
                    <img
                        src="https://www.gstatic.com/flights/airline_logos/70px/multi.png"
                        alt="Airline Logo"
                        class="w-10"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
                    />
                </div>

                <!-- Route Info -->
                <div class="my-5 flex md:my-0">
                    <div class="flex flex-shrink-0 flex-col items-center py-2">
                        <span
                            class="block h-6 w-6 rounded-full border border-neutral-400"
                        />
                        <span
                            class="my-1 block flex-grow border-l border-dashed border-neutral-400"
                        />
                        <span
                            class="block h-6 w-6 rounded-full border border-neutral-400"
                        />
                    </div>
                    <div class="ml-4 space-y-10 text-sm">
                        <div class="flex flex-col space-y-1">
                            <span class="text-neutral-500"
                                >Monday, August 12 · 10:00</span
                            >
                            <span class="font-semibold"
                                >Tokyo International Airport (HND)</span
                            >
                        </div>
                        <div class="flex flex-col space-y-1">
                            <span class="text-neutral-500"
                                >Monday, August 16 · 10:00</span
                            >
                            <span class="font-semibold"
                                >Singapore International Airport (SIN)</span
                            >
                        </div>
                    </div>
                </div>

                <!-- Divider -->
                <div class="border-l border-neutral-200 md:mx-6 lg:mx-10" />

                <!-- Flight Info -->
                <ul class="space-y-1 text-sm text-neutral-500 md:space-y-2">
                    <li>Trip time: 7 hours 45 minutes</li>
                    <li>ANA · Business class · Boeing 787 · NH 847</li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref} from 'vue';

const isOpenArrival = ref(false);
const isOpenDeparture = ref(false);

const toggleFullInfoDeparture = () => {
    isOpenDeparture.value = !isOpenDeparture.value;
};

const toggleFullInfoArrival = () => {
    isOpenArrival.value = !isOpenArrival.value;
};
</script>
