<template>
    <dialog id="my_modal_3" class="modal">
        <div class="modal-box w-11/12 max-w-5xl space-y-2">
            <form method="dialog">
                <button
                    class="btn btn-sm btn-circle btn-ghost absolute right-1 top-1 text-gray-500 text-lg hover:text-gray-800"
                >
                    ✕
                </button>
            </form>

            <Carousel />

            <div class="flex items-center justify-between">
                <div class="flex gap-5 items-center">
                    <h2 class="py-4 font-medium text-3xl">
                        Fafa Premium Resort
                    </h2>
                    <IconHotelStars :total-stars="5" />
                </div>
                <div class="flex flex-row gap-3 items-center">
                    <select class="select select-bordered select-md">
                        <option>Čedok</option>
                        <option>Hydrotour</option>
                    </select>
                </div>
            </div>

            <div class="space-y-6">
                <HotelFacilitiesCard />
                <HotelDescriptionCard />
                <HotelLocationCard />
            </div>
        </div>
    </dialog>
</template>
