<template>
    <div class="card border shadow-sm">
        <div class="card-body space-y-2">
            <div class="flex items-center gap-8 justify-between">
                <div class="space-y-3">
                    <h3 class="font-medium text-lg">Hodnotenie</h3>
                </div>
                <div class="flex gap-4 items-center">
                    <div
                        class="flex gap-3 items-center rounded-xl bg-green-100 text-green-800 font-medium p-3 px-6"
                    >
                        <span class="text-lg">90%</span>
                    </div>
                </div>
            </div>
            <div class="border-b h-4 w-32" />
            <div class="grid grid-cols-2 gap-8">
                <div
                    class="border bg-gray-50 rounded-xl p-6 flex flex-col gap-4 justify-between"
                >
                    <div
                        class="flex gap-4 font-medium items-center justify-between"
                    >
                        <div class="flex gap-2 items-center">
                            <span>Booking.com</span>
                        </div>
                        <span class="text-green-500">90%</span>
                    </div>
                    <div class="border-b" />
                    <div
                        class="flex gap-4 font-medium items-center justify-between"
                    >
                        <div class="flex gap-2 items-center">
                            <span>Trip Advisor</span>
                        </div>
                        <span class="text-cyan-500">65%</span>
                    </div>
                    <div class="border-b" />
                    <div
                        class="flex gap-4 font-medium items-center justify-between"
                    >
                        <div class="flex gap-2 items-center">
                            <span>Cestovná kancelária</span>
                        </div>
                        <span class="text-orange-500">40%</span>
                    </div>
                    <div class="border-b" />
                    <div
                        class="flex gap-4 font-medium items-center justify-between"
                    >
                        <div class="flex gap-2 items-center">
                            <span>Holidayo</span>
                        </div>
                        <span class="text-red-500">25%</span>
                    </div>
                </div>
                <div class="border bg-gray-50 rounded-xl p-4 px-6 space-y-4">
                    <p class="font-medium">Interné hodnotenie</p>
                    <div
                        class="flex text-gray-500 items-center gap-4 justify-between"
                    >
                        <span class="font-medium">Martin Uhrin</span>
                        <span>17.02.2022</span>
                    </div>
                    <p>
                        Some quick example text to build on the card title and
                        make up the bulk of the card's content.
                    </p>
                    <!-- <Carousel /> -->
                    <button
                        class="btn btn-ghost btn-sm underline underline-offset-2 btn-primary"
                    >
                        Upraviť
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>
