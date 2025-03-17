<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Business case detail" />
        <div class="grid grid-cols-[1fr_3fr] justify-between gap-6">
            <!-- Left side -->
            <BusinessCaseCard
                v-bind="{
                    bcId: 'BC-123',
                    title: 'Lorem ipsum dolor sit amet',
                    fullName: 'John Doe',
                    email: 'john@doe.sk',
                    phone: '+421 905 123 456',
                    status: 'active',
                    notes: [],
                }"
            />
            <!-- Right side -->
            <div class="space-y-6">
                <ul class="menu menu-horizontal bg-base-200">
                    <li>
                        <NuxtLink to="/business-cases/single">Prehľad</NuxtLink>
                    </li>
                    <li>
                        <NuxtLink
                            class="active"
                            to="/business-cases/single/travelers"
                            >Cestovatelia</NuxtLink
                        >
                    </li>
                    <li>
                        <NuxtLink to="/business-cases/single/vacations"
                            >Dovolenky</NuxtLink
                        >
                    </li>
                    <li>
                        <NuxtLink to="/business-cases/single/attachments"
                            >Prílohy</NuxtLink
                        >
                    </li>
                </ul>
                <div class="grid grid-cols-3 gap-6">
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
                                        class="flex flex-col items-center gap-4"
                                    >
                                        <h2 class="card-title font-semibold">
                                            Lorine Hischke
                                        </h2>
                                        <div class="flex items-center gap-2">
                                            <span class="font-regular"
                                                >35%</span
                                            >
                                            <progress
                                                class="progress progress-warning w-36"
                                                value="20"
                                                max="100"
                                            />
                                        </div>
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
                                        <span />
                                    </div>
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Národnosť:</span
                                        >
                                        <span>SK</span>
                                    </div>
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Adresa:</span
                                        >
                                        <span />
                                    </div>
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Cestovný doklad:</span
                                        >
                                        <span />
                                    </div>
                                </div>
                                <div class="justify-center flex">
                                    <button class="btn btn-sm">Upraviť</button>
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
                                        class="flex flex-col items-center gap-4"
                                    >
                                        <h2 class="card-title font-semibold">
                                            Lorine Hischke
                                        </h2>
                                        <div class="flex items-center gap-2">
                                            <span class="font-regular"
                                                >80%</span
                                            >
                                            <progress
                                                class="progress progress-info w-36"
                                                value="80"
                                                max="100"
                                            />
                                        </div>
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
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Adresa:</span
                                        >
                                        <span
                                            >Na kopci 11, 114 24
                                            Bratislava</span
                                        >
                                    </div>
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Cestovný doklad:</span
                                        >
                                        <span>Pas</span>
                                    </div>
                                </div>
                                <div class="justify-center flex">
                                    <button class="btn btn-sm">Upraviť</button>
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
                                        class="flex flex-col items-center gap-4"
                                    >
                                        <h2 class="card-title font-semibold">
                                            Lorine Hischke
                                        </h2>
                                        <div class="flex items-center gap-2">
                                            <span class="font-regular"
                                                >100%</span
                                            >
                                            <progress
                                                class="progress progress-success w-36"
                                                value="100"
                                                max="100"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div class="bg-base-content/10 mx-1 h-px" />
                                <div class="space-y-3">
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
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Adresa:</span
                                        >
                                        <span
                                            >Na kopci 11, 114 24
                                            Bratislava</span
                                        >
                                    </div>
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Cestovný doklad:</span
                                        >
                                        <span>Pas</span>
                                    </div>
                                </div>
                                <div class="justify-center flex">
                                    <button class="btn btn-sm">Upraviť</button>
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
                                        class="flex flex-col items-center gap-4"
                                    >
                                        <h2 class="card-title font-semibold">
                                            Lorine Hischke
                                        </h2>
                                        <div class="flex items-center gap-2">
                                            <span class="font-regular"
                                                >65%</span
                                            >
                                            <progress
                                                class="progress progress-info w-36"
                                                value="65"
                                                max="100"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div class="bg-base-content/10 mx-1 h-px" />
                                <div class="space-y-3">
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
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Adresa:</span
                                        >
                                        <span
                                            >Na kopci 11, 114 24
                                            Bratislava</span
                                        >
                                    </div>
                                    <div class="flex gap-2">
                                        <span class="font-semibold"
                                            >Cestovný doklad:</span
                                        >
                                        <span>Pas</span>
                                    </div>
                                </div>
                                <div class="justify-center flex">
                                    <button class="btn btn-sm">Upraviť</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <NuxtLink
                        to="#"
                        class="card card-bordered border-dashed border-gray-400"
                    >
                        <div
                            class="card-body gap-0 items-center justify-center h-full"
                        >
                            <div
                                class="rounded-xl bg-gray-200 h-16 w-16 flex items-center justify-center"
                            >
                                <Icon
                                    icon="tabler:plus"
                                    class="text-gray-500/60 h-8 w-8"
                                />
                            </div>
                        </div>
                    </NuxtLink>
                </div>
            </div>
        </div>
    </div>
</template>
