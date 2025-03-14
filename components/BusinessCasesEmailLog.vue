<template>
    <div class="card bg-base-100 card-bordered">
        <div>
            <div class="card-title p-6 pb-4 flex justify-between items-center">
                <h3>Email log</h3>
                <button class="btn btn-sm">
                    <Icon icon="tabler:send" class="w-4 h-4" />Nový email
                </button>
            </div>
            <div
                class="flex items-center border-y border-y-base-300 justify-between px-2"
            >
                <label
                    class="input rounded-none flex items-center gap-3 w-full"
                >
                    <Icon icon="tabler:search" class="text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        class="grow"
                        placeholder="Hľadať email"
                    />
                </label>
                <div class="flex items-center gap-4">
                    <button class="btn btn-ghost btn-sm px-2">
                        <Icon icon="tabler:reload" class="w-5 h-5" />
                    </button>
                    <span class="text-sm text-gray-500 text-nowrap"
                        >Zobrazujem 1 - 10 z 25</span
                    >
                    <div class="join">
                        <button class="btn btn-ghost btn-sm join-item px-2">
                            <Icon icon="tabler:chevron-left" class="w-5 h-5" />
                        </button>
                        <button class="btn btn-ghost btn-sm join-item px-2">
                            <Icon icon="tabler:chevron-right" class="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
            <div class="mt-1">
                <table class="table">
                    <tbody>
                        <!-- row 1 -->
                        <tr>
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
                                <Icon
                                    icon="tabler:star"
                                    class="text-neutral-content w-6 h-6"
                                />
                            </td>
                            <td>
                                <div class="avatar items-center gap-2">
                                    <div class="w-8 rounded-full">
                                        <img
                                            src="/assets/images/Avatar-men.jpg"
                                        />
                                    </div>
                                    <span
                                        class="font-medium text-nowrap text-base text-neutral"
                                        >Jožko Mrkvička</span
                                    >
                                </div>
                            </td>
                            <td>
                                <div class="truncate max-w-xl">
                                    <span class="text-sm font-medium"
                                        >Apply These 7 Secret Techniques To
                                        Improve Your Life!</span
                                    >
                                    <span class="text-sm pl-2 text-gray-500"
                                        >Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elitlor sit amet. Lorem ipsum
                                        dolor sit amet, consectetur adipiscing
                                        elitlor sit amet.</span
                                    >
                                </div>
                            </td>
                            <td>
                                <div class="flex items-center gap-4">
                                    <Icon
                                        icon="tabler:paperclip"
                                        class="text-gray-500 w-4 h-4"
                                    />
                                    <Icon
                                        icon="tabler:circle-filled"
                                        class="text-success w-3 h-3"
                                    />
                                    <span
                                        class="text-sm text-gray-500 text-nowrap"
                                        >dnes 14:25</span
                                    >
                                </div>
                            </td>
                        </tr>
                        <!-- row 2 -->
                        <tr class="bg-base-200/50">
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
                                <Icon
                                    icon="tabler:star-filled"
                                    class="text-yellow-500 w-6 h-6"
                                />
                            </td>
                            <td>
                                <div class="avatar items-center gap-2">
                                    <div class="w-8 rounded-full">
                                        <img
                                            src="https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/holidayo-stories/martin.webp"
                                        />
                                    </div>
                                    <span
                                        class="font-medium text-nowrap text-base text-neutral"
                                        >Martin Uhrin</span
                                    >
                                </div>
                            </td>
                            <td>
                                <div class="max-w-xl truncate">
                                    <span class="text-sm font-medium"
                                        >This is the subject of the email</span
                                    >
                                    <span class="text-sm pl-2 text-gray-500"
                                        >Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elitlor sit amet. Lorem ipsum
                                        dolor sit amet, consectetur adipiscing
                                        elitlor sit amet.</span
                                    >
                                </div>
                            </td>
                            <td>
                                <div class="flex items-center gap-4">
                                    <Icon
                                        icon="tabler:paperclip"
                                        class="text-gray-500 w-4 h-4"
                                    />
                                    <Icon
                                        icon="tabler:circle-filled"
                                        class="text-success w-3 h-3"
                                    />
                                    <span
                                        class="text-sm text-gray-500 text-nowrap"
                                        >dnes 14:25</span
                                    >
                                </div>
                            </td>
                        </tr>
                        <!-- row 3 -->
                        <tr>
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
                                <Icon
                                    icon="tabler:star"
                                    class="text-neutral-content w-6 h-6"
                                />
                            </td>
                            <td>
                                <div class="avatar items-center gap-2">
                                    <div class="w-8 rounded-full">
                                        <img
                                            src="/assets/images/Avatar-men.jpg"
                                        />
                                    </div>
                                    <span
                                        class="font-medium text-nowrap text-base text-neutral"
                                        >Jožko Mrkvička</span
                                    >
                                </div>
                            </td>
                            <td>
                                <div class="max-w-xl truncate">
                                    <span class="text-sm font-medium"
                                        >Order 25478</span
                                    >
                                    <span class="text-sm pl-2 text-gray-500"
                                        >Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elitlor sit amet. Lorem ipsum
                                        dolor sit amet, consectetur adipiscing
                                        elitlor sit amet.</span
                                    >
                                </div>
                            </td>
                            <td>
                                <div class="flex items-center gap-4">
                                    <Icon
                                        icon="tabler:paperclip"
                                        class="text-gray-500 w-4 h-4"
                                    />
                                    <Icon
                                        icon="tabler:circle-filled"
                                        class="text-warning w-3 h-3"
                                    />
                                    <span
                                        class="text-sm text-gray-500 text-nowrap"
                                        >dnes 14:25</span
                                    >
                                </div>
                            </td>
                        </tr>
                        <!-- row 4 -->
                        <tr class="bg-base-200/50">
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
                                <Icon
                                    icon="tabler:star"
                                    class="text-neutral-content w-6 h-6"
                                />
                            </td>
                            <td>
                                <div class="avatar items-center gap-2">
                                    <div class="w-8 rounded-full">
                                        <img
                                            src="https://nsuxoprpyxiraqoxitdm.supabase.co/storage/v1/object/public/holidayo-stories/martin.webp"
                                        />
                                    </div>
                                    <span
                                        class="font-medium text-nowrap text-base text-neutral"
                                        >Martin Uhrin</span
                                    >
                                </div>
                            </td>
                            <td>
                                <div class="max-w-xl truncate">
                                    <span class="text-sm font-medium"
                                        >Secret Techniques</span
                                    >
                                    <span class="text-sm pl-2 text-gray-500"
                                        >Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elitlor sit amet. Lorem ipsum
                                        dolor sit amet, consectetur adipiscing
                                        elitlor sit amet.</span
                                    >
                                </div>
                            </td>
                            <td>
                                <div class="flex items-center gap-4">
                                    <Icon
                                        icon="tabler:paperclip"
                                        class="text-gray-500 w-4 h-4"
                                    />
                                    <Icon
                                        icon="tabler:circle-filled"
                                        class="text-success w-3 h-3"
                                    />
                                    <span
                                        class="text-sm text-gray-500 text-nowrap"
                                        >dnes 14:25</span
                                    >
                                </div>
                            </td>
                        </tr>
                        <!-- row 5 -->
                        <tr class="bg-base-200/50">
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
                                <Icon
                                    icon="tabler:star"
                                    class="text-neutral-content w-6 h-6"
                                />
                            </td>
                            <td>
                                <div class="avatar items-center gap-2">
                                    <div class="w-8 rounded-full">
                                        <img
                                            src="/assets/images/Avatar-men.jpg"
                                        />
                                    </div>
                                    <span
                                        class="font-medium text-nowrap text-base text-neutral"
                                        >Jožko Mrkvička</span
                                    >
                                </div>
                            </td>
                            <td>
                                <div class="max-w-xl truncate">
                                    <span class="text-sm font-medium"
                                        >Apply These 7 Secret Techniques To
                                        Improve Your Life!</span
                                    >
                                    <span class="text-sm pl-2 text-gray-500"
                                        >Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elitlor sit amet. Lorem ipsum
                                        dolor sit amet, consectetur adipiscing
                                        elitlor sit amet.</span
                                    >
                                </div>
                            </td>
                            <td>
                                <div class="flex items-center gap-4">
                                    <Icon
                                        icon="tabler:paperclip"
                                        class="text-gray-500 w-4 h-4"
                                    />
                                    <Icon
                                        icon="tabler:circle-filled"
                                        class="text-primary w-3 h-3"
                                    />
                                    <span
                                        class="text-sm text-gray-500 text-nowrap"
                                        >dnes 14:25</span
                                    >
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>
