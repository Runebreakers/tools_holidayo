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
                    :initial-note="businessCaseDetail.additional_note"
                    :notes="businessCaseNotes"
                    :note="note"
                    :created-at="businessCaseDetail.created_at"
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
                            <Button 
                                :class="{active: selectedTab === 'travelers'}"
                                @click="selectedTab = 'travelers'"
                            >
                                Cestovatelia
                            </Button>
                        </li> -->
                        <!-- <li>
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
                                            class="bg-primary/5 h-[40px] w-[40px] rounded-[6px] padding-[6px] flex items-center justify-center"
                                        >
                                            <Icon
                                                icon="tabler:map-pin"
                                                class="w-6 h-6 text-primary"
                                            />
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
                                            class="bg-red-500/5 h-[40px] w-[40px] rounded-[6px] padding-[6px] flex items-center justify-center"
                                        >
                                            <Icon
                                                v-if="
                                                    selectedTransport ===
                                                    'plane'
                                                "
                                                icon="tabler:plane-departure"
                                                class="w-6 h-6 text-red-500"
                                            />
                                            <Icon
                                                v-if="
                                                    selectedTransport === 'bus'
                                                "
                                                icon="tabler:bus"
                                                class="w-6 h-6 text-red-500"
                                            />
                                            <Icon
                                                v-if="
                                                    selectedTransport ===
                                                    'train'
                                                "
                                                icon="tabler:train"
                                                class="w-6 h-6 text-red-500"
                                            />
                                            <Icon
                                                v-if="
                                                    selectedTransport === 'car'
                                                "
                                                icon="tabler:car"
                                                class="w-6 h-6 text-red-500"
                                            />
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
                                                    v-if="
                                                        selectedTransport ===
                                                        'plane'
                                                    "
                                                    class="text-sm text-gray-400"
                                                    >{{
                                                        selectedAirport.join(
                                                            ',',
                                                        )
                                                    }}</span
                                                >
                                                <span
                                                    v-if="
                                                        selectedTransport ===
                                                        'bus'
                                                    "
                                                    class="text-sm text-gray-400"
                                                    >{{ busStop }}</span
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
                                            class="bg-primary/5 h-[40px] w-[40px] rounded-[6px] padding-[6px] flex items-center justify-center"
                                        >
                                            <Icon
                                                icon="tabler:user"
                                                class="w-6 h-6 text-primary"
                                            />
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
                                            class="bg-red-500/5 h-[40px] w-[40px] rounded-[6px] padding-[6px] flex items-center justify-center"
                                        >
                                            <Icon
                                                icon="material-symbols:child-care-outline"
                                                class="w-6 h-6 text-red-500"
                                            />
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
                                                        tailoredVacationSubmisionDetails.travelers?.substring(
                                                            tailoredVacationSubmisionDetails.travelers?.indexOf(
                                                                '(',
                                                            ) + 1,
                                                            tailoredVacationSubmisionDetails.travelers?.lastIndexOf(
                                                                ')',
                                                            ),
                                                        )
                                                    }}</span
                                                >
                                            </div>
                                            <p
                                                class="font-semibold text-primary text-end text-sm"
                                            >
                                                {{
                                                    tailoredVacationSubmisionDetails.travelers?.substring(
                                                        tailoredVacationSubmisionDetails.travelers?.indexOf(
                                                            '+',
                                                        ) + 1,
                                                        tailoredVacationSubmisionDetails.travelers?.lastIndexOf(
                                                            '',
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
                                            class="bg-primary/5 h-[40px] w-[40px] rounded-[6px] padding-[6px] flex items-center justify-center"
                                        >
                                            <Icon
                                                icon="tabler:currency-euro"
                                                class="w-6 h-6 text-primary"
                                            />
                                        </div>
                                        <div
                                            class="flex items-center justify-between w-full"
                                        >
                                            <p class="text-sm text-gray-500">
                                                Rozpočet
                                            </p>
                                            <p
                                                class="text-sm text-primary font-medium text-end"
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
                                            class="bg-red-500/5 h-[40px] w-[40px] rounded-[6px] padding-[6px] flex items-center justify-center"
                                        >
                                            <Icon
                                                icon="tabler:calendar"
                                                class="w-6 h-6 text-red-500"
                                            />
                                        </div>
                                        <div
                                            class="flex items-center justify-between w-full"
                                        >
                                            <p class="text-sm text-gray-500">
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
                                        class="text-md flex items-center font-semibold text-gray-600 gap-3 justify-between"
                                    >
                                        <div class="flex gap-2 items-center">
                                            <span> Ubytovanie </span>
                                            <span class="flex items-center">
                                                <Icon
                                                    v-for="item in Array.from(
                                                        {
                                                            length: tailoredVacationSubmisionDetails.min_stars,
                                                        },
                                                        (_, i) => i + 1,
                                                    )"
                                                    :key="item"
                                                    icon="tabler:star-filled"
                                                    class="w-5 h-5 text-yellow-500"
                                                />
                                            </span>
                                        </div>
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
                                            class="bg-primary bg-opacity-5 h-[40px] w-[40px] rounded-[6px] padding-[6px] flex items-center justify-center"
                                        >
                                            <Icon
                                                icon="material-symbols:restaurant-rounded"
                                                class="w-6 h-6 text-primary"
                                            />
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
                                            class="bg-red-500/5 h-[40px] w-[40px] rounded-[6px] padding-[6px] flex items-center justify-center"
                                        >
                                            <Icon
                                                icon="tabler:bed"
                                                class="w-6 h-6 text-red-500"
                                            />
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

                    <template v-if="selectedTab === 'travelers'">
                        <BusinessCasesTravelers
                            :bc-id="businessCaseDetail.id"
                        />
                    </template>

                    <!-- <Add new BC/> -->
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
                                                class="menu dropdown-content bg-base-100 rounded-box z-30 w-full p-2 shadow"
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
                                                class="menu dropdown-content bg-base-100 rounded-box z-30 w-60 p-2 shadow"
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
                                                class="menu dropdown-content bg-base-100 rounded-box z-30 w-full p-2 shadow"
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
const selectedTab = ref<'detail' | 'travelers' | 'attatchment'>('detail');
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

    if (tailoredVacationSubmisionDetails.value) {
        const vacationSubmission = tailoredVacationSubmisionDetails.value;
        destinationOrHotel.value = vacationSubmission.destination ?? '';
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
        note.value = vacationSubmission.message ?? '';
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
const note = ref<string>('');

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
