<template>
    <div class="card bg-base-100 card-bordered">
        <div>
            <div class="card-title p-6 pb-4 flex items-center justify-between">
                Posledné aktivity
                <div class="flex items-center gap-2">
                    <ModalNewActivity />
                    <button class="btn btn-sm bg-[#e9e7fd] text-[#7367F0]">
                        <Icon
                            icon="tabler:calendar-plus"
                            class="w-4 h-4"
                        />udalosť
                    </button>
                    <!-- <button class="btn btn-sm">
                        <Icon icon="tabler:mail-forward" class="w-4 h-4" />email
                    </button> -->
                </div>
            </div>
            <div class="mt-1">
                <table class="table">
                    <!-- Table head -->
                    <thead>
                        <tr>
                            <th>Agent</th>
                            <th>Typ</th>
                            <th>Poznámka</th>
                            <th />
                        </tr>
                    </thead>
                    <tbody>
                        <!-- row 1 -->
                        <tr class="bg-warning/10">
                            <td>
                                <div class="flex gap-2 items-center">
                                    <div class="avatar">
                                        <div class="mask mask-circle h-9 w-9">
                                            <img
                                                src="https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/holidayo-stories/martin.webp"
                                            />
                                        </div>
                                    </div>
                                    <div class="items-center">
                                        <p
                                            class="text-sm font-medium text-nowrap"
                                        >
                                            Martin Uhrin
                                        </p>
                                        <span class="text-xs text-nowrap"
                                            >17.02.2024, 11:20</span
                                        >
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div class="flex gap-1 items-center">
                                    <div
                                        class="relative rounded-full bg-error text-error bg-opacity-10 h-10 w-10 flex items-center justify-center"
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
                                    </div>
                                    <div
                                        class="rounded-full bg-warning text-warning text-center leading-3 text-xs bg-opacity-10 h-10 w-10 flex items-center justify-center"
                                    >
                                        15<br />min
                                    </div>
                                </div>
                            </td>
                            <td>
                                <span class="text-sm flex gap-2 items-center"
                                    >Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elitlor sit amet.</span
                                >
                            </td>
                            <th>
                                <button class="btn btn-ghost btn-sm px-2">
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
                                <div class="flex gap-2 items-center">
                                    <div class="avatar">
                                        <div class="mask mask-circle h-9 w-9">
                                            <img
                                                src="/assets/images/Avatar-men.jpg"
                                            />
                                        </div>
                                    </div>
                                    <div class="items-center">
                                        <p
                                            class="text-sm font-medium text-nowrap"
                                        >
                                            Jožko Mrkvička
                                        </p>
                                        <span class="text-xs text-nowrap"
                                            >17.02.2024, 11:20</span
                                        >
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div class="flex gap-1 items-center">
                                    <div
                                        class="relative rounded-full bg-success text-success bg-opacity-10 h-10 w-10 flex items-center justify-center"
                                    >
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="24"
                                            height="24"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                        >
                                            <rect
                                                x="4"
                                                y="10"
                                                width="16.5"
                                                height="12.8333"
                                                rx="2"
                                                stroke="CurrentColor"
                                                stroke-width="1.5"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                            <path
                                                d="M4 11.8335L12.25 17.3335L20.5 11.8335"
                                                stroke="CurrentColor"
                                                stroke-width="1.5"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                            <path
                                                d="M12.2409 7.48212V4.24121V1.00031"
                                                stroke="CurrentColor"
                                                stroke-width="1.5"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                            <path
                                                d="M9.64746 4.88916L12.2402 7.48188L14.8329 4.88916"
                                                stroke="CurrentColor"
                                                stroke-width="1.5"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                    </div>
                                </div>
                            </td>
                            <td>
                                <span class="text-sm flex gap-2 items-center"
                                    >Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elitlor sit amet. Lorem ipsum
                                    dolor sit amet, consectetur adipiscing
                                    elitlor sit amet.</span
                                >
                            </td>
                            <th>
                                <button class="btn btn-ghost btn-sm px-2">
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
                                <div class="flex gap-2 items-center">
                                    <div class="avatar">
                                        <div class="mask mask-circle h-9 w-9">
                                            <img
                                                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                                            />
                                        </div>
                                    </div>
                                    <div class="items-center">
                                        <p
                                            class="text-sm font-medium text-nowrap"
                                        >
                                            Beáta Hricová
                                        </p>
                                        <span class="text-xs text-nowrap"
                                            >17.02.2024, 11:20</span
                                        >
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div class="flex gap-1 items-center">
                                    <div
                                        class="relative rounded-full bg-primary text-primary bg-opacity-10 h-10 w-10 flex items-center justify-center"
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
                                <span class="text-sm flex gap-2 items-center"
                                    ><Icon
                                        icon="tabler:paperclip"
                                        class="text-primary w-4 h-4"
                                    />Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elitlor sit amet. Lorem ipsum
                                    dolor sit amet, consectetur adipiscing
                                    elitlor sit amet.</span
                                >
                            </td>
                            <th>
                                <button class="btn btn-ghost btn-sm px-2">
                                    <Icon
                                        icon="tabler:dots-vertical"
                                        class="w-5 h-5"
                                    />
                                </button>
                            </th>
                        </tr>
                        <!-- row 4 -->
                        <tr>
                            <td>
                                <div class="flex gap-2 items-center">
                                    <div class="avatar">
                                        <div class="mask mask-circle h-9 w-9">
                                            <img
                                                src="/assets/images/Avatar-men.jpg"
                                            />
                                        </div>
                                    </div>
                                    <div class="items-center">
                                        <p
                                            class="text-sm font-medium text-nowrap"
                                        >
                                            Jožko Mrkvička
                                        </p>
                                        <span class="text-xs text-nowrap"
                                            >17.02.2024, 11:20</span
                                        >
                                    </div>
                                </div>
                            </td>
                            <td>
                                <div class="flex gap-1 items-center">
                                    <div
                                        class="relative rounded-full bg-success text-success bg-opacity-10 h-10 w-10 flex items-center justify-center"
                                    >
                                        <Icon
                                            icon="tabler:phone-incoming"
                                            class="w-5 h-5"
                                        />
                                    </div>
                                </div>
                            </td>
                            <td>
                                <span class="text-sm"
                                    >Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elitlor sit amet. Lorem ipsum
                                    dolor sit amet, consectetur adipiscing
                                    elitlor sit amet.</span
                                >
                            </td>
                            <th>
                                <button class="btn btn-ghost btn-sm px-2">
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
                    <span class="text-sm opacity-50">Zobrazené 1 - 5 z 22</span>
                    <div class="join">
                        <button class="join-item btn btn-sm">«</button>
                        <button class="join-item btn btn-sm">1 of 5</button>
                        <button class="join-item btn btn-sm">»</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
