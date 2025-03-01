<template>
    <div class="drawer z-30">
        <input id="my-drawer" type="checkbox" class="drawer-toggle" />
        <div class="drawer-content">
            <!-- Page content here -->
            <label for="my-drawer" class="btn btn-primary drawer-button">
                Nový business case
            </label>
        </div>
        <div class="drawer-side">
            <label for="my-drawer" class="drawer-overlay"></label>
            <ul class="menu bg-base-100 text-base-content min-h-full w-1/3 p-4">
                <!-- Sidebar content here -->
                <div class="flex flex-col overflow-y-scroll gap-4">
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
                        <input class="input input-bordered" />
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Doprava
                        <div class="flex flex-row gap-4">
                            <div class="flex flex-row gap-2">
                                <input
                                    type="radio"
                                    name="radio-4"
                                    class="radio-sm radio-red-200"
                                />
                                <div class="text-gray-500">Letecká</div>
                            </div>
                            <div class="flex flex-row gap-2">
                                <input
                                    type="radio"
                                    name="radio-4"
                                    class="radio-sm radio-red-200"
                                />
                                <div class="text-gray-500">Autobusová</div>
                            </div>
                            <div class="flex flex-row gap-2">
                                <input
                                    type="radio"
                                    name="radio-4"
                                    class="radio-sm radio-red-200"
                                />
                                <div class="text-gray-500">Vlastná</div>
                            </div>
                            <div class="flex flex-row gap-2">
                                <input
                                    type="radio"
                                    name="radio-4"
                                    class="radio-sm radio-red-200"
                                />
                                <div class="text-gray-500">Vlaková</div>
                            </div>
                        </div>
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Letisko
                        <select class="select select-bordered w-full">
                            <option selected>Martin Uhrin</option>
                            <option>Beata Hricová</option>
                            <option>Peter Strnisko</option>
                            <option>TBD</option>
                        </select>
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Minimálna úroveň hotela
                        <div class="flex flex-row gap-3">
                            <button>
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
                        <select class="select select-bordered w-full">
                            <option selected>Martin Uhrin</option>
                            <option>Beata Hricová</option>
                            <option>Peter Strnisko</option>
                            <option>TBD</option>
                        </select>
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Preferovaný typ izby
                        <select class="select select-bordered w-full">
                            <option selected>Martin Uhrin</option>
                            <option>Beata Hricová</option>
                            <option>Peter Strnisko</option>
                            <option>TBD</option>
                        </select>
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Maximálna celková cena
                        <input class="input input-bordered" />
                    </div>

                    <div class="flex flex-row gap-2">
                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Termíny a dĺžka (počet nocí)
                            <input class="input input-bordered" />
                        </div>

                        <div class="flex flex-row gap-2 flex-0.5">
                            <div
                                class="flex flex-col gap-2 text-gray-500 w-[60px]"
                            >
                                From
                                <input class="input input-bordered" />
                            </div>

                            <div
                                class="flex flex-col gap-2 text-gray-500 w-[60px]"
                            >
                                To
                                <input class="input input-bordered" />
                            </div>
                        </div>
                    </div>

                    <div class="flex flex-row gap-2">
                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Počet nocí od:
                            <input class="input input-bordered" />
                        </div>

                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Počet nocí do:
                            <input class="input input-bordered" />
                        </div>
                    </div>

                    <div class="flex flex-row gap-2">
                        <div class="flex flex-row gap-2 flex-0.5">
                            <div
                                class="flex flex-col gap-2 text-gray-500 w-[80px]"
                            >
                                From
                                <select class="select select-bordered w-full">
                                    <option selected>Martin Uhrin</option>
                                    <option>Beata Hricová</option>
                                    <option>Peter Strnisko</option>
                                    <option>TBD</option>
                                </select>
                            </div>

                            <div
                                class="flex flex-col gap-2 text-gray-500 w-[80px]"
                            >
                                To
                                <select class="select select-bordered w-full">
                                    <option selected>Martin Uhrin</option>
                                    <option>Beata Hricová</option>
                                    <option>Peter Strnisko</option>
                                    <option>TBD</option>
                                </select>
                            </div>
                        </div>

                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Veky detí
                            <input
                                class="input input-bordered"
                                placeholder="Oddeľujte čiarkou (,)"
                            />
                        </div>
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500 flex-1">
                        Poznámka
                        <textarea class="input input-bordered min-h-[100px]" />
                    </div>

                    <label class="text-lg text-gray-600"
                        >Kontaktné údaje:</label
                    >

                    <div class="flex flex-row gap-2">
                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Meno
                            <input class="input input-bordered" />
                        </div>

                        <div class="flex flex-col gap-2 text-gray-500 flex-1">
                            Priezvisko
                            <input class="input input-bordered" />
                        </div>
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Email
                        <input class="input input-bordered" />
                    </div>

                    <div class="flex flex-col gap-2 text-gray-500">
                        Tel. číslo
                        <input class="input input-bordered" />
                    </div>

                    <div class="flex flex-row">
                        <button class="btn btn-primary inline-block">
                            Vytvoriť
                        </button>
                    </div>
                </div>
            </ul>
        </div>
    </div>
</template>

<script setup lang="ts">
const closeModal = () => {
    document.getElementById('my-drawer')?.click();
};
</script>
