<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Detail zákazníka" />
        <div class="grid grid-cols-[1fr_3fr] justify-between gap-6">
            <!-- Left side -->
            <!-- <CustomerCard /> -->
            <!-- Right side -->
            <div class="space-y-6">
                <ul class="menu menu-horizontal bg-base-200">
                    <li><NuxtLink to="/customers/single">Prehľad</NuxtLink></li>
                    <li>
                        <NuxtLink to="/customers/single/travelers"
                            >Cestovatelia</NuxtLink
                        >
                    </li>
                    <li>
                        <NuxtLink to="/customers/single/notifications"
                            >Notifikácie</NuxtLink
                        >
                    </li>
                    <li>
                        <NuxtLink class="active" to="/customers/single/tracking"
                            >História aktivít</NuxtLink
                        >
                    </li>
                </ul>
                <div class="card bg-base-100 card-bordered">
                    <div>
                        <div class="card-title p-6 pb-4">
                            Naposledy navštívené hotely
                        </div>
                        <div class="mt-1">
                            <table class="table">
                                <!-- Table head -->
                                <thead>
                                    <tr>
                                        <th>Názov</th>
                                        <th>Destinácia</th>
                                        <th>Dátum od - do</th>
                                        <th>Doprava</th>
                                        <th>Cestujúci</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- row template -->
                                    <template v-for="i in 5" :key="i">
                                        <tr>
                                            <td>
                                                <NuxtLink
                                                    to="#"
                                                    class="flex items-center gap-2"
                                                >
                                                    <div class="avatar">
                                                        <div
                                                            class="w-10 rounded-xl"
                                                        >
                                                            <img
                                                                src="https://travelpro.com/cdn/shop/articles/shutterstock_1181523733_1024x1024.webp"
                                                            />
                                                        </div>
                                                    </div>
                                                    <div class="space-y-1">
                                                        <span
                                                            class="text-sm font-medium"
                                                            >Salalah Rotana
                                                            Resort</span
                                                        >
                                                        <div
                                                            class="flex text-yellow-500"
                                                        >
                                                            <Icon
                                                                icon="heroicons:star-16-solid"
                                                                class="w-4 h-4"
                                                            />
                                                            <Icon
                                                                icon="heroicons:star-16-solid"
                                                                class="w-4 h-4"
                                                            />
                                                            <Icon
                                                                icon="heroicons:star-16-solid"
                                                                class="w-4 h-4"
                                                            />
                                                            <Icon
                                                                icon="heroicons:star-16-solid"
                                                                class="w-4 h-4"
                                                            />
                                                            <Icon
                                                                icon="heroicons:star-16-solid"
                                                                class="w-4 h-4"
                                                            />
                                                        </div>
                                                    </div>
                                                </NuxtLink>
                                            </td>
                                            <td>
                                                <div
                                                    class="badge badge-info badge-outline"
                                                >
                                                    Chorvátsko, Split
                                                </div>
                                            </td>
                                            <td>
                                                <p>12.11.2024</p>
                                                <p>18.11.2024</p>
                                            </td>
                                            <td>
                                                <div class="flex gap-3">
                                                    <Icon
                                                        icon="tabler:plane-departure"
                                                        class="text-primary w-6 h-6"
                                                    />
                                                    Košice
                                                </div>
                                            </td>
                                            <td>
                                                <p>2+0</p>
                                            </td>
                                        </tr>
                                    </template>
                                </tbody>
                            </table>
                            <div class="flex justify-between items-center p-6">
                                <span class="text-sm opacity-50"
                                    >Zobrazené 1 - 5 z 22</span
                                >
                                <div class="join">
                                    <button class="join-item btn btn-sm">
                                        «
                                    </button>
                                    <button class="join-item btn btn-sm">
                                        1 of 5
                                    </button>
                                    <button class="join-item btn btn-sm">
                                        »
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="card bg-base-100 card-bordered">
                    <div class="card-title p-6 pb-4">Aktivita klienta</div>
                    <div class="card-body gap-0">
                        <div class="items-center space-y-6">
                            <div class="mt-8 space-y-4">
                                <div class="text-base opacity-50 text-center">
                                    24.11.2024
                                </div>
                                <div class="space-y-1 w-full">
                                    <div class="flex items-center gap-4">
                                        <Icon
                                            icon="tabler:file"
                                            class="text-gray-500 w-6 h-6"
                                        />
                                        <div
                                            class="flex bg-base-200 p-4 py-2 rounded-xl w-full"
                                        >
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <span class="text-sm"
                                                    >Zobrazenie stránky</span
                                                >
                                                <span class="font-semibold"
                                                    >/sk/home</span
                                                >
                                            </div>
                                        </div>
                                        <span class="text-gray-500 text-sm">
                                            14:27</span
                                        >
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <Icon
                                            icon="tabler:user-check"
                                            class="text-gray-500 w-6 h-6"
                                        />
                                        <div
                                            class="flex bg-primary/10 p-4 py-2 rounded-xl w-full"
                                        >
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <span
                                                    class="text-sm text-primary"
                                                    >Prihlásenie k listu</span
                                                >
                                                <span
                                                    class="font-semibold text-primary"
                                                    >Newsletter</span
                                                >
                                            </div>
                                        </div>
                                        <span class="text-gray-500 text-sm">
                                            14:26</span
                                        >
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <Icon
                                            icon="tabler:file"
                                            class="text-gray-500 w-6 h-6"
                                        />
                                        <div
                                            class="flex bg-base-200 p-4 py-2 rounded-xl w-full"
                                        >
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <span class="text-sm"
                                                    >Zobrazenie stránky</span
                                                >
                                                <span class="font-semibold"
                                                    >/sk/home</span
                                                >
                                            </div>
                                        </div>
                                        <span class="text-gray-500 text-sm">
                                            14:24</span
                                        >
                                    </div>
                                </div>
                            </div>
                            <div class="mt-8 space-y-4">
                                <div class="text-base opacity-50 text-center">
                                    22.11.2024
                                </div>
                                <div class="space-y-1 w-full">
                                    <div class="flex items-center gap-4">
                                        <Icon
                                            icon="tabler:file"
                                            class="text-gray-500 w-6 h-6"
                                        />
                                        <div
                                            class="flex bg-base-200 p-4 py-2 rounded-xl w-full"
                                        >
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <span class="text-sm"
                                                    >Zobrazenie stránky</span
                                                >
                                                <span class="font-semibold"
                                                    >/sk/account/history</span
                                                >
                                            </div>
                                        </div>
                                        <span class="text-gray-500 text-sm">
                                            14:45</span
                                        >
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <Icon
                                            icon="tabler:file"
                                            class="text-gray-500 w-6 h-6"
                                        />
                                        <div
                                            class="flex bg-base-200 p-4 py-2 rounded-xl w-full"
                                        >
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <span class="text-sm"
                                                    >Zobrazenie stránky</span
                                                >
                                                <span class="font-semibold"
                                                    >/sk/thank-you-o94837</span
                                                >
                                            </div>
                                        </div>
                                        <span class="text-gray-500 text-sm">
                                            14:44</span
                                        >
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <Icon
                                            icon="tabler:cash-banknote"
                                            class="text-gray-500 w-6 h-6"
                                        />
                                        <div
                                            class="flex bg-success/10 p-4 py-2 rounded-xl w-full"
                                        >
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <span
                                                    class="text-sm text-success"
                                                    >Objednávka</span
                                                >
                                                <span
                                                    class="font-semibold text-success"
                                                    >#O94837</span
                                                >
                                            </div>
                                        </div>
                                        <span class="text-gray-500 text-sm">
                                            14:42</span
                                        >
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <Icon
                                            icon="tabler:shopping-cart"
                                            class="text-gray-500 w-6 h-6"
                                        />
                                        <div
                                            class="flex bg-primary/10 p-4 py-2 rounded-xl w-full"
                                        >
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <span
                                                    class="text-sm text-primary"
                                                    >3. krok objednávky</span
                                                >
                                                <span
                                                    class="font-semibold text-primary"
                                                    >/sk/vacation-detail/astir-beach-hotel-Hotel-akra-kemer-ex-barut-keme-dadwaw</span
                                                >
                                            </div>
                                        </div>
                                        <span class="text-gray-500 text-sm">
                                            14:38</span
                                        >
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <Icon
                                            icon="tabler:shopping-cart"
                                            class="text-gray-500 w-6 h-6"
                                        />
                                        <div
                                            class="flex bg-primary/10 p-4 py-2 rounded-xl w-full"
                                        >
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <span
                                                    class="text-sm text-primary"
                                                    >2. krok objednávky</span
                                                >
                                                <span
                                                    class="font-semibold text-primary"
                                                    >/sk/vacation-detail/astir-beach-hotel-Hotel-akra-kemer-ex-barut-keme-dadwaw</span
                                                >
                                            </div>
                                        </div>
                                        <span class="text-gray-500 text-sm">
                                            14:30</span
                                        >
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <Icon
                                            icon="tabler:shopping-cart"
                                            class="text-gray-500 w-6 h-6"
                                        />
                                        <div
                                            class="flex bg-primary/10 p-4 py-2 rounded-xl w-full"
                                        >
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <span
                                                    class="text-sm text-primary"
                                                    >1. krok objednávky</span
                                                >
                                                <span
                                                    class="font-semibold text-primary"
                                                    >/sk/vacation-detail/astir-beach-hotel-Hotel-akra-kemer-ex-barut-keme-dadwaw</span
                                                >
                                            </div>
                                        </div>
                                        <span class="text-gray-500 text-sm">
                                            14:26</span
                                        >
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <Icon
                                            icon="tabler:file"
                                            class="text-gray-500 w-6 h-6"
                                        />
                                        <div
                                            class="flex bg-base-200 p-4 py-2 rounded-xl w-full"
                                        >
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <span class="text-sm"
                                                    >Zobrazenie stránky</span
                                                >
                                                <span class="font-semibold"
                                                    >/sk/vacation-detail/astir-beach-hotel-Hotel-akra-kemer-ex-barut-keme-dadwaw</span
                                                >
                                            </div>
                                        </div>
                                        <span class="text-gray-500 text-sm">
                                            14:24</span
                                        >
                                    </div>
                                </div>
                            </div>
                            <div class="flex justify-center">
                                <button class="btn btn-primary">
                                    Zobraziť viac
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
