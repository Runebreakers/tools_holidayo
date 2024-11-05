<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Detail zákazníka" />
        <div class="grid grid-cols-[1fr_3fr] justify-between gap-6">
            <!-- Left side -->
            <CustomerCard />
            <!-- Right side -->
            <div class="space-y-6">
                <ul class="menu menu-horizontal bg-base-200">
                    <li><NuxtLink to="/customers/single">Prehľad</NuxtLink></li>
                    <li>
                        <NuxtLink
                            class="active"
                            to="/customers/single/travelers"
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
                            <div class="items-center space-y-6">
                                <div class="mt-8 space-y-4 text-center">
                                    <div class="avatar">
                                        <div class="w-24 rounded-full">
                                            <img
                                                src="/assets/images/Avatar-women.jpg"
                                            />
                                        </div>
                                    </div>
                                    <div
                                        class="flex flex-col items-center gap-2"
                                    >
                                        <h2 class="card-title font-semibold">
                                            Lorine Hischke
                                        </h2>
                                    </div>
                                </div>
                                <div class="bg-base-content/10 mx-1 h-px" />
                                <div class="space-y-3">
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Email:</span
                                        >
                                        <span>hischke@gmail.com</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold">Tel:</span>
                                        <span>+421 905 123 456</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Dátum narodenia:</span
                                        >
                                        <span>02.06.1996</span>
                                    </div>
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Národnosť:</span
                                        >
                                        <span>SK</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card bg-base-100 card-bordered">
                        <div class="card-body gap-0">
                            <div class="items-center space-y-6">
                                <div class="mt-8 space-y-4 text-center">
                                    <div class="avatar">
                                        <div class="w-24 rounded-full">
                                            <img
                                                src="/assets/images/Avatar-men.jpg"
                                            />
                                        </div>
                                    </div>
                                    <div
                                        class="flex flex-col items-center gap-2"
                                    >
                                        <h2 class="card-title font-semibold">
                                            Lorine Hischke
                                        </h2>
                                    </div>
                                </div>
                                <div class="bg-base-content/10 mx-1 h-px" />
                                <div class="space-y-3">
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Email:</span
                                        >
                                        <span>hischke@gmail.com</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold">Tel:</span>
                                        <span>+421 905 123 456</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Dátum narodenia:</span
                                        >
                                        <span>02.06.1996</span>
                                    </div>
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Národnosť:</span
                                        >
                                        <span>SK</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card bg-base-100 card-bordered">
                        <div class="card-body gap-0">
                            <div class="items-center space-y-6">
                                <div class="mt-8 space-y-4 text-center">
                                    <div class="avatar">
                                        <div class="w-24 rounded-full">
                                            <img
                                                src="/assets/images/Avatar-boy.jpg"
                                            />
                                        </div>
                                    </div>
                                    <div
                                        class="flex flex-col items-center gap-2"
                                    >
                                        <h2 class="card-title font-semibold">
                                            Lorine Hischke
                                        </h2>
                                    </div>
                                </div>
                                <div class="bg-base-content/10 mx-1 h-px" />
                                <div class="space-y-3">
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Email:</span
                                        >
                                        <span>hischke@gmail.com</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold">Tel:</span>
                                        <span>+421 905 123 456</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Dátum narodenia:</span
                                        >
                                        <span>02.06.1996</span>
                                    </div>
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Národnosť:</span
                                        >
                                        <span>SK</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="card bg-base-100 card-bordered">
                        <div class="card-body gap-0">
                            <div class="items-center space-y-6">
                                <div class="mt-8 space-y-4 text-center">
                                    <div class="avatar">
                                        <div class="w-24 rounded-full">
                                            <img
                                                src="/assets/images/Avatar-girl.jpg"
                                            />
                                        </div>
                                    </div>
                                    <div
                                        class="flex flex-col items-center gap-2"
                                    >
                                        <h2 class="card-title font-semibold">
                                            Lorine Hischke
                                        </h2>
                                    </div>
                                </div>
                                <div class="bg-base-content/10 mx-1 h-px" />
                                <div class="space-y-3">
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Email:</span
                                        >
                                        <span>hischke@gmail.com</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold">Tel:</span>
                                        <span>+421 905 123 456</span>
                                    </div>
                                    <div class="flex gap-2 items-center">
                                        <span class="font-semibold"
                                            >Dátum narodenia:</span
                                        >
                                        <span>02.06.1996</span>
                                    </div>
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Národnosť:</span
                                        >
                                        <span>SK</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
