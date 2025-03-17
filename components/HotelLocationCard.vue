<template>
    <div class="card border shadow-sm">
        <div class="card-body space-y-2">
            <div class="flex items-center gap-8 justify-between">
                <div class="space-y-3">
                    <h3 class="font-medium text-lg">Poloha</h3>
                    <div class="flex gap-2 items-center">
                        <Icon
                            icon="tabler:map-pin"
                            class="text-gray-400 h-6 w-6"
                        />
                        <span class="text-base">{{ country }}, {{ city }}</span>
                    </div>
                </div>
                <div class="flex gap-4 items-center">
                    <!-- Example loop: each item in 'nearby' might be { name: 'Pláž', distance: '100m' } -->
                    <div
                        v-for="(place, idx) in nearby"
                        :key="idx"
                        class="flex gap-3 items-center rounded-xl border p-4 px-6"
                    >
                        <!-- Conditionally pick an icon based on place.name -->
                        <Icon
                            v-if="place.name.toLowerCase() === 'pláž'"
                            icon="streamline:beach"
                            class="text-gray-700 h-8 w-8"
                        />
                        <Icon
                            v-else-if="
                                place.name.toLowerCase() === 'centrum mesta'
                            "
                            icon="solar:city-outline"
                            class="text-gray-700 h-8 w-8"
                        />
                        <Icon
                            v-else-if="place.name.toLowerCase() === 'letisko'"
                            icon="hugeicons:airport"
                            class="text-gray-700 h-8 w-8"
                        />
                        <Icon
                            v-else
                            icon="tabler:map-pin"
                            class="text-gray-700 h-8 w-8"
                        />

                        <span class="text-lg">{{ place.distance }}</span>
                    </div>
                </div>
            </div>
            <div class="border-b h-4 w-32" />
            <div class="h-[500px]">
                <iframe
                    width="100%"
                    height="100%"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    :src="`https://www.google.com/maps/embed/v1/place?key=AIzaSyBYkq-2ldIaW0TCNLr2N3S_ROYAIljoBys&q=${hotelTitleWithCountryCity}`"
                />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
interface NearbyPlace {
    name: string;
    distance: string;
}

const props = defineProps<{
    title: string;
    country: string;
    city: string;
    latitude?: string;
    longitude?: string;
    nearby: NearbyPlace[];
}>();

const hotelTitleWithCountryCity = computed(() => {
    return `${props.title},+${props.country},+${props.city}`;
});
</script>
