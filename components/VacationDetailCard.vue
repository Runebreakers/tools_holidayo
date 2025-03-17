<template>
    <div
        class="bg-base-100 items-start rounded-bl-[6px] rounded-br-[6px] rounded-tr-[6px] p-[24px] space-y-4"
    >
        <div class="flex items-center justify-between gap-6 border-b w-full">
            <div class="flex gap-5 items-center">
                <h2 class="py-4 font-medium text-3xl">Fafa Premium Resort</h2>
                <IconHotelStars :total-stars="4" />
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
                <HotelAvailableDateCard />
                <FlightCard />
                <!-- <HotelLocationCard /> -->
                <HotelDescriptionCard description="Lorem ipsum" />
                <HotelReviews />
                <!-- <MoreDatesModalHotel /> -->
            </div>

            <!-- Sidebar -->
            <div class="flex flex-col gap-6 w-1/3">
                <div class="space-y-1">
                    <img
                        class="rounded-3xl"
                        src="https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/hotel-images/4e5913c7-c82e-4e26-ac64-6c8c8b49e2ca-1357.webp"
                        alt=""
                    />
                    <!-- <Carousel /> -->
                </div>
                <HotelPriceCalculation />
            </div>
        </div>
    </div>
</template>
