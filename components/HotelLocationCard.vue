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
                        <span class="text-base"
                            >Bulharsko, Burgas</span
                        >
                    </div>
                </div>
                <div class="flex gap-4 items-center">
                    <div
                        class="flex gap-3 items-center rounded-xl border p-4 px-6"
                    >
                        <Icon
                            icon="streamline:beach"
                            class="text-gray-700 h-8 w-8"
                        />
                        <span class="text-lg">100 m</span>
                    </div>
                    <div
                        class="flex gap-3 items-center rounded-xl border p-4 px-6"
                    >
                        <Icon
                            icon="solar:city-outline"
                            class="text-gray-700 h-8 w-8"
                        />
                        <span class="text-lg">950 m</span>
                    </div>
                    <div
                        class="flex gap-3 items-center rounded-xl border p-4 px-6"
                    >
                        <Icon
                            icon="hugeicons:airport"
                            class="text-gray-700 h-8 w-8"
                        />
                        <span class="text-lg">2 km</span>
                    </div>
                </div>
            </div>
            <div class="border-b h-4 w-32" />
            <div>Google Map</div>
        </div>
    </div>
</template>