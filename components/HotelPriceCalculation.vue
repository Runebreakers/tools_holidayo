<template>
    <div class="card-body card border space-y-2 shadow-sm">
        <h3 class="font-medium text-2xl">Kalkulácia</h3>

        <div class="border-b" />

        <div class="space-y-1">
            <p class="font-medium">Cestujúci:</p>
            <div class="rounded-lg bg-primary/5 px-4 py-2 space-y-4">
                <div class="flex items-center justify-between gap-4">
                    <div class="text-sm">
                        <p class="font-medium">Zvolili ste:</p>
                        <p>2 dospelí, 1 dieťa (10 rokov)</p>
                    </div>
                    <button class="btn btn-primary btn-sm w-20">Zmeniť</button>
                </div>
            </div>
        </div>

        <div class="border-b" />

        <div class="space-y-1">
            <p class="font-medium">Izby:</p>
            <div class="rounded-lg bg-primary/5 px-4 py-2 space-y-4">
                <div class="flex items-center justify-between gap-4">
                    <p class="text-sm">
                        2+1 Dvojlôžková superior izba s bočným výhľadom na more
                    </p>
                    <div class="flex items-center gap-4">
                        <div class="text-sm text-right text-nowrap">
                            <p class="font-medium">+ 0 €</p>
                            <p class="text-xs text-gray-500">spolu</p>
                        </div>
                        <button
                            class="btn btn-primary btn-sm btn-disabled w-20"
                        >
                            Vybrané
                        </button>
                    </div>
                </div>
                <div class="flex items-center justify-between gap-4">
                    <p class="text-sm">
                        2+1 Dvojlôžková superior izba s bočným výhľadom na more
                    </p>
                    <div class="flex items-center gap-4">
                        <div class="text-sm text-right text-nowrap">
                            <p class="font-medium">+ 56 €</p>
                            <p class="text-xs text-gray-500">spolu</p>
                        </div>
                        <button class="btn btn-primary btn-sm w-20">
                            Vybrať
                        </button>
                    </div>
                </div>
                <div class="flex items-center justify-between gap-4">
                    <p class="text-sm">
                        2+1 Dvojlôžková superior izba s bočným výhľadom na more
                    </p>
                    <div class="flex items-center gap-4">
                        <div class="text-sm text-right text-nowrap">
                            <p class="font-medium">+ 56 €</p>
                            <p class="text-xs text-gray-500">spolu</p>
                        </div>
                        <button class="btn btn-primary btn-sm w-20">
                            Vybrať
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="space-y-1">
            <p class="font-medium">Strava:</p>
            <div class="rounded-lg bg-primary/5 px-4 py-2 space-y-4">
                <div class="flex items-center justify-between gap-4">
                    <p class="text-sm font-medium">All inclusive</p>
                    <div class="flex items-center gap-4">
                        <div class="text-sm text-right text-nowrap">
                            <p class="font-medium">+ 0 €</p>
                            <p class="text-xs text-gray-500">spolu</p>
                        </div>
                        <button
                            class="btn btn-primary btn-sm btn-disabled w-20"
                        >
                            Vybrané
                        </button>
                    </div>
                </div>
                <div class="flex items-center justify-between gap-4">
                    <p class="text-sm font-medium">Ultra all inclusive</p>
                    <div class="flex items-center gap-4">
                        <div class="text-sm text-right text-nowrap">
                            <p class="font-medium">+ 56 €</p>
                            <p class="text-xs text-gray-500">spolu</p>
                        </div>
                        <button class="btn btn-primary btn-sm w-20">
                            Vybrať
                        </button>
                    </div>
                </div>
                <div class="flex items-center justify-between gap-4">
                    <p class="text-sm font-medium">Rempage all inclusive</p>
                    <div class="flex items-center gap-4">
                        <div class="text-sm text-right text-nowrap">
                            <p class="font-medium">+ 56 €</p>
                            <p class="text-xs text-gray-500">spolu</p>
                        </div>
                        <button class="btn btn-primary btn-sm w-20">
                            Vybrať
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="border-b" />

        <div class="space-y-1">
            <p class="font-medium">Cenový rozpis:</p>
            <div class="rounded-lg bg-primary/5 p-2 space-y-4">
                <div class="overflow-x-auto bg-white rounded-lg">
                    <table class="table">
                        <!-- head -->
                        <thead>
                            <tr>
                                <th>POPIS</th>
                                <th>CENA</th>
                                <th>POČET</th>
                                <th>SPOLU</th>
                            </tr>
                        </thead>
                        <tbody>
                            <!-- row 1 -->
                            <tr>
                                <td>
                                    <span class="text-xs"
                                        >osoba v app. - osoba v APP pri obsadení
                                        3 os.</span
                                    >
                                </td>
                                <td><span class="text-nowrap">60 €</span></td>
                                <td>
                                    <span
                                        class="py-2 px-3 rounded-full bg-primary/10 text-primary font-medium"
                                        >2x</span
                                    >
                                </td>
                                <td>
                                    <span
                                        class="text-nowrap text-primary font-medium"
                                        >120 €</span
                                    >
                                </td>
                            </tr>
                            <!-- row 2 -->
                            <tr>
                                <td>
                                    <span class="text-xs"
                                        >1. dieťa na príst. - dieťa príst.
                                        2-15,99r.</span
                                    >
                                </td>
                                <td><span class="text-nowrap">149 €</span></td>
                                <td>
                                    <span
                                        class="py-2 px-3 rounded-full bg-primary/10 text-primary font-medium"
                                        >1x</span
                                    >
                                </td>
                                <td>
                                    <span
                                        class="text-nowrap text-primary font-medium"
                                        >149 €</span
                                    >
                                </td>
                            </tr>
                            <!-- row 3 -->
                            <tr>
                                <td>
                                    <span class="text-xs">pobytová taxa</span>
                                </td>
                                <td><span class="text-nowrap">15 €</span></td>
                                <td>
                                    <span
                                        class="py-2 px-3 rounded-full bg-primary/10 text-primary font-medium"
                                        >3x</span
                                    >
                                </td>
                                <td>
                                    <span
                                        class="text-nowrap text-primary font-medium"
                                        >45 €</span
                                    >
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <select class="select select-bordered w-full">
                    <option disabled selected>Pridať príplatok</option>
                    <option>Cestovné poistenie PLUS</option>
                    <option>Cestovné poistenie Komfort</option>
                </select>
                <div class="overflow-x-auto bg-white rounded-lg">
                    <table class="table">
                        <tbody>
                            <!-- row 1 -->
                            <tr>
                                <td>
                                    <Icon
                                        icon="tabler:x"
                                        class="h-5 w-5 cursor-pointer"
                                    />
                                </td>
                                <td>
                                    <span class="text-xs"
                                        >Cestovné poistenie PLUS</span
                                    >
                                </td>
                                <td><span class="text-nowrap">60 €</span></td>
                                <td>
                                    <input
                                        type="number"
                                        class="input input-sm input-bordered w-12 pr-0"
                                        value="1"
                                    />
                                </td>
                                <td>
                                    <span
                                        class="text-nowrap text-primary font-medium"
                                        >120 €</span
                                    >
                                </td>
                            </tr>
                            <!-- row 2 -->
                            <tr>
                                <td>
                                    <Icon
                                        icon="tabler:x"
                                        class="h-5 w-5 cursor-pointer"
                                    />
                                </td>
                                <td>
                                    <span class="text-xs">Random služba</span>
                                </td>
                                <td><span class="text-nowrap">20 €</span></td>
                                <td>
                                    <input
                                        type="number"
                                        class="input input-sm input-bordered w-12 pr-0"
                                        value="1"
                                    />
                                </td>
                                <td>
                                    <span
                                        class="text-nowrap text-primary font-medium"
                                        >20 €</span
                                    >
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="border-b" />

        <div class="flex gap-4 items-center justify-end">
            <span>Celková cena:</span>
            <span class="font-bold text-primary text-xl">2 294,00 €</span>
        </div>

        <button class="btn btn-primary text-white">Vyvoriť objednávku</button>
    </div>
</template>
