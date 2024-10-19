<template>
    <div class="space-y-6">
        <div class="card bg-base-100 card-bordered h-min">
            <div class="card-body gap-0">
                <div class="items-center space-y-6">
                    <div class="space-y-8 text-center">
                        <div class="flex gap-4 justify-between items-center">
                            <div class="flex items-center gap-1">
                                <span class="font-medium text-lg">#BC0293</span>
                                <Icon icon="heroicons:link-16-solid" class="text-primary h-4 w-4"/>
                                <NuxtLink class="badge badge-primary" to="#">#BC0298</NuxtLink>
                            </div>
                            <div class="bg-base-200 px-2 py-1 rounded-lg text-xs text-gray-500">
                                Zákazník: 19282
                            </div>
                        </div>
                        <div class="flex justify-center">
                            <h2 class="card-title font-semibold">Jožko Mrkvička</h2>
                        </div>
                        <select class="select select-bordered bg-primary/10 select-primary w-full max-w-[240px]">
                            <option selected>Ukončené</option>
                            <option>Han Solo</option>
                            <option>Greedo</option>
                        </select>
                    </div>
                    <div class="bg-base-content/10 mx-1 h-px"/>
                    <div class="space-y-4">
                        <span class="text-sm opacity-50">KONTAKTNÉ ÚDAJE</span>
                        <div class="space-y-3">
                            <div class="flex gap-2 items-center">
                                <span class="font-semibold">Meno a Priezvisko:</span>
                                <span>Jožko Mrkvička</span>
                            </div>
                            <div class="flex gap-2 items-center">
                                <span class="font-semibold">Email:</span>
                                <span>hischke@gmail.com</span>
                            </div>
                            <div class="flex gap-2 items-center">
                                <span class="font-semibold">Tel:</span>
                                <span>+421 905 123 456</span>
                            </div>
                        </div>
                    </div>
                    <div class="justify-center flex">
                        <div class="btn btn-primary">Upraviť</div>
                    </div>
                </div>
            </div>   
        </div>

        <div class="card bg-base-100 card-bordered">
            <div class="card-body gap-0">
                <div class="card-title gap-0">Poznámky</div>
                <div class="mt-4 flex items-center justify-between w-full">
                    <p class="text-gray-500">Martin Uhrin</p>
                    <p class="text-sm text-gray-500 text-end">17.02.2024 11:40</p>
                    <button class="btn btn-ghost btn-sm gap-1 px-2"><Icon icon="tabler:edit" class="text-primary h-4 w-4"/></button>
                </div>
                <div class="mt-4">
                    <p>Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                </div>
                <div class="mt-4 items-center flex justify-between">
                    <button class="btn btn-ghost btn-sm gap-1 px-2"><Icon icon="tabler:arrow-back-up" class="h-4 w-4"/>Zobraziť predošlú</button>
                    <button class="btn btn-ghost btn-sm gap-1 px-2"><Icon icon="tabler:plus" class="h-4 w-4"/>Nová poznámka</button>
                </div>
            </div>
        </div>
    </div>
</template>