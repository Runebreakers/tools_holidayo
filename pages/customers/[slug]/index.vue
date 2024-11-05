<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Detail zákazníka" />
        <div class="grid grid-cols-[1fr_3fr] justify-between gap-6">
            <!-- Left side -->
            <CustomerCard />
            <!-- Right side -->
            <div class="space-y-6">
                <ul class="menu menu-horizontal bg-base-200">
                    <li>
                        <NuxtLink class="active" to="/customers/single"
                            >Prehľad</NuxtLink
                        >
                    </li>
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
                        <NuxtLink to="/customers/single/tracking"
                            >História aktivít</NuxtLink
                        >
                    </li>
                </ul>
                <div class="grid grid-cols-2 gap-6">
                    <div class="card bg-base-100 card-bordered">
                        <div class="card-body gap-0">
                            <div class="card-title flex items-center gap-3">
                                <div
                                    class="rounded-xl bg-success bg-opacity-20 h-10 w-10 flex items-center justify-center"
                                >
                                    <Icon
                                        icon="heroicons:shopping-cart"
                                        class="text-success h-6 w-6"
                                    />
                                </div>
                                <div class="items-start">
                                    <p class="font-semibold">Loyalty Program</p>
                                    <span
                                        class="text-base font-semibold text-success"
                                        >2 100</span
                                    >
                                    <span
                                        class="text-sm font-normal text-gray-500"
                                        >&nbsp; Travel coins</span
                                    >
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card bg-base-100 card-bordered">
                        <div class="card-body gap-0">
                            <div class="card-title flex items-center gap-3">
                                <div
                                    class="rounded-xl bg-info bg-opacity-20 h-10 w-10 flex items-center justify-center"
                                >
                                    <Icon
                                        icon="heroicons:shopping-cart"
                                        class="text-info h-6 w-6"
                                    />
                                </div>
                                <div class="items-start">
                                    <p class="font-semibold">Wishlist</p>
                                    <span
                                        class="text-base font-semibold text-info"
                                        >15</span
                                    >
                                    <span
                                        class="text-sm font-normal text-gray-500"
                                        >&nbsp; Dovoleniek vo wishliste</span
                                    >
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card bg-base-100 card-bordered">
                    <div>
                        <div class="card-title p-6 pb-4">Business Cases</div>
                        <div class="mt-1">
                            <table class="table">
                                <!-- Table head -->
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Status</th>
                                        <th>Agent</th>
                                        <th>Poznámka</th>
                                        <th />
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- row 1 -->
                                    <tr>
                                        <td>
                                            <NuxtLink to="#">
                                                <div
                                                    class="flex items-center gap-4"
                                                >
                                                    <div>
                                                        <div
                                                            class="font-semibold text-base"
                                                        >
                                                            #BC0293
                                                        </div>
                                                        <div
                                                            class="badge text-white badge-primary badge-sm gap-1"
                                                        >
                                                            <Icon
                                                                icon="heroicons:link-20-solid"
                                                                class="h-3 w-3"
                                                            />
                                                            #BC0298
                                                        </div>
                                                    </div>
                                                </div>
                                            </NuxtLink>
                                        </td>
                                        <td>
                                            <div class="badge badge-success">
                                                Rozpracované
                                            </div>
                                        </td>
                                        <td>
                                            <div
                                                class="avatar gap-2 items-center"
                                            >
                                                <div
                                                    class="mask mask-circle h-9 w-9"
                                                >
                                                    <img
                                                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                                                    />
                                                </div>
                                                <span
                                                    class="text-sm font-medium"
                                                    >MUH</span
                                                >
                                            </div>
                                        </td>
                                        <td>
                                            <span class="text-sm"
                                                >Lorem ipsum dolor sit amet,
                                                consectetur adipiscing
                                                elit.</span
                                            >
                                        </td>
                                        <th>
                                            <button
                                                class="btn btn-ghost btn-sm px-2"
                                            >
                                                <Icon
                                                    icon="tabler:dots-vertical"
                                                    class="w-5 h-5"
                                                />
                                            </button>
                                        </th>
                                    </tr>
                                    <!-- row 2 -->
                                    <tr>
                                        <td>
                                            <NuxtLink to="#">
                                                <div
                                                    class="flex items-center gap-4"
                                                >
                                                    <div>
                                                        <div
                                                            class="font-semibold text-base"
                                                        >
                                                            #BC0292
                                                        </div>
                                                    </div>
                                                </div>
                                            </NuxtLink>
                                        </td>
                                        <td>
                                            <div class="badge badge-default">
                                                Ukončené
                                            </div>
                                        </td>
                                        <td>
                                            <div
                                                class="avatar gap-2 items-center"
                                            >
                                                <div
                                                    class="mask mask-circle h-9 w-9"
                                                >
                                                    <img
                                                        src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                                                    />
                                                </div>
                                                <span
                                                    class="text-sm font-medium"
                                                    >MUH</span
                                                >
                                            </div>
                                        </td>
                                        <td>
                                            <span class="text-sm"
                                                >Lorem ipsum dolor sit amet,
                                                consectetur adipiscing
                                                elit.</span
                                            >
                                        </td>
                                        <th>
                                            <button
                                                class="btn btn-ghost btn-sm px-2"
                                            >
                                                <Icon
                                                    icon="tabler:dots-vertical"
                                                    class="w-5 h-5"
                                                />
                                            </button>
                                        </th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="card bg-base-100 card-bordered">
                    <div>
                        <div class="card-title p-6 pb-4">Objednávky</div>
                        <div class="mt-1">
                            <table class="table">
                                <!-- Table head -->
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Dátum</th>
                                        <th>Status</th>
                                        <th>Hodnota</th>
                                        <th />
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- row 1 -->
                                    <tr>
                                        <td>
                                            <NuxtLink to="#">
                                                <div
                                                    class="font-semibold text-base"
                                                >
                                                    #OB45863
                                                </div>
                                            </NuxtLink>
                                        </td>
                                        <td>
                                            <span>12.11.2024, 14:50</span>
                                        </td>
                                        <td>
                                            <div class="badge badge-error">
                                                Stornovaná
                                            </div>
                                        </td>
                                        <td>
                                            <span class="text-base font-medium"
                                                >1 450,60 €</span
                                            >
                                        </td>
                                        <th>
                                            <button
                                                class="btn btn-ghost btn-sm px-2"
                                            >
                                                <Icon
                                                    icon="tabler:dots-vertical"
                                                    class="w-5 h-5"
                                                />
                                            </button>
                                        </th>
                                    </tr>
                                    <!-- row 2 -->
                                    <tr>
                                        <td>
                                            <NuxtLink to="#">
                                                <div
                                                    class="font-semibold text-base"
                                                >
                                                    #OB24558
                                                </div>
                                            </NuxtLink>
                                        </td>
                                        <td>
                                            <span>12.11.2024, 14:50</span>
                                        </td>
                                        <td>
                                            <div class="badge badge-success">
                                                Vybavená
                                            </div>
                                        </td>
                                        <td>
                                            <span class="text-base font-medium"
                                                >2 850,00 €</span
                                            >
                                        </td>
                                        <th>
                                            <button
                                                class="btn btn-ghost btn-sm px-2"
                                            >
                                                <Icon
                                                    icon="tabler:dots-vertical"
                                                    class="w-5 h-5"
                                                />
                                            </button>
                                        </th>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div class="card bg-base-100 card-bordered">
                    <div>
                        <div class="card-title p-6 pb-4">
                            Nedokončené objednávky
                            <span class="text-base font-normal text-gray-500"
                                >- za posledných 30 dní</span
                            >
                        </div>
                        <div class="mt-1">
                            <table class="table">
                                <!-- Table head -->
                                <thead>
                                    <tr>
                                        <th>Názov</th>
                                        <th>ID / CK</th>
                                        <th>Dátum</th>
                                        <th>Doprava</th>
                                        <th>Cena</th>
                                        <th />
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- row 1 -->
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
                                            <p class="text-sm text-gray-500">
                                                54863686325
                                            </p>
                                            <span class="font-medium"
                                                >Hydrotour</span
                                            >
                                        </td>
                                        <td>
                                            <span>12.11.2024, 14:50</span>
                                            <p class="text-primary font-medium">
                                                7 nocí
                                            </p>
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
                                            <div
                                                class="tooltip tooltip-bottom text-base font-medium"
                                                data-tip="dospelí: 2, deti: 1"
                                            >
                                                1 450,60 €
                                            </div>
                                        </td>
                                        <th>
                                            <button
                                                class="btn btn-ghost btn-sm px-2"
                                            >
                                                <Icon
                                                    icon="tabler:dots-vertical"
                                                    class="w-5 h-5"
                                                />
                                            </button>
                                        </th>
                                    </tr>
                                    <!-- row 2 -->
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
