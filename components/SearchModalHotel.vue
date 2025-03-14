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
                <div class="flex flex-row gap-3 items-center">
                    <select class="select select-bordered select-md">
                        <option>Čedok</option>
                        <option>Hydrotour</option>
                    </select>
                </div>
            </div>

            <div class="space-y-6">
                <div class="card border shadow-sm">
                    <div class="card-body">
                        <div class="grid grid-cols-2 gap-4">
                            <div class="flex gap-3 items-center">
                                <Icon
                                    icon="tabler:wifi"
                                    class="text-primary h-6 w-6"
                                />
                                <span>Wi-Fi</span>
                            </div>
                            <div class="flex gap-3 items-center">
                                <Icon
                                    icon="tabler:wifi"
                                    class="text-primary h-6 w-6"
                                />
                                <span>Ležadlá a slnečníky zdarma</span>
                            </div>
                            <div class="flex gap-3 items-center">
                                <Icon
                                    icon="tabler:wifi"
                                    class="text-primary h-6 w-6"
                                />
                                <span>Vonkajší bazén</span>
                            </div>
                            <div class="flex gap-3 items-center">
                                <Icon
                                    icon="tabler:wifi"
                                    class="text-primary h-6 w-6"
                                />
                                <span>Vonkajší bazén</span>
                            </div>
                            <div class="flex gap-3 items-center">
                                <Icon
                                    icon="tabler:wifi"
                                    class="text-primary h-6 w-6"
                                />
                                <span>Vonkajší bazén</span>
                            </div>
                            <div class="flex gap-3 items-center">
                                <Icon
                                    icon="tabler:wifi"
                                    class="text-primary h-6 w-6"
                                />
                                <span>Vonkajší bazén</span>
                            </div>
                        </div>
                        <button
                            class="btn w-fit -mb-4 mt-1 underline underline-offset-2 text-base btn-ghost"
                        >
                            Zobraziť viac
                            <Icon icon="tabler:chevron-down" class="h-6 w-6" />
                        </button>
                    </div>
                </div>

                <div class="card border shadow-sm">
                    <div class="card-body space-y-2">
                        <h3 class="font-medium text-lg">Popis dovolenky</h3>
                        <div class="border-b h-4 w-32" />
                        <p>
                            S 210 km prepojených zjazdoviek najväčšia lyžiarska
                            oblasť v Andore i celých Pyrenejách#- v marci 2019
                            sa skirezort predstavil svetovo športovej verejnosti
                            ako dejisko finále Svetového poháru mužov i žien v
                            alpskom lyžovaní na zjazdovkách Avet v Soldeu a
                            Áliga v El Tartere#- v apríli 2019 finálové závody
                            Svetového poháru v rýchlostnom lyžovaní na piste
                            Riberal so sklonom až 74 % v sektore Grau Roig
                            (rekord trate drží Švajčiar Philippe May z roku 2017
                            - dosiahol rýchlosť 199,56 km/h)#- závody Total
                            Fight Masters of Freestyle v snowparku El Tarter pre
                            snowboardistov a freestyle lyžiarov#- vysoko
                            položený areál nachádzajúci sa v nadmorskej výške
                            2.640 m, isteý naviac výkonným umelým zasnežovaním#-
                            oblasť Grandvalira vznikla v roku 2003 spojením
                            dvoch najstarších lyžiarskych stredisiek Pyrenejí,
                            Pas de la Casa a Grau Roig (založené v roku 1956) so
                            sektormi Soldeu-El Tarter (založené v roku 1964)#-
                            moderné prepravné zariadenia v podobe najmä
                            vysokokapacitných sedačkových lanoviek a gondol#-
                            kompaktný areál zimných športov plne prepojený
                            lanovkami, zjazdovkami a jediným celoplošným
                            skipasom#- okrem lyžovania a snowboardingu tiež
                            ponuka heliskiingu a naozaj množstva možností
                            freeridingu#- mnoho ďalších aktivít, od snežníc cez
                            snowtubing, sánkovanie, jazdu za psím záprahom až po
                            snežné skútry#- dobre dostupná metropola Andorra la
                            Vella s výhodnými nákupmi a obrími termálnymi
                            kúpeľmi Caldea
                        </p>
                        <button
                            class="btn w-fit -mb-4 mt-1 underline underline-offset-2 text-base btn-ghost"
                        >
                            Zobraziť viac
                            <Icon icon="tabler:chevron-down" class="h-6 w-6" />
                        </button>
                    </div>
                </div>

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
            </div>
        </div>
    </dialog>
</template>
