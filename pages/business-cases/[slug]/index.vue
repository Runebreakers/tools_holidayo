<template>
    <div class="container mx-auto flex flex-col gap-8 p-4">
        <Breadcrumbs title="Business case detail" />
        <template v-if="businessCaseDetail">
            <div class="grid grid-cols-[1fr_3fr] justify-between gap-6">
                <!-- Left side -->
                <BusinessCaseCard
                    :bc-id="businessCaseDetail.id"
                    :title="`${businessCaseDetail.name} ${businessCaseDetail.surname}`"
                    :full-name="`${businessCaseDetail.name} ${businessCaseDetail.surname}`"
                    :email="businessCaseDetail.email"
                    :phone="businessCaseDetail.phone_number"
                    :status="businessCaseDetail.status"
                    :notes="businessCaseNotes"
                    @add-new-business-case-note-success="
                        fetchBusinessCaseDetail
                    "
                />
                <!-- Right side -->
                <div class="space-y-6">
                    <ul class="menu menu-horizontal bg-base-200 gap-3">
                        <li>
                            <button
                                :class="{active: selectedTab === 'detail'}"
                                @click="selectedTab = 'detail'"
                            >
                                Prehľad
                            </button>
                        </li>
                        <!-- <li>
                        <NuxtLink to="/business-cases/single/travelers"
                            >Cestovatelia</NuxtLink
                        >
                    </li>
                    <li>
                        <NuxtLink to="/business-cases/single/vacations"
                            >Dovolenky</NuxtLink
                        >
                    </li> -->
                        <li>
                            <button
                                :class="{active: selectedTab === 'attatchment'}"
                                @click="selectedTab = 'attatchment'"
                            >
                                Prílohy
                            </button>
                        </li>
                    </ul>

                    <template v-if="selectedTab === 'detail'">
                        <BusinessCasesActivitiesList
                            :bc-id="businessCaseDetail.id"
                        />

                        <div
                            v-if="
                                tailoredVacationSubmisionDetails !== undefined
                            "
                            class="grid grid-cols-2 gap-6"
                        >
                            <div class="card bg-base-100 card-bordered">
                                <div class="card-body gap-0">
                                    <div
                                        class="text-md font-semibold text-gray-600 gap-0 flex justify-between"
                                    >
                                        <span>Destinácia a Transport</span>
                                        <button
                                            class="btn btn-ghost btn-sm px-2"
                                            @click="
                                                openEditModal('destination')
                                            "
                                        >
                                            <Icon
                                                icon="tabler:edit"
                                                class="w-5 h-5 text-primary"
                                            />
                                        </button>
                                    </div>
                                    <div class="mt-4 flex items-center gap-3">
                                        <div
                                            class="bg-primary bg-opacity-5 h-[40px] w-[40px] rounded-[6px] padding-[6px] flex items-center justify-center"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="24"
                                                height="24"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <path
                                                    d="M6.59101 5.16559L6.59103 5.16556C8.02577 3.73083 9.97168 2.9248 12.0007 2.9248C14.0297 2.9248 15.9756 3.73083 17.4104 5.16556C18.8451 6.6003 19.6511 8.54621 19.6511 10.5752C19.6511 12.6043 18.8451 14.5502 17.4104 15.9849L12.0007 21.3946L6.59103 15.9849L6.59101 15.9849C5.88056 15.2745 5.31699 14.4311 4.93249 13.5029C4.548 12.5747 4.3501 11.5799 4.3501 10.5752C4.3501 9.57055 4.548 8.57572 4.93249 7.64752C5.31699 6.71933 5.88056 5.87597 6.59101 5.16559Z"
                                                    stroke="#7367F0"
                                                    style="
                                                        stroke: #7367f0;
                                                        stroke: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                />
                                                <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M12.0006 12.9748C12.6371 12.9748 13.2476 12.7219 13.6976 12.2719C14.1477 11.8218 14.4006 11.2113 14.4006 10.5748C14.4006 9.93829 14.1477 9.32784 13.6976 8.87775C13.2476 8.42766 12.6371 8.1748 12.0006 8.1748C11.3641 8.1748 10.7536 8.42766 10.3035 8.87775C9.85344 9.32784 9.60059 9.93829 9.60059 10.5748C9.60059 11.2113 9.85344 11.8218 10.3035 12.2719C10.7536 12.7219 11.3641 12.9748 12.0006 12.9748Z"
                                                    stroke="#7367F0"
                                                    style="
                                                        stroke: #7367f0;
                                                        stroke: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                />
                                            </svg>
                                        </div>
                                        <div
                                            class="flex items-center text-sm text-gray-500 w-full"
                                        >
                                            {{
                                                tailoredVacationSubmisionDetails.destination
                                            }}
                                        </div>
                                    </div>
                                    <div class="mt-4 flex items-center gap-3">
                                        <div
                                            class="bg-primary bg-opacity-5 h-[40px] w-[40px] rounded-[6px] padding-[6px] bg-[#EA545529] bg-opacity-10 h-12 w-14 flex items-center justify-center"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="24"
                                                height="25"
                                                viewBox="0 0 24 25"
                                                fill="none"
                                            >
                                                <path
                                                    fill-rule="evenodd"
                                                    clip-rule="evenodd"
                                                    d="M14.6388 10.7577L19.4684 9.46358C20.5353 9.17769 21.632 9.81086 21.9179 10.8778C22.2038 11.9447 21.5706 13.0414 20.5037 13.3273L6.01481 17.2096L1.56411 12.1905L4.46189 11.414L6.91138 12.8282L9.80916 12.0518L6.06557 5.80793L8.96335 5.03147L14.6388 10.7577Z"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M3 21.5H21"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <div
                                            class="flex items-center justify-between w-full"
                                        >
                                            <div>
                                                <p
                                                    class="text-sm text-gray-500"
                                                >
                                                    {{
                                                        transportTypeMapping[
                                                            tailoredVacationSubmisionDetails.transport as keyof typeof transportTypeMapping
                                                        ].text
                                                    }}
                                                </p>
                                                <span
                                                    class="text-sm text-gray-400"
                                                    >{{
                                                        selectedAirport.join(
                                                            ',',
                                                        )
                                                    }}</span
                                                >
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="card bg-base-100 card-bordered">
                                <div class="card-body gap-0">
                                    <div
                                        class="text-md font-semibold text-gray-600 gap-0 flex justify-between"
                                    >
                                        <span>Cestujúci</span>
                                        <button
                                            class="btn btn-ghost btn-sm px-2"
                                            @click="openEditModal('travelers')"
                                        >
                                            <Icon
                                                icon="tabler:edit"
                                                class="w-5 h-5 text-primary"
                                            />
                                        </button>
                                    </div>
                                    <div class="mt-4 flex items-center gap-3">
                                        <div
                                            class="bg-primary bg-opacity-5 h-[40px] w-[40px] rounded-[6px] padding-[6px] bg-opacity-5 h-12 w-14 flex items-center justify-center"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="24"
                                                height="24"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <circle
                                                    cx="12"
                                                    cy="7"
                                                    r="4"
                                                    stroke="#7367F0"
                                                    style="
                                                        stroke: #7367f0;
                                                        stroke: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M6 21V19C6 16.7909 7.79086 15 10 15H14C16.2091 15 18 16.7909 18 19V21"
                                                    stroke="#7367F0"
                                                    style="
                                                        stroke: #7367f0;
                                                        stroke: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <div
                                            class="flex items-center justify-between w-full"
                                        >
                                            <p class="text-sm text-gray-500">
                                                Dospelí
                                            </p>
                                            <p
                                                class="font-semibold text-primary text-end text-sm"
                                            >
                                                {{
                                                    tailoredVacationSubmisionDetails.travelers?.split(
                                                        '+',
                                                    )?.[0]
                                                }}
                                            </p>
                                        </div>
                                    </div>
                                    <div class="mt-4 flex items-center gap-3">
                                        <div
                                            class="bg-primary bg-opacity-5 h-[40px] w-[40px] rounded-[6px] padding-[6px] bg-[#EA5455] bg-opacity-10 h-12 w-14 flex items-center justify-center"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="24"
                                                height="25"
                                                viewBox="0 0 24 25"
                                                fill="none"
                                            >
                                                <circle
                                                    cx="12"
                                                    cy="12.5"
                                                    r="9"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M8.99988 10.5H9.00988"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M14.9999 10.5H15.0099"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M9.5 15.5C10.1583 16.1719 11.0594 16.5505 12 16.5505C12.9406 16.5505 13.8417 16.1719 14.5 15.5"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M12 3.5C10.8954 3.5 10 4.39543 10 5.5C10 6.60457 10.8954 7.5 12 7.5"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <div
                                            class="flex items-center justify-between w-full"
                                        >
                                            <div>
                                                <p
                                                    class="text-sm text-gray-500"
                                                >
                                                    Deti
                                                </p>
                                                <span
                                                    class="text-sm text-gray-400"
                                                    >Vek detí:
                                                    {{
                                                        tailoredVacationSubmisionDetails.travelers.substring(
                                                            tailoredVacationSubmisionDetails.travelers.indexOf(
                                                                '(',
                                                            ) + 1,
                                                            tailoredVacationSubmisionDetails.travelers.lastIndexOf(
                                                                ')',
                                                            ),
                                                        )
                                                    }}</span
                                                >
                                            </div>
                                            <p
                                                class="font-semibold text-info text-end text-red-600 text-sm"
                                            >
                                                {{
                                                    tailoredVacationSubmisionDetails.travelers.substring(
                                                        tailoredVacationSubmisionDetails.travelers.indexOf(
                                                            '+',
                                                        ) + 1,
                                                        tailoredVacationSubmisionDetails.travelers.lastIndexOf(
                                                            ' ',
                                                        ),
                                                    )
                                                }}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="card bg-base-100 card-bordered">
                                <div class="card-body gap-0">
                                    <div
                                        class="text-md font-semibold text-gray-600 gap-0 flex justify-between"
                                    >
                                        <span>Rozpočet a termíny</span>
                                        <button
                                            class="btn btn-ghost btn-sm px-2"
                                            @click="openEditModal('date')"
                                        >
                                            <Icon
                                                icon="tabler:edit"
                                                class="w-5 h-5 text-primary"
                                            />
                                        </button>
                                    </div>
                                    <div class="mt-4 flex items-center gap-3">
                                        <div
                                            class="bg-primary bg-opacity-5 h-[40px] w-[40px] rounded-[6px] padding-[6px] bg-[#7367F0] bg-opacity-5 h-12 w-14 flex items-center justify-center"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="24"
                                                height="24"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <path
                                                    d="M17.2001 7C14.8445 4.30738 11.0679 4.33735 8.74393 7.06712C6.41999 9.79689 6.41999 14.2031 8.74393 16.9329C11.0679 19.6627 14.8445 19.6926 17.2001 17"
                                                    stroke="#7367F0"
                                                    style="
                                                        stroke: #7367f0;
                                                        stroke: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M17.2001 7C14.8445 4.30738 11.0679 4.33735 8.74393 7.06712C6.41999 9.79689 6.41999 14.2031 8.74393 16.9329C11.0679 19.6627 14.8445 19.6926 17.2001 17"
                                                    stroke="#7367F0"
                                                    style="
                                                        stroke: #7367f0;
                                                        stroke: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M13 10.75C13.4142 10.75 13.75 10.4142 13.75 10C13.75 9.58579 13.4142 9.25 13 9.25V10.75ZM5 9.25C4.58579 9.25 4.25 9.58579 4.25 10C4.25 10.4142 4.58579 10.75 5 10.75V9.25ZM5 13.25C4.58579 13.25 4.25 13.5858 4.25 14C4.25 14.4142 4.58579 14.75 5 14.75V13.25ZM13 14.75C13.4142 14.75 13.75 14.4142 13.75 14C13.75 13.5858 13.4142 13.25 13 13.25V14.75ZM13 9.25H5V10.75H13V9.25ZM5 14.75H13V13.25H5V14.75Z"
                                                    fill="#7367F0"
                                                    style="
                                                        fill: #7367f0;
                                                        fill: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        fill-opacity: 1;
                                                    "
                                                />
                                                <path
                                                    d="M13 10.75C13.4142 10.75 13.75 10.4142 13.75 10C13.75 9.58579 13.4142 9.25 13 9.25V10.75ZM5 9.25C4.58579 9.25 4.25 9.58579 4.25 10C4.25 10.4142 4.58579 10.75 5 10.75V9.25ZM5 13.25C4.58579 13.25 4.25 13.5858 4.25 14C4.25 14.4142 4.58579 14.75 5 14.75V13.25ZM13 14.75C13.4142 14.75 13.75 14.4142 13.75 14C13.75 13.5858 13.4142 13.25 13 13.25V14.75ZM13 9.25H5V10.75H13V9.25ZM5 14.75H13V13.25H5V14.75Z"
                                                    fill="#7367F0"
                                                    style="
                                                        fill: #7367f0;
                                                        fill: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        fill-opacity: 1;
                                                    "
                                                />
                                            </svg>
                                        </div>
                                        <div
                                            class="flex items-center justify-between w-full"
                                        >
                                            <p class="text-sm text-gray-500">
                                                Rozpočet
                                            </p>
                                            <p
                                                class="text-sm text-primary text-end"
                                            >
                                                {{
                                                    tailoredVacationSubmisionDetails.max_price
                                                }}
                                                €
                                            </p>
                                        </div>
                                    </div>
                                    <div class="mt-4 flex items-center gap-3">
                                        <div
                                            class="bg-primary bg-opacity-5 h-[40px] w-[40px] rounded-[6px] padding-[6px] bg-[#EA5455] flex items-center justify-center"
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
                                                    y="5"
                                                    width="16"
                                                    height="16"
                                                    rx="2"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M16 3V7"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M8 3V7"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M4 11H20"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <path
                                                    d="M10 16H14"
                                                    stroke="#EA5455"
                                                    style="
                                                        stroke: #ea5455;
                                                        stroke: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <div
                                            class="flex items-center justify-between w-full"
                                        >
                                            <p class="text-sm text-[#EA5455]">
                                                {{
                                                    tailoredVacationSubmisionDetails.dates?.split(
                                                        ',',
                                                    )?.[0]
                                                }}
                                            </p>
                                            <p
                                                class="text-sm text-gray-500 text-end"
                                            >
                                                {{
                                                    tailoredVacationSubmisionDetails.dates?.split(
                                                        ',',
                                                    )?.[1] ?? ''
                                                }}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="card bg-base-100 card-bordered">
                                <div class="card-body gap-0">
                                    <div
                                        class="text-md font-semibold text-gray-600 gap-0 flex justify-between"
                                    >
                                        <span
                                            >Ubytovanie
                                            <button
                                                v-for="item in Array.from(
                                                    {
                                                        length: tailoredVacationSubmisionDetails.min_stars,
                                                    },
                                                    (_, i) => i + 1,
                                                )"
                                                :key="item"
                                            >
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                >
                                                    <path
                                                        fill-rule="evenodd"
                                                        clip-rule="evenodd"
                                                        d="M12.4739 19.4866C12.1824 19.333 11.834 19.3329 11.5423 19.4862L6.65262 22.057C5.91898 22.4427 5.06151 21.8197 5.20165 21.0028L6.13575 15.5575C6.19144 15.2328 6.08369 14.9016 5.84766 14.6718L1.887 10.8165C1.29273 10.2381 1.62033 9.22924 2.44108 9.11029L7.90499 8.31842C8.23085 8.2712 8.51258 8.06659 8.6583 7.77132L11.1034 2.81701C11.4702 2.07376 12.53 2.07376 12.8968 2.81701L15.3419 7.77133C15.4876 8.06659 15.7694 8.2712 16.0952 8.31842L21.5591 9.11029C22.3799 9.22924 22.7075 10.2381 22.1132 10.8165L18.1526 14.6718C17.9165 14.9016 17.8088 15.2328 17.8645 15.5575L18.7982 21.0005C18.9384 21.8178 18.08 22.4408 17.3464 22.0542L12.4739 19.4866Z"
                                                        fill="#FFBE00"
                                                        style="
                                                            fill: #ffbe00;
                                                            fill: color(
                                                                display-p3 1
                                                                    0.7451 0
                                                            );
                                                            fill-opacity: 1;
                                                        "
                                                    />
                                                </svg>
                                            </button>
                                        </span>
                                        <button
                                            class="btn btn-ghost btn-sm px-2"
                                            @click="openEditModal('room')"
                                        >
                                            <Icon
                                                icon="tabler:edit"
                                                class="w-5 h-5 text-primary"
                                            />
                                        </button>
                                    </div>
                                    <div class="mt-4 flex items-center gap-3">
                                        <div
                                            class="bg-[#EA5455] bg-opacity-5 h-[40px] w-[40px] rounded-[6px] padding-[6px] flex items-center justify-center"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="24"
                                                height="24"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <path
                                                    d="M7 9V3C7 2.71667 7.096 2.47934 7.288 2.288C7.48 2.09667 7.71733 2.00067 8 2C8.28267 1.99934 8.52033 2.09534 8.713 2.288C8.90567 2.48067 9.00133 2.718 9 3V9H10V3C10 2.71667 10.096 2.47934 10.288 2.288C10.48 2.09667 10.7173 2.00067 11 2C11.2827 1.99934 11.5203 2.09534 11.713 2.288C11.9057 2.48067 12.0013 2.718 12 3V9C12 9.93334 11.7127 10.75 11.138 11.45C10.5633 12.15 9.85067 12.6167 9 12.85V21C9 21.2833 8.904 21.521 8.712 21.713C8.52 21.905 8.28267 22.0007 8 22C7.71733 21.9993 7.48 21.9033 7.288 21.712C7.096 21.5207 7 21.2833 7 21V12.85C6.15 12.6167 5.43767 12.15 4.863 11.45C4.28833 10.75 4.00067 9.93334 4 9V3C4 2.71667 4.096 2.47934 4.288 2.288C4.48 2.09667 4.71733 2.00067 5 2C5.28267 1.99934 5.52033 2.09534 5.713 2.288C5.90567 2.48067 6.00133 2.718 6 3V9H7ZM17 14H15C14.7167 14 14.4793 13.904 14.288 13.712C14.0967 13.52 14.0007 13.2827 14 13V7C14 5.83334 14.4293 4.70834 15.288 3.625C16.1467 2.54167 17.034 2 17.95 2C18.25 2 18.5 2.11667 18.7 2.35C18.9 2.58334 19 2.85834 19 3.175V21C19 21.2833 18.904 21.521 18.712 21.713C18.52 21.905 18.2827 22.0007 18 22C17.7173 21.9993 17.48 21.9033 17.288 21.712C17.096 21.5207 17 21.2833 17 21V14Z"
                                                    fill="#EA5455"
                                                    style="
                                                        fill: #ea5455;
                                                        fill: color(
                                                            display-p3 0.9176
                                                                0.3294 0.3333
                                                        );
                                                        fill-opacity: 1;
                                                    "
                                                />
                                            </svg>
                                        </div>
                                        <div
                                            class="flex items-center text-sm text-gray-500 w-full"
                                        >
                                            {{
                                                tailoredVacationSubmisionDetails.meal
                                            }}
                                        </div>
                                    </div>
                                    <div class="mt-4 flex items-center gap-3">
                                        <div
                                            class="bg-primary bg-opacity-5 h-[40px] w-[40px] rounded-[6px] padding-[6px] bg-opacity-10 h-12 w-14 flex items-center justify-center"
                                        >
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="24"
                                                height="24"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <path
                                                    d="M3.75 7C3.75 6.58579 3.41421 6.25 3 6.25C2.58579 6.25 2.25 6.58579 2.25 7H3.75ZM2.25 18C2.25 18.4142 2.58579 18.75 3 18.75C3.41421 18.75 3.75 18.4142 3.75 18H2.25ZM3 13.25C2.58579 13.25 2.25 13.5858 2.25 14C2.25 14.4142 2.58579 14.75 3 14.75V13.25ZM21 14.75C21.4142 14.75 21.75 14.4142 21.75 14C21.75 13.5858 21.4142 13.25 21 13.25V14.75ZM20.25 18C20.25 18.4142 20.5858 18.75 21 18.75C21.4142 18.75 21.75 18.4142 21.75 18H20.25ZM11 8V7.25C10.5858 7.25 10.25 7.58579 10.25 8H11ZM10.25 14C10.25 14.4142 10.5858 14.75 11 14.75C11.4142 14.75 11.75 14.4142 11.75 14H10.25ZM2.25 7V18H3.75V7H2.25ZM3 14.75H21V13.25H3V14.75ZM21.75 18V10H20.25V18H21.75ZM21.75 10C21.75 8.48122 20.5188 7.25 19 7.25V8.75C19.6904 8.75 20.25 9.30964 20.25 10H21.75ZM19 7.25H11V8.75H19V7.25ZM10.25 8V14H11.75V8H10.25Z"
                                                    fill="#7367F0"
                                                    style="
                                                        fill: #7367f0;
                                                        fill: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        fill-opacity: 1;
                                                    "
                                                />
                                                <path
                                                    d="M3.75 7C3.75 6.58579 3.41421 6.25 3 6.25C2.58579 6.25 2.25 6.58579 2.25 7H3.75ZM2.25 18C2.25 18.4142 2.58579 18.75 3 18.75C3.41421 18.75 3.75 18.4142 3.75 18H2.25ZM3 13.25C2.58579 13.25 2.25 13.5858 2.25 14C2.25 14.4142 2.58579 14.75 3 14.75V13.25ZM21 14.75C21.4142 14.75 21.75 14.4142 21.75 14C21.75 13.5858 21.4142 13.25 21 13.25V14.75ZM20.25 18C20.25 18.4142 20.5858 18.75 21 18.75C21.4142 18.75 21.75 18.4142 21.75 18H20.25ZM11 8V7.25C10.5858 7.25 10.25 7.58579 10.25 8H11ZM10.25 14C10.25 14.4142 10.5858 14.75 11 14.75C11.4142 14.75 11.75 14.4142 11.75 14H10.25ZM2.25 7V18H3.75V7H2.25ZM3 14.75H21V13.25H3V14.75ZM21.75 18V10H20.25V18H21.75ZM21.75 10C21.75 8.48122 20.5188 7.25 19 7.25V8.75C19.6904 8.75 20.25 9.30964 20.25 10H21.75ZM19 7.25H11V8.75H19V7.25ZM10.25 8V14H11.75V8H10.25Z"
                                                    fill="#7367F0"
                                                    style="
                                                        fill: #7367f0;
                                                        fill: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        fill-opacity: 1;
                                                    "
                                                />
                                                <circle
                                                    cx="7"
                                                    cy="10"
                                                    r="1"
                                                    stroke="#7367F0"
                                                    style="
                                                        stroke: #7367f0;
                                                        stroke: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                                <circle
                                                    cx="7"
                                                    cy="10"
                                                    r="1"
                                                    stroke="#7367F0"
                                                    style="
                                                        stroke: #7367f0;
                                                        stroke: color(
                                                            display-p3 0.451
                                                                0.4039 0.9412
                                                        );
                                                        stroke-opacity: 1;
                                                    "
                                                    stroke-width="1.5"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <div
                                            class="flex items-center justify-between w-full"
                                        >
                                            <div>
                                                <p
                                                    class="text-sm text-gray-500"
                                                >
                                                    {{
                                                        tailoredVacationSubmisionDetails.room
                                                    }}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </template>

                    <template v-if="selectedTab === 'attatchment'">
                        <BusinessCasesAttachments
                            :bc-id="businessCaseDetail.id"
                        />
                    </template>

                    <!-- <BusinessCasesEmailLog /> -->
                    <dialog id="edit-bc-info-modal" class="modal">
                        <div class="modal-box w-11/12 max-4xl px-14 py-10">
                            <div class="space-y-3 text-sm font-normal">
                                <!-- Activity type selection -->
                                <div class="form-control w-full gap-4">
                                    <div
                                        v-if="
                                            selectUpdatedCard === 'destination'
                                        "
                                        class="flex flex-col gap-2 text-gray-500"
                                    >
                                        Destinácia alebo hotel
                                        <input
                                            v-model="destinationOrHotel"
                                            class="input input-bordered"
                                        />
                                    </div>
                                    <div
                                        v-if="
                                            selectUpdatedCard === 'destination'
                                        "
                                        class="flex flex-col gap-2 text-gray-500"
                                    >
                                        Doprava
                                        <div class="flex flex-row gap-4">
                                            <div
                                                v-for="transport in transportOptions"
                                                :key="transport"
                                                class="flex flex-row gap-2"
                                            >
                                                <input
                                                    v-model="selectedTransport"
                                                    :checked="
                                                        selectedTransport ===
                                                        transport
                                                    "
                                                    type="radio"
                                                    :value="transport"
                                                    :name="transport"
                                                    class="radio w-[20px] h-[20px] bg-white checked:bg-[#7367F0]"
                                                />
                                                <div class="text-gray-500">
                                                    {{
                                                        getTransportTypeLabel(
                                                            transport,
                                                        )
                                                    }}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div
                                        v-if="
                                            selectedTransport === 'plane' &&
                                            selectUpdatedCard === 'destination'
                                        "
                                        class="flex flex-col gap-2 text-gray-500"
                                    >
                                        Letisko
                                        <details class="dropdown">
                                            <summary
                                                class="input input-bordered flex items-center text-sm w-full"
                                            >
                                                {{ selectedAirport.join(',') }}
                                            </summary>
                                            <ul
                                                class="menu dropdown-content bg-base-100 rounded-box z-30 w-52 p-2 shadow-sm"
                                            >
                                                <li
                                                    v-for="airport in airportOptions"
                                                    :key="airport"
                                                    :class="[
                                                        'mb-1 rounded-[6px]',
                                                        selectedAirport.includes(
                                                            airport,
                                                        )
                                                            ? 'bg-[#7367F0] text-white'
                                                            : '',
                                                    ]"
                                                    @click="
                                                        onClickAirport(airport)
                                                    "
                                                >
                                                    <a>{{ airport }}</a>
                                                </li>
                                            </ul>
                                        </details>
                                    </div>
                                    <div
                                        v-if="
                                            selectedTransport === 'bus' &&
                                            selectUpdatedCard === 'destination'
                                        "
                                        class="flex flex-col gap-2 text-gray-500"
                                    >
                                        Napíšte preferované mesto odjazdu
                                        <input
                                            v-model="busStop"
                                            class="input input-bordered"
                                        />
                                    </div>

                                    <div
                                        v-if="selectUpdatedCard === 'travelers'"
                                        class="flex flex-row gap-2"
                                    >
                                        <div
                                            class="flex flex-row gap-2 flex-0.5"
                                        >
                                            <div
                                                class="flex flex-col gap-2 text-gray-500 w-[80px]"
                                            >
                                                Dospelí
                                                <select
                                                    v-model="adults"
                                                    class="select select-bordered w-full"
                                                >
                                                    <option
                                                        v-for="option in adultChildrenOptions"
                                                        :key="option"
                                                        :value="option"
                                                    >
                                                        {{ option }}
                                                    </option>
                                                </select>
                                            </div>

                                            <div
                                                class="flex flex-col gap-2 text-gray-500 w-[80px]"
                                            >
                                                Deti
                                                <select
                                                    v-model="children"
                                                    class="select select-bordered w-full"
                                                >
                                                    <option
                                                        v-for="option in adultChildrenOptions"
                                                        :key="option"
                                                        :value="option"
                                                    >
                                                        {{ option }}
                                                    </option>
                                                </select>
                                            </div>
                                        </div>

                                        <div
                                            class="flex flex-col gap-2 text-gray-500 flex-1"
                                        >
                                            Veky detí
                                            <input
                                                v-model="childrenAge"
                                                class="input input-bordered"
                                                placeholder="Oddeľujte čiarkou (,)"
                                            />
                                        </div>
                                    </div>
                                    <div
                                        v-if="selectUpdatedCard === 'date'"
                                        class="flex flex-row gap-2"
                                    >
                                        <div
                                            class="flex flex-col gap-2 text-gray-500 flex-1"
                                        >
                                            Termíny a dĺžka (počet nocí)
                                            <div class="flex flex-row gap-2">
                                                <input
                                                    v-model="startDate"
                                                    type="date"
                                                    class="input input-bordered flex-1"
                                                />
                                                <input
                                                    v-model="endDate"
                                                    type="date"
                                                    class="input input-bordered flex-1"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        v-if="selectUpdatedCard === 'date'"
                                        class="flex flex-row gap-2"
                                    >
                                        <div
                                            class="flex flex-col gap-2 text-gray-500 flex-1"
                                        >
                                            Počet nocí od:
                                            <input
                                                v-model="nightFrom"
                                                class="input input-bordered"
                                            />
                                        </div>

                                        <div
                                            class="flex flex-col gap-2 text-gray-500 flex-1"
                                        >
                                            Počet nocí do:
                                            <input
                                                v-model="nightTo"
                                                class="input input-bordered"
                                            />
                                        </div>
                                    </div>
                                    <div
                                        v-if="selectUpdatedCard === 'date'"
                                        class="flex flex-col gap-2 text-gray-500"
                                    >
                                        Maximálna celková cena
                                        <input
                                            v-model="maxiumTotalPrice"
                                            class="input input-bordered"
                                        />
                                    </div>

                                    <div
                                        v-if="selectUpdatedCard === 'room'"
                                        class="flex flex-col gap-2 text-gray-500"
                                    >
                                        Minimálna úroveň hotela
                                        <div class="flex flex-row gap-1">
                                            <button
                                                v-for="item in Array.from(
                                                    {length: 5},
                                                    (_, i) => i + 1,
                                                )"
                                                :key="item"
                                                @click="selectedStar = item"
                                            >
                                                <svg
                                                    v-if="item <= selectedStar"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                >
                                                    <path
                                                        fill-rule="evenodd"
                                                        clip-rule="evenodd"
                                                        d="M12.4739 19.4866C12.1824 19.333 11.834 19.3329 11.5423 19.4862L6.65262 22.057C5.91898 22.4427 5.06151 21.8197 5.20165 21.0028L6.13575 15.5575C6.19144 15.2328 6.08369 14.9016 5.84766 14.6718L1.887 10.8165C1.29273 10.2381 1.62033 9.22924 2.44108 9.11029L7.90499 8.31842C8.23085 8.2712 8.51258 8.06659 8.6583 7.77132L11.1034 2.81701C11.4702 2.07376 12.53 2.07376 12.8968 2.81701L15.3419 7.77133C15.4876 8.06659 15.7694 8.2712 16.0952 8.31842L21.5591 9.11029C22.3799 9.22924 22.7075 10.2381 22.1132 10.8165L18.1526 14.6718C17.9165 14.9016 17.8088 15.2328 17.8645 15.5575L18.7982 21.0005C18.9384 21.8178 18.08 22.4408 17.3464 22.0542L12.4739 19.4866Z"
                                                        fill="#FFBE00"
                                                        style="
                                                            fill: #ffbe00;
                                                            fill: color(
                                                                display-p3 1
                                                                    0.7451 0
                                                            );
                                                            fill-opacity: 1;
                                                        "
                                                    />
                                                </svg>
                                                <svg
                                                    v-if="item > selectedStar"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                >
                                                    <path
                                                        fill-rule="evenodd"
                                                        clip-rule="evenodd"
                                                        d="M11.9998 17.75L5.82784 20.995L7.00684 14.122L2.00684 9.25495L8.90684 8.25495L11.9928 2.00195L15.0788 8.25495L21.9788 9.25495L16.9788 14.122L18.1578 20.995L11.9998 17.75Z"
                                                        stroke="#D1D5DB"
                                                        style="
                                                            stroke: #d1d5db;
                                                            stroke: color(
                                                                display-p3
                                                                    0.8196
                                                                    0.8353
                                                                    0.8588
                                                            );
                                                            stroke-opacity: 1;
                                                        "
                                                        stroke-width="1.5"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                    <div
                                        v-if="selectUpdatedCard === 'room'"
                                        class="flex flex-col gap-2 text-gray-500"
                                    >
                                        Preferovaný typ izby
                                        <details class="dropdown">
                                            <summary
                                                class="input input-bordered flex items-center text-sm w-full"
                                            >
                                                {{ selectedRoomType.join(',') }}
                                            </summary>
                                            <ul
                                                class="menu dropdown-content bg-base-100 rounded-box z-30 w-52 p-2 shadow-sm"
                                            >
                                                <li
                                                    v-for="roomType in roomTypeOptions"
                                                    :key="roomType"
                                                    :class="[
                                                        'mb-1 rounded-[6px]',
                                                        selectedRoomType.includes(
                                                            roomType,
                                                        )
                                                            ? 'bg-[#7367F0] text-white'
                                                            : '',
                                                    ]"
                                                    @click="
                                                        onClickRoomType(
                                                            roomType,
                                                        )
                                                    "
                                                >
                                                    <a>{{ roomType }}</a>
                                                </li>
                                            </ul>
                                        </details>
                                    </div>

                                    <div
                                        v-if="selectUpdatedCard === 'room'"
                                        class="flex flex-col gap-2 text-gray-500"
                                    >
                                        Strava
                                        <details class="dropdown">
                                            <summary
                                                class="input input-bordered flex items-center text-sm w-full"
                                            >
                                                {{
                                                    selectedMealTypes.join(',')
                                                }}
                                            </summary>
                                            <ul
                                                class="menu dropdown-content bg-base-100 rounded-box z-30 w-52 p-2 shadow-sm"
                                            >
                                                <li
                                                    v-for="meal in dietOptions"
                                                    :key="meal"
                                                    :class="[
                                                        'mb-1 rounded-[6px]',
                                                        selectedMealTypes.includes(
                                                            meal,
                                                        )
                                                            ? 'bg-[#7367F0] text-white'
                                                            : '',
                                                    ]"
                                                    @click="
                                                        onClickMealType(meal)
                                                    "
                                                >
                                                    <a>{{ meal }}</a>
                                                </li>
                                            </ul>
                                        </details>
                                    </div>
                                </div>
                                <div class="modal-action pt-4">
                                    <button
                                        class="btn btn-primary"
                                        @click="onUpdate"
                                    >
                                        Uložiť
                                    </button>
                                    <form method="dialog">
                                        <button
                                            class="btn"
                                            @click="closeEditModal"
                                        >
                                            Zrušiť
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </dialog>
                </div>
            </div>
        </template>
    </div>
</template>
<script lang="ts" setup>
import {toast} from '@steveyuowo/vue-hot-toast';
import {onMounted} from 'vue';
import {transportTypeMapping} from '~/types/client/business-cases';
const slug = useRoute().params.slug;
const businessCaseDetail = ref();
const tailoredVacationSubmisionDetails = ref();
const businessCaseNotes = ref();
const selectedTab = ref<'detail' | 'attatchment'>('detail');
const transportOptions = ['plane', 'bus', 'car', 'train'];
const adultChildrenOptions = Array.from({length: 11}, (_, i) => i);
const getTransportTypeLabel = (transport: string) => {
    switch (transport) {
        case 'plane':
            return 'Letecká';
        case 'bus':
            return 'Autobusová';
        case 'car':
            return 'Vlastná';
        case 'train':
            return 'Vlaková';
        default:
            return '';
    }
};
const dietOptions = [
    'Nezáleží',
    'Bez stravy',
    'Raňajky',
    'Obed',
    'Večera',
    'Polpenzia',
    'Polpenzia s nápojmi',
    'Plná penzia',
    'Plná penzia s nápojmi',
    'Light all inclusive',
    'All inclusive',
    'All inclusive premium',
    'Ultra all inclusive',
];
const roomTypeOptions = [
    'Nezáleží',
    'Štandardná izba',
    'Izba s výhľadom na more',
    'Rodinná izba',
    'Apartmán',
    'Vila',
    'Suita',
];
const airportOptions = [
    'Bratislava',
    'Košice',
    'Poprad',
    'Piešťany',
    'Sliač',
    'Žilina',
    'Viedeň',
    'Ostrava',
    'Brno',
    'Budapešť',
    'Katovice',
    'Krakov',
    'Debrecín',
    'Mníchov',
    'Pardubice',
    'Praha',
    'Varšava',
    'Řešov',
];
const onClickAirport = (airport: string) => {
    const isIncluded = selectedAirport.value.includes(airport);
    if (isIncluded) {
        selectedAirport.value = selectedAirport.value.filter(
            v => v !== airport,
        );
    } else {
        selectedAirport.value.push(airport);
    }
};

const onClickMealType = (meal: string) => {
    const isIncluded = selectedMealTypes.value.includes(meal);
    if (isIncluded) {
        selectedMealTypes.value = selectedMealTypes.value.filter(
            v => v !== meal,
        );
    } else {
        selectedMealTypes.value.push(meal);
    }
};

const onClickRoomType = (room: string) => {
    const isIncluded = selectedRoomType.value.includes(room);
    if (isIncluded) {
        selectedRoomType.value = selectedRoomType.value.filter(v => v !== room);
    } else {
        selectedRoomType.value.push(room);
    }
};

const openEditModal = (type: 'destination' | 'travelers' | 'date' | 'room') => {
    selectUpdatedCard.value = type;
    const modal = document.getElementById('edit-bc-info-modal') as any;
    modal?.showModal();
};

const closeEditModal = () => {
    const modal = document.getElementById('edit-bc-info-modal') as any;
    modal?.close();
};

// API calls
const fetchBusinessCaseDetail = async () => {
    // @eslint-ignore-next-line - need to re-type this response
    const response = (await $fetch(`/api/business-cases/${slug}`)) as any;
    businessCaseDetail.value = response;
    if (response.tailoredVacationsSubmission.length > 0) {
        tailoredVacationSubmisionDetails.value =
            response.TAILORED_VACATIONS_SUBMISSION?.[
                response.TAILORED_VACATIONS_SUBMISSION.length - 1
            ];
    }
    if (response.businessCaseNotes.length > 0) {
        businessCaseNotes.value = response.businessCaseNotes;
    }
    destinationOrHotel.value = businessCaseDetail.value.city ?? '';

    if (tailoredVacationSubmisionDetails.value) {
        const vacationSubmission = tailoredVacationSubmisionDetails.value;

        selectedTransport.value = vacationSubmission.transport ?? '';
        selectedAirport.value = vacationSubmission.airport?.split(',') ?? [];
        selectedMealTypes.value = vacationSubmission.meal?.split(',') ?? [];
        selectedRoomType.value = vacationSubmission.room?.split(',') ?? [];
        maxiumTotalPrice.value = vacationSubmission.max_price ?? '';
        busStop.value = vacationSubmission.bus_stop ?? '';
        startDate.value =
            parseDateRange(vacationSubmission.dates ?? '')[0]
                ?.replaceAll('.', '-')
                ?.split('-')
                ?.reverse()
                ?.join('-') ?? '';

        endDate.value =
            parseDateRange(vacationSubmission.dates ?? '')[1]
                ?.replaceAll('.', '-')
                ?.split('-')
                ?.reverse()
                ?.join('-') ?? '';
        nightFrom.value = parseDateRange(vacationSubmission.dates ?? '')[2];
        nightTo.value = parseDateRange(vacationSubmission.dates ?? '')[3];
        adults.value =
            parseString(vacationSubmission.travelers ?? '')[0] ?? '1';
        children.value =
            parseString(vacationSubmission.travelers ?? '')[1] ?? '1';
        childrenAge.value =
            parseString(vacationSubmission.travelers ?? '')[2] ?? '';
        selectedStar.value = vacationSubmission.min_stars ?? 0;
    }
};

const destinationOrHotel = ref<string>('');
const selectedTransport = ref<string>(transportOptions[0]);
const selectedAirport = ref<string[]>([]);
const selectedMealTypes = ref<string[]>([]);
const selectedRoomType = ref<string[]>([]);
const maxiumTotalPrice = ref<string>('');
const startDate = ref<string>('');
const endDate = ref<string>('');
const nightFrom = ref<string>('');
const nightTo = ref<string>('');
const adults = ref<string>('1');
const children = ref<string>('1');
const childrenAge = ref<string>('');
const busStop = ref<string>('');
const selectedStar = ref<number>(0);

const selectUpdatedCard = ref<'destination' | 'travelers' | 'date' | 'room'>(
    'destination',
);

const parseDateRange = (
    dateRange: string,
): [string, string, string, string] => {
    if (dateRange.includes(',')) {
        const [dates, nights] = dateRange.split(', ');
        const [startDate, endDate] = dates.split(' - ');
        const [nightFrom, nightTo] = nights.split(' ')[0].split('-');
        return [startDate, endDate, nightFrom, nightTo];
    }
    const [startDate, endDate] = dateRange.split(' - ');
    return [startDate, endDate, '0', '0'];
};

const parseString = (input: string): string[] => {
    if (input.includes('(') && input.includes(')')) {
        const regex = /(\d+)\+(\d+)\s\((.*)\)/;
        const match = input.match(regex);
        if (match) {
            return [match[1], match[2], match[3]];
        }
    }
    return input.split('+');
};

const formatDate = (date: string) => {
    return date.split('-').reverse().join('.');
};

const onUpdate = async () => {
    try {
        if (tailoredVacationSubmisionDetails.value) {
            const vacationSubmissionId =
                tailoredVacationSubmisionDetails.value.id ?? 0;
            console.log(vacationSubmissionId);
            const tailoredVacationsSubmissionPayload = {
                transport: selectedTransport.value,
                destination: destinationOrHotel.value,
                airport: selectedAirport.value.join(', '),
                bus_stop: busStop.value,
                room: selectedRoomType.value.join(', '),
                meal: selectedMealTypes.value.join(', '),
                max_price: maxiumTotalPrice.value,
                dates: `${formatDate(startDate.value)} - ${formatDate(endDate.value)}${nightFrom.value && nightTo.value ? `, ${nightFrom.value}-${nightTo.value} nocí` : ''}`,
                travelers: `${adults.value}+${children.value}${childrenAge.value ? ` (${childrenAge.value})` : ''}`,
                min_stars: selectedStar.value,
            };
            await $fetch(`/api/tailored-vacations-submission`, {
                method: 'PUT',
                body: {
                    id: vacationSubmissionId,
                    ...tailoredVacationsSubmissionPayload,
                },
            });
            toast.success('Business case updated successfully');
            closeEditModal();
            await fetchBusinessCaseDetail();
        }
    } catch {
        toast.error('Error updating business case');
    }
};

// Life cycle
onMounted(() => {
    fetchBusinessCaseDetail();
});
</script>
