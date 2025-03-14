<template>
    <div
        class="bg-base-100 items-start rounded-bl-[6px] rounded-br-[6px] rounded-tr-[6px] p-[24px] space-y-4"
    >
        <div class="flex items-center justify-between gap-6 border-b w-full">
            <div class="flex gap-5 items-center">
                <h2 class="py-4 font-medium text-3xl">Fafa Premium Resort</h2>
                <div class="flex gap-1">
                    <Icon
                        icon="tabler:star-filled"
                        class="text-yellow-500 h-6 w-6"
                    />
                    <Icon
                        icon="tabler:star-filled"
                        class="text-yellow-500 h-6 w-6"
                    />
                    <Icon
                        icon="tabler:star-filled"
                        class="text-yellow-500 h-6 w-6"
                    />
                    <Icon
                        icon="tabler:star-filled"
                        class="text-yellow-500 h-6 w-6"
                    />
                    <Icon
                        icon="tabler:star-filled"
                        class="text-yellow-500 h-6 w-6"
                    />
                </div>
            </div>

            <div class="flex gap-2 items-center">
                <span class="text-xl font-bold text-primary mr-4">2 950 €</span>
                <button
                    class="btn text-primary bg-primary/10 hover:bg-primary/20"
                >
                    <Icon icon="tabler:briefcase" class="h-5 w-5" />
                </button>
                <button
                    class="btn text-primary bg-primary/10 hover:bg-primary/20"
                >
                    <Icon icon="tabler:link" class="h-5 w-5" />
                </button>
                <button
                    class="btn text-primary bg-primary/10 hover:bg-primary/20"
                >
                    <Icon icon="tabler:printer" class="h-5 w-5" />
                </button>
            </div>
        </div>

        <div class="flex gap-8">
            <div class="flex flex-col gap-6 w-2/3">
                <div class="border rounded-xl shadow-sm p-6 space-y-4">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="flex gap-2 items-center">
                            <Icon
                                icon="tabler:moon"
                                class="text-cyan-500 h-8 w-8 bg-cyan-100 rounded-full p-1"
                            />
                            <span class="text-gray-900">8 dní / 7 nocí</span>
                        </div>
                        <div class="flex gap-2 items-center">
                            <Icon
                                icon="tabler:plane-departure"
                                class="text-cyan-500 h-8 w-8 bg-cyan-100 rounded-full p-1"
                            />
                            <span class="text-gray-900">Bratislava</span>
                        </div>
                        <div class="flex gap-2 items-center">
                            <Icon
                                icon="tabler:calendar-month-filled"
                                class="text-cyan-500 h-8 w-8 bg-cyan-100 rounded-full p-1"
                            />
                            <div>
                                <span class="text-gray-900"
                                    >12.09.2025 - 19.09.2025</span
                                >
                                <p class="text-gray-400 text-sm">Ut - Ut</p>
                            </div>
                        </div>
                        <div class="flex gap-2 items-center">
                            <Icon
                                icon="tabler:building-bank"
                                class="text-cyan-500 h-8 w-8 bg-cyan-100 rounded-full p-1"
                            />
                            <span class="text-gray-900">Hydrotour</span>
                        </div>
                    </div>
                    <div class="flex gap-4 items-center">
                        <span>Ďalšie termíny (± 7 dní):</span>
                        <span class="text-primary font-medium cursor-pointer"
                            >Hydrotour (12)</span
                        >
                        <span class="text-primary font-medium cursor-pointer"
                            >Čedok (3)</span
                        >
                    </div>
                </div>

                <FlightCard />
            </div>

            <!-- Sidebar -->
            <div class="flex flex-col pag-6 w-1/3">
                <img
                    class="rounded-3xl"
                    src="https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/hotel-images/4e5913c7-c82e-4e26-ac64-6c8c8b49e2ca-1357.webp"
                    alt=""
                />
                <Carousel />
            </div>
        </div>
    </div>
</template>
