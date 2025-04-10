<template>
    <div class="drawer drawer-end z-30">
        <input id="my-drawer" type="checkbox" class="drawer-toggle" />
        <div class="drawer-content">
            <!-- Page content here -->
            <label for="my-drawer" class="btn btn-primary drawer-button">
                Nový business case
            </label>
        </div>
        <div class="drawer-side">
            <label
                for="my-drawer"
                class="drawer-overlay"
                @click="emit('bc-modal-close')"
            />
            <ul class="menu bg-base-100 text-base-content min-h-full w-sm">
                <!-- Sidebar content here -->
                <div
                    class="flex flex-col overflow-y-scroll hide-scrollbar gap-4 p-4 pr-1"
                    style="-ms-overflow-style: none; scrollbar-width: none"
                >
                    <div
                        class="flex flex-row justify-between text-xl text-gray-600"
                    >
                        Nový biznis prípad
                        <button
                            class="bg-gray-200 p-2 rounded-[6px]"
                            @click="closeModal"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 18 18"
                                fill="none"
                            >
                                <path
                                    d="M13.5 4.5L4.5 13.5"
                                    stroke="#4B465C"
                                    style="
                                        stroke: #4b465c;
                                        stroke: color(
                                            display-p3 0.2941 0.2745 0.3608
                                        );
                                        stroke-opacity: 1;
                                    "
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                                <path
                                    d="M13.5 4.5L4.5 13.5"
                                    stroke="white"
                                    stroke-opacity="0.2"
                                    style="stroke: white; stroke-opacity: 0.2"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                                <path
                                    d="M4.5 4.5L13.5 13.5"
                                    stroke="#4B465C"
                                    style="
                                        stroke: #4b465c;
                                        stroke: color(
                                            display-p3 0.2941 0.2745 0.3608
                                        );
                                        stroke-opacity: 1;
                                    "
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                                <path
                                    d="M4.5 4.5L13.5 13.5"
                                    stroke="white"
                                    stroke-opacity="0.2"
                                    style="stroke: white; stroke-opacity: 0.2"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                        </button>
                    </div>
                    <div class="flex flex-col gap-2 text-gray-500">
                        Destinácia alebo hotel
                        <input
                            v-model="destinationOrHotel"
                            class="input input-bordered"
                        />
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Doprava
                        <div class="flex flex-row gap-4">
                            <div
                                v-for="transport in transportOptions"
                                :key="transport"
                                class="flex flex-row gap-2"
                            >
                                <input
                                    v-model="selectedTransport"
                                    :checked="selectedTransport === transport"
                                    type="radio"
                                    :value="transport"
                                    :name="transport"
                                    class="radio w-[20px] h-[20px] bg-white checked:bg-[#7367F0]"
                                />
                                <div class="text-gray-500">
                                    {{ getTransportTypeLabel(transport) }}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div
                        v-if="selectedTransport === 'plane'"
                        class="flex flex-col gap-2 text-gray-500"
                    >
                        Letisko
                        <details ref="airportDropdown" class="dropdown">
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
                                        selectedAirport.includes(airport)
                                            ? 'bg-[#7367F0] text-white'
                                            : '',
                                    ]"
                                    @click.stop="onClickAirport(airport)"
                                >
                                    <a>{{ airport }}</a>
                                </li>
                            </ul>
                        </details>
                    </div>

                    <div
                        v-if="selectedTransport === 'bus'"
                        class="flex flex-col gap-2 text-gray-500"
                    >
                        Napíšte preferované mesto odjazdu
                        <input v-model="busStop" class="input input-bordered" />
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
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
                                            fill: color(display-p3 1 0.7451 0);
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
                                                display-p3 0.8196 0.8353 0.8588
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

                    <div class="flex flex-col gap-2 text-gray-500">
                        Strava
                        <details ref="mealDropdown" class="dropdown">
                            <summary
                                class="input input-bordered flex items-center text-sm w-full"
                            >
                                {{ selectedMealTypes.join(',') }}
                            </summary>
                            <ul
                                class="menu dropdown-content bg-base-100 rounded-box z-30 w-full p-2 shadow"
                            >
                                <li
                                    v-for="meal in dietOptions"
                                    :key="meal"
                                    :class="[
                                        'mb-1 rounded-[6px]',
                                        selectedMealTypes.includes(meal)
                                            ? 'bg-[#7367F0] text-white'
                                            : '',
                                    ]"
                                    @click.stop="onClickMealType(meal)"
                                >
                                    <a>{{ meal }}</a>
                                </li>
                            </ul>
                        </details>
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Preferovaný typ izby
                        <details ref="roomDropdown" class="dropdown">
                            <summary
                                class="input input-bordered flex items-center text-sm w-full"
                            >
                                {{ selectedRoomType.join(',') }}
                            </summary>
                            <ul
                                class="menu dropdown-content bg-base-100 rounded-box z-30 w-full p-2 shadow"
                            >
                                <li
                                    v-for="roomType in roomTypeOptions"
                                    :key="roomType"
                                    :class="[
                                        'mb-1 rounded-[6px]',
                                        selectedRoomType.includes(roomType)
                                            ? 'bg-[#7367F0] text-white'
                                            : '',
                                    ]"
                                    @click.stop="onClickRoomType(roomType)"
                                >
                                    <a>{{ roomType }}</a>
                                </li>
                            </ul>
                        </details>
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Maximálna celková cena
                        <input
                            v-model="maxiumTotalPrice"
                            class="input input-bordered"
                        />
                    </div>

                    <div class="flex flex-row gap-2">
                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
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

                    <div class="flex flex-row gap-2">
                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Počet nocí od:
                            <input
                                v-model="nightFrom"
                                class="input input-bordered"
                            />
                        </div>

                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Počet nocí do:
                            <input
                                v-model="nightTo"
                                class="input input-bordered"
                            />
                        </div>
                    </div>

                    <div class="flex flex-row gap-2">
                        <div class="flex flex-row gap-2 flex-0.5">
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

                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Veky detí
                            <input
                                v-model="childrenAge"
                                class="input input-bordered"
                                placeholder="Oddeľujte čiarkou (,)"
                            />
                        </div>
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500 flex-1">
                        Poznámka
                        <textarea
                            v-model="note"
                            class="input input-bordered min-h-[100px]"
                        />
                    </div>

                    <label class="text-lg text-gray-600"
                        >Kontaktné údaje:</label
                    >

                    <div class="flex flex-row gap-2">
                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Meno
                            <input
                                v-model="firstName"
                                class="input input-bordered"
                            />
                        </div>

                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Priezvisko
                            <input
                                v-model="lastName"
                                class="input input-bordered"
                            />
                        </div>
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Email
                        <input v-model="email" class="input input-bordered" />
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Tel. číslo
                        <input v-model="phone" class="input input-bordered" />
                    </div>

                    <div class="flex flex-row gap-3">
                        <button
                            class="btn btn-primary inline-block"
                            @click="
                                props.businessCase ? onUpdate() : onCreate()
                            "
                        >
                            {{ props.businessCase ? 'Uložiť' : 'Vytvoriť' }}
                        </button>
                        <button
                            class="btn btn-soft inline-block"
                            @click="closeModal"
                        >
                            Zrušiť
                        </button>
                    </div>
                </div>
            </ul>
        </div>
    </div>
</template>

<script setup lang="ts">
import {
    ref,
    onMounted,
    onUnmounted,
    defineEmits,
    defineProps,
    watch,
} from 'vue';
import {toast} from '@steveyuowo/vue-hot-toast';
import type {BusinessCase} from '~/types/client/business-cases';

const props = defineProps<{businessCase?: BusinessCase}>();
const airportDropdown = ref<HTMLDetailsElement | null>(null);
const mealDropdown = ref<HTMLDetailsElement | null>(null);
const roomDropdown = ref<HTMLDetailsElement | null>(null);

// Function to handle clicks outside dropdowns
const handleClickOutside = (event: MouseEvent) => {
    if (
        airportDropdown.value &&
        !airportDropdown.value.contains(event.target as Node)
    ) {
        airportDropdown.value.open = false;
    }
    if (
        mealDropdown.value &&
        !mealDropdown.value.contains(event.target as Node)
    ) {
        mealDropdown.value.open = false;
    }
    if (
        roomDropdown.value &&
        !roomDropdown.value.contains(event.target as Node)
    ) {
        roomDropdown.value.open = false;
    }
};

// Add event listener on mount
onMounted(() => {
    document.addEventListener('click', handleClickOutside);
});

// Remove event listener on unmount
onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
});

const emit = defineEmits<{
    (e: 'create-business-case-success' | 'bc-modal-close'): void;
}>();

// Helpers

// date: 2025-03-06
// return: dd.mm.yyyy
const formatDate = (date: string) => {
    return date.split('-').reverse().join('.');
};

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

const closeModal = () => {
    document.getElementById('my-drawer')?.click();
    emit('bc-modal-close');
};

// API calls
const onUpdate = async () => {
    const payload = {
        name: firstName.value,
        surname: lastName.value,
        email: email.value,
        phone_number: phone.value,
    };
    try {
        await $fetch(`/api/business-cases`, {
            method: 'PUT',
            body: {
                id: props.businessCase?.id ?? 0,
                ...payload,
            },
        });

        if (props.businessCase?.tailoredVacationsSubmission?.length) {
            const vacationSubmissionId =
                props.businessCase?.tailoredVacationsSubmission[0]?.id ?? 0;
            const tailoredVacationsSubmissionPayload = {
                full_name: `${firstName.value} ${lastName.value}`,
                transport: selectedTransport.value,
                destination: destinationOrHotel.value,
                airport: selectedAirport.value.join(', '),
                bus_stop: busStop.value,
                room: selectedRoomType.value.join(', '),
                meal: selectedMealTypes.value.join(', '),
                max_price: maxiumTotalPrice.value,
                dates: `${formatDate(startDate.value)} - ${formatDate(endDate.value)}${nightFrom.value && nightTo.value ? `, ${nightFrom.value}-${nightTo.value} nocí` : ''}`,
                travelers: `${adults.value}+${children.value}${childrenAge.value ? ` (${childrenAge.value})` : ''}`,
                message: note.value,
                min_stars: selectedStar.value,
                business_case_id: props.businessCase?.id,
            };
            await $fetch(`/api/tailored-vacations-submission`, {
                method: 'PUT',
                body: {
                    id: vacationSubmissionId,
                    ...tailoredVacationsSubmissionPayload,
                },
            });
        }
        toast.success('Successfully update a bussiness case');
        closeModal();
        emit('create-business-case-success');
    } catch {
        toast.error('Error updating business case');
    }
};

const onCreate = async () => {
    const payload = {
        full_name: `${firstName.value} ${lastName.value}`,
        email: email.value,
        phone: phone.value,
        transport: selectedTransport.value,
        destination: destinationOrHotel.value,
        airport: selectedAirport.value.join(', '),
        bus_stop: busStop.value,
        room: selectedRoomType.value.join(', '),
        meal: selectedMealTypes.value.join(', '),
        max_price: maxiumTotalPrice.value,
        dates: `${formatDate(startDate.value)} - ${formatDate(endDate.value)}${nightFrom.value && nightTo.value ? `, ${nightFrom.value}-${nightTo.value} nocí` : ''}`,
        travelers: `${adults.value}+${children.value}${childrenAge.value ? ` (${childrenAge.value})` : ''}`,
        message: note.value,
        min_stars: selectedStar.value,
        first_name: firstName.value,
        last_name: lastName.value,
    };
    const response = await $fetch(`/api/business-cases/`, {
        method: 'POST',
        body: {
            ...payload,
        },
    });

    if (response !== 'success') {
        toast.error(response);
    } else {
        emit('create-business-case-success');
        closeModal();
        toast.success('Successfully create a bussiness case');
    }
};

// Options
const transportOptions = ['plane', 'bus', 'car', 'train'];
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
const adultChildrenOptions = Array.from({length: 10}, (_, i) => i);

// Business case informations ref
const destinationOrHotel = ref<string>('');
const selectedTransport = ref<string>(transportOptions[0]);
const selectedAirport = ref<string[]>([]);
const selectedMealTypes = ref<string[]>([]);
const selectedStar = ref<number>(0);
const selectedRoomType = ref<string[]>([]);
const maxiumTotalPrice = ref<string>('');
const startDate = ref<string>('');
const endDate = ref<string>('');
const nightFrom = ref<string>('');
const nightTo = ref<string>('');
const adults = ref<string>('2');
const children = ref<string>('0');
const childrenAge = ref<string>('');
const note = ref<string>('');
const firstName = ref<string>('');
const lastName = ref<string>('');
const email = ref<string>('');
const phone = ref<string>('');
const busStop = ref<string>('');
const resetForm = () => {
    destinationOrHotel.value = '';
    selectedTransport.value = transportOptions[0];
    selectedAirport.value = [];
    selectedMealTypes.value = [];
    selectedStar.value = 0;
    selectedRoomType.value = [];
    maxiumTotalPrice.value = '';
    startDate.value = '';
    endDate.value = '';
    nightFrom.value = '';
    nightTo.value = '';
    adults.value = '1';
    children.value = '1';
    childrenAge.value = '';
    note.value = '';
    firstName.value = '';
    lastName.value = '';
    email.value = '';
    phone.value = '';
    busStop.value = '';
};
watch(
    () => props.businessCase,
    newBusinessCase => {
        if (newBusinessCase) {
            destinationOrHotel.value = newBusinessCase.city ?? '';
            email.value = newBusinessCase.email ?? '';
            phone.value = newBusinessCase.phone_number ?? '';
            firstName.value = newBusinessCase.name ?? '';
            lastName.value = newBusinessCase.surname ?? '';
            if (newBusinessCase.tailoredVacationsSubmission.length > 0) {
                const vacationSubmission =
                    newBusinessCase.tailoredVacationsSubmission[0];
                selectedTransport.value = vacationSubmission.transport ?? '';
                selectedAirport.value =
                    vacationSubmission.airport?.split(',') ?? [];
                selectedMealTypes.value =
                    vacationSubmission.meal?.split(',') ?? [];
                selectedRoomType.value =
                    vacationSubmission.room?.split(',') ?? [];
                selectedStar.value = vacationSubmission.min_stars ?? 0;
                maxiumTotalPrice.value = vacationSubmission.max_price ?? '';
                note.value = vacationSubmission.message ?? '';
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
                nightFrom.value = parseDateRange(
                    vacationSubmission.dates ?? '',
                )[2];
                nightTo.value = parseDateRange(
                    vacationSubmission.dates ?? '',
                )[3];
                adults.value =
                    parseString(vacationSubmission.travelers ?? '')[0] ?? '2';
                children.value =
                    parseString(vacationSubmission.travelers ?? '')[1] ?? '0';
                childrenAge.value =
                    parseString(vacationSubmission.travelers ?? '')[2] ?? '';
            }
        } else {
            resetForm();
        }
    },
    {deep: true, immediate: true},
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
</script>
