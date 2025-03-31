<template>
    <dialog id="hotel_modal" class="modal">
        <div class="modal-box w-11/12 max-w-5xl space-y-2">
            <form method="dialog">
                <button
                    class="btn btn-sm btn-circle btn-ghost absolute right-1 top-1 text-gray-500 text-lg hover:text-gray-800"
                >
                    ✕
                </button>
            </form>

            <!-- Carousel: pass in the hotel's photos -->
            <Carousel :images="hotelData.photos" />

            <div class="flex items-center justify-between">
                <div class="flex gap-5 items-center">
                    <!-- Hotel Name -->
                    <h2 class="py-4 font-medium text-3xl">
                        {{ hotelData.name }}
                    </h2>

                    <!-- Stars, converting string -> number -->
                    <IconHotelStars
                        :total-stars="Number(hotelData.hotelStars)"
                    />
                </div>
                <div class="flex flex-row gap-3 items-center">
                    <!-- For demonstration, just placeholders for Touroperator selection -->
                    <select class="select select-bordered select-md">
                        <option
                            v-for="option in travelOffices"
                            :key="option"
                            :value="option"
                            class="capitalize"
                        >
                            {{ option }}
                        </option>
                    </select>
                </div>
            </div>

            <div class="space-y-6">
                <!-- Pass optional 'facilities' array, if your hotel data has one -->
                <HotelFacilitiesCard :facilities="hotelData.facilities" />

                <!-- Pass in 'description' if you have it, otherwise it can be blank -->
                <HotelDescriptionCard :description="hotelData.description" />

                <!-- Pass location details: country, city, nearby distances -->
                <HotelLocationCard
                    :title="hotelData.name"
                    :country="hotelData.country"
                    :city="hotelData.city"
                    :latitude="hotelData.latitude"
                    :longitude="hotelData.longitude"
                    :nearby="hotelData.nearby"
                />
            </div>
        </div>
    </dialog>
</template>

<script setup lang="ts">
import Carousel from './Carousel.vue';
import IconHotelStars from './IconHotelStars.vue';
import HotelFacilitiesCard from './HotelFacilitiesCard.vue';
import HotelDescriptionCard from './HotelDescriptionCard.vue';
import HotelLocationCard from './HotelLocationCard.vue';
import type {Vacation} from '~/types/client/vacations';

defineProps<{
    hotelData: Vacation['hotel'];
    travelOffices: string[];
}>();
</script>
