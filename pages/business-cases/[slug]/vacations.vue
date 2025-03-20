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
                    createdAt: '2024-11-12',
                }"
            />
            <!-- Right side -->
            <div class="space-y-6">
                <ul class="menu menu-horizontal bg-base-200">
                    <li>
                        <NuxtLink to="/business-cases/single">Prehľad</NuxtLink>
                    </li>
                    <li>
                        <NuxtLink to="/business-cases/single/travelers"
                            >Cestovatelia</NuxtLink
                        >
                    </li>
                    <li>
                        <NuxtLink
                            class="active"
                            to="/business-cases/single/vacations"
                            >Dovolenky</NuxtLink
                        >
                    </li>
                    <li>
                        <NuxtLink to="/business-cases/single/attachments"
                            >Prílohy</NuxtLink
                        >
                    </li>
                </ul>

                <div class="card bg-base-100 card-bordered">
                    <div>
                        <div
                            class="card-title p-6 pb-4 flex items-center justify-between"
                        >
                            Ponuky dovoleniek
                            <div class="flex items-center gap-2">
                                <button class="btn btn-sm">
                                    <Icon
                                        icon="tabler:mail-forward"
                                        class="w-4 h-4"
                                    />email
                                </button>
                                <button class="btn btn-sm">
                                    <Icon
                                        icon="tabler:link"
                                        class="w-4 h-4"
                                    />web link
                                </button>
                                <button class="btn btn-sm">
                                    <Icon
                                        icon="tabler:printer"
                                        class="w-4 h-4"
                                    />
                                </button>
                            </div>
                        </div>
                        <div class="mt-1">
                            <table class="table">
                                <!-- Table head -->
                                <thead>
                                    <tr>
                                        <th>Agent</th>
                                        <th>Destinácia</th>
                                        <th>Dátum od-do</th>
                                        <th>Doprava</th>
                                        <th>Odoslané</th>
                                        <th>Cena</th>
                                        <th />
                                    </tr>
                                </thead>
                                <tbody>
                                    <!-- row 1 -->
                                    <tr>
                                        <td>
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <div class="avatar">
                                                    <div
                                                        class="mask rounded-lg h-9 w-9"
                                                    >
                                                        <img
                                                            src="https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/holidayo-stories/f97541af-daf2-44e9-82e7-8ef0d6e3da4c.jpg"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="items-center">
                                                    <div
                                                        class="tooltip tooltip-bottom text-sm font-medium text-nowrap"
                                                        data-tip="⭐⭐⭐⭐⭐"
                                                    >
                                                        Salalah Rotana Resort
                                                    </div>
                                                    <p
                                                        class="text-xs text-nowrap text-gray-500"
                                                    >
                                                        Hydrotour a.s.
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div
                                                class="badge badge-info badge-outline text-nowrap"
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
                                            <div
                                                class="flex gap-1 items-center"
                                            >
                                                <div
                                                    class="relative rounded-full bg-primary text-primary bg-opacity-5 h-10 w-10 flex items-center justify-center"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                    >
                                                        <rect
                                                            x="4.61523"
                                                            y="9.23096"
                                                            width="15.2308"
                                                            height="11.8462"
                                                            rx="2"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                        <path
                                                            d="M4.61523 10.9238L12.2306 16.0008L19.846 10.9238"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                        <path
                                                            d="M12.2223 0.923434L12.2223 3.91504L12.2223 6.90664"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                        <path
                                                            d="M14.6162 3.31641L12.2229 0.923122L9.82964 3.31641"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                    </svg>
                                                    <!-- Display in received message icon, after customer read the email -->
                                                    <div
                                                        class="absolute text-success rounded-full bg-success/20 border-2 border-base-100 -bottom-1 -right-1"
                                                    >
                                                        <Icon
                                                            icon="tabler:check"
                                                            class="w-3 h-3"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span
                                                class="text-base font-medium text-nowrap"
                                                >1 295 €</span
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
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <div class="avatar">
                                                    <div
                                                        class="mask rounded-lg h-9 w-9"
                                                    >
                                                        <img
                                                            src="https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/holidayo-stories/f97541af-daf2-44e9-82e7-8ef0d6e3da4c.jpg"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="items-center">
                                                    <div
                                                        class="tooltip tooltip-bottom text-sm font-medium text-nowrap"
                                                        data-tip="⭐⭐⭐⭐⭐"
                                                    >
                                                        Salalah Rotana Resort
                                                    </div>
                                                    <p
                                                        class="text-xs text-nowrap text-gray-500"
                                                    >
                                                        Hydrotour a.s.
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div
                                                class="badge badge-info badge-outline text-nowrap"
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
                                            <div
                                                class="flex gap-1 items-center"
                                            >
                                                <div
                                                    class="relative rounded-full bg-primary text-primary bg-opacity-5 h-10 w-10 flex items-center justify-center"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                    >
                                                        <rect
                                                            x="4.61523"
                                                            y="9.23096"
                                                            width="15.2308"
                                                            height="11.8462"
                                                            rx="2"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                        <path
                                                            d="M4.61523 10.9238L12.2306 16.0008L19.846 10.9238"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                        <path
                                                            d="M12.2223 0.923434L12.2223 3.91504L12.2223 6.90664"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                        <path
                                                            d="M14.6162 3.31641L12.2229 0.923122L9.82964 3.31641"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                    </svg>
                                                    <!-- Display in received message icon, after customer read the email -->
                                                    <div
                                                        class="absolute text-success rounded-full bg-success/20 border-2 border-base-100 -bottom-1 -right-1"
                                                    >
                                                        <Icon
                                                            icon="tabler:check"
                                                            class="w-3 h-3"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span
                                                class="text-base font-medium text-nowrap"
                                                >1 295 €</span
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
                                    <!-- row 3 -->
                                    <tr>
                                        <td>
                                            <div
                                                class="flex gap-2 items-center"
                                            >
                                                <div class="avatar">
                                                    <div
                                                        class="mask rounded-lg h-9 w-9"
                                                    >
                                                        <img
                                                            src="https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/holidayo-stories/f97541af-daf2-44e9-82e7-8ef0d6e3da4c.jpg"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="items-center">
                                                    <div
                                                        class="tooltip tooltip-bottom text-sm font-medium text-nowrap"
                                                        data-tip="⭐⭐⭐⭐⭐"
                                                    >
                                                        Salalah Rotana Resort
                                                    </div>
                                                    <p
                                                        class="text-xs text-nowrap text-gray-500"
                                                    >
                                                        Hydrotour a.s.
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div
                                                class="badge badge-info badge-outline text-nowrap"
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
                                            <div
                                                class="flex gap-1 items-center"
                                            >
                                                <div
                                                    class="relative rounded-full bg-primary text-primary bg-opacity-5 h-10 w-10 flex items-center justify-center"
                                                >
                                                    <svg
                                                        xmlns="http://www.w3.org/2000/svg"
                                                        width="24"
                                                        height="24"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                    >
                                                        <rect
                                                            x="4.61523"
                                                            y="9.23096"
                                                            width="15.2308"
                                                            height="11.8462"
                                                            rx="2"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                        <path
                                                            d="M4.61523 10.9238L12.2306 16.0008L19.846 10.9238"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                        <path
                                                            d="M12.2223 0.923434L12.2223 3.91504L12.2223 6.90664"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                        <path
                                                            d="M14.6162 3.31641L12.2229 0.923122L9.82964 3.31641"
                                                            stroke="CurrentColor"
                                                            stroke-width="1.5"
                                                            stroke-linecap="round"
                                                            stroke-linejoin="round"
                                                        />
                                                    </svg>
                                                    <!-- Display in received message icon, after customer read the email -->
                                                    <div
                                                        class="absolute text-success rounded-full bg-success/20 border-2 border-base-100 -bottom-1 -right-1"
                                                    >
                                                        <Icon
                                                            icon="tabler:check"
                                                            class="w-3 h-3"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <span
                                                class="text-base font-medium text-nowrap"
                                                >1 295 €</span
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
            </div>
        </div>
    </div>
</template>
