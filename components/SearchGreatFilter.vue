<template>
    <div class="container mx-auto flex flex-col gap-8">
        <div
            class="bg-base-100 grid grid-cols-3 sm:flex-row items-start rounded-[6px] p-[24px] gap-[26px]"
        >
            <!-- Block 1 -->
            <div class="flex-col gap-[20px] flex-1 flex">
                <div class="flex flex-row gap-[18px] items-end">
                    <!-- Date types-->
                    <DateRangeSelector
                        @date-change="newVal => (dateRange = newVal)"
                    />
                    <!-- Slider -->
                    <RangeSlider
                        v-model="nights"
                        width="136px"
                        :min="0"
                        :max="20"
                    />
                </div>

                <div class="flex flex-row gap-[18px]">
                    <!-- Min price-->
                    <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">Cena od</div>
                        <label
                            class="input input-bordered flex items-center gap-2"
                        >
                            <input
                                v-model="minPrice"
                                type="number"
                                class="w-40"
                            />
                            <Icon
                                icon="tabler:currency-euro"
                                class="h-5 w-5 text-gray-400"
                            />
                        </label>
                    </div>
                    <!-- Max price -->
                    <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">do</div>
                        <label
                            class="input input-bordered flex items-center gap-2"
                        >
                            <input
                                v-model="maxPrice"
                                type="number"
                                class="w-40"
                            />
                            <Icon
                                icon="tabler:currency-euro"
                                class="h-5 w-5 text-gray-400"
                            />
                        </label>
                    </div>
                </div>

                <div class="flex flex-row gap-[18px]">
                    <div class="flex-col flex flex-1 gap-2">
                        <!-- Number of adults-->
                        <div class="flex-col flex flex-1 gap-2">
                            <div class="text-sm text-gray-500">Dospelí</div>
                            <input
                                v-model="adults"
                                type="number"
                                class="input input-bordered w-full max-w-xs"
                            />
                        </div>
                    </div>
                    <!-- Children ages -->
                    <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">Veky detí</div>
                        <input
                            v-model="childrenAges"
                            type="text"
                            class="input input-bordered"
                            placeholder="Oddeľujte čiarkou (,)"
                        />
                    </div>
                </div>

                <!-- Vacation types-->
                <div>
                    <div class="text-sm text-gray-500">Typ zľavy</div>
                    <div class="flex flex-row gap-8 item-start">
                        <div class="form-control">
                            <label class="label cursor-pointer gap-2">
                                <input
                                    v-model="discountType"
                                    type="radio"
                                    name="radio-10"
                                    class="radio checked:bg-primary"
                                />
                                <span class="label-text">Všetko</span>
                            </label>
                        </div>
                        <div class="form-control">
                            <label class="label cursor-pointer gap-2">
                                <input
                                    v-model="discountType"
                                    type="radio"
                                    name="radio-10"
                                    class="radio checked:bg-primary"
                                />
                                <span class="label-text">First moment</span>
                            </label>
                        </div>
                        <div class="form-control">
                            <label class="label cursor-pointer gap-2">
                                <input
                                    v-model="discountType"
                                    type="radio"
                                    name="radio-10"
                                    class="radio checked:bg-primary"
                                />
                                <span class="label-text">Last minute</span>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Block 2 -->
            <div class="flex-col gap-[20px] flex-1 flex">
                <div class="flex flex-row gap-[18px]">
                    <!-- Destinations-->
                    <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">
                            Krajiny a destinácie
                        </div>
                        <MultiSelectDropdown
                            :model-value="computedSelectedDestinations"
                            :options="destinations"
                            placeholder="Vyberte destinácie"
                            @update:model-value="
                                val => $emit('update:selectedDestinations', val)
                            "
                        />
                    </div>
                </div>

                <!-- Hotel ID -->
                <div class="flex-col flex flex-1 gap-2">
                    <div class="text-sm text-gray-500">
                        Názov hotela alebo Master ID
                    </div>
                    <input
                        v-model="hotelSearch"
                        type="text"
                        class="input input-bordered"
                    />
                </div>

                <!-- Hotel types -->
                <div class="flex flex-row gap-[18px] items-end">
                    <!-- <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">Typ ubytovania</div>
                        <select
                            class="select select-bordered select-md w-full max-w-xs"
                        >
                            <option value="" />
                            <option
                                v-for="(label, status) in dateOptions"
                                :key="status"
                                :value="status"
                            >
                                {{ label }}
                            </option>
                        </select>
                    </div> -->
                </div>

                <div class="flex flex-row w-full gap-4">
                    <!-- Facilities -->
                    <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">Úroveň hotela</div>
                        <div class="rating mb-4 gap-2">
                            <input
                                v-model="hotelStars"
                                type="radio"
                                name="rating-2"
                                class="mask mask-star-2 bg-orange-400"
                                value="1"
                            />
                            <input
                                v-model="hotelStars"
                                type="radio"
                                name="rating-2"
                                class="mask mask-star-2 bg-orange-400"
                                value="2"
                            />
                            <input
                                v-model="hotelStars"
                                type="radio"
                                name="rating-2"
                                class="mask mask-star-2 bg-orange-400"
                                value="3"
                            />
                            <input
                                v-model="hotelStars"
                                type="radio"
                                name="rating-2"
                                class="mask mask-star-2 bg-orange-400"
                                value="4"
                            />
                            <input
                                v-model="hotelStars"
                                type="radio"
                                name="rating-2"
                                class="mask mask-star-2 bg-orange-400"
                                value="5"
                            />
                        </div>
                    </div>

                    <!-- Room types -->
                    <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">Facilities</div>
                        <select
                            v-model="selectedFacility"
                            class="select select-bordered select-md w-full max-w-xs"
                        >
                            <option value="" />
                            <option
                                v-for="facility in facilities"
                                :key="facility"
                                :value="facility"
                            >
                                {{ facility }}
                            </option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- Block 3 -->
            <div class="flex-col gap-[20px] flex-1 flex">
                <!-- Travel agency -->
                <div class="flex-col flex flex-1 gap-2">
                    <div class="text-sm text-gray-500">Cestovná kancelária</div>
                    <MultiSelectDropdown
                        v-model="selectedOperators"
                        :options="touroperators"
                        placeholder="Vyberte destinácie"
                    />
                </div>

                <div class="flex flex-row w-full gap-4">
                    <!-- Strava -->
                    <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">Strava</div>
                        <select
                            v-model="selectedMeal"
                            class="select select-bordered select-md w-full max-w-xs"
                        >
                            <option value="" />
                            <option
                                v-for="mealType in cateringOptions"
                                :key="mealType"
                                :value="mealType"
                            >
                                {{ mealType }}
                            </option>
                        </select>
                    </div>

                    <!-- Transportation -->
                    <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">Doprava</div>
                        <select
                            v-model="selectedTransport"
                            class="select select-bordered select-md w-full max-w-xs"
                        >
                            <option value="" />
                            <option
                                v-for="transport in transportationOptions"
                                :key="transport"
                                :value="transport"
                            >
                                {{ transport }}
                            </option>
                        </select>
                    </div>
                </div>

                <div class="flex flex-row w-full gap-4">
                    <!-- Tour types -->
                    <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">Typ zájazdu</div>
                        <select
                            v-model="selectedTourType"
                            class="select select-bordered select-md w-full max-w-xs"
                        >
                            <option value="" />
                            <option
                                v-for="type in tourTypeOptions"
                                :key="type"
                                :value="type"
                            >
                                {{ type }}
                            </option>
                        </select>
                    </div>

                    <!-- Appointment number -->
                    <div class="flex-col flex flex-1 gap-2">
                        <div class="text-sm text-gray-500">Číslo termínu</div>
                        <input
                            v-model="tourId"
                            type="text"
                            class="input input-bordered"
                        />
                    </div>
                </div>

                <div
                    class="flex flex-row w-full gap-8 px-2 mt-10 justify-between"
                >
                    <div>
                        <span>Od pláže</span>
                        <RangeSlider
                            v-model="beachDistance"
                            width="100%"
                            :min="0"
                            :max="2000"
                            :step="100"
                        />
                    </div>
                    <div>
                        <span>Od centra</span>
                        <RangeSlider
                            v-model="centerDistance"
                            width="100%"
                            :min="0"
                            :max="2000"
                            :step="100"
                        />
                    </div>
                </div>
            </div>
        </div>

        <!-- Functional buttons -->
        <div class="flex flex-row justify-between">
            <div class="flex flex-row gap-2">
                <button className="btn bg-[#dfdcf5]">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                    >
                        <path
                            d="M6.75 3H11.25C12.0784 3 12.75 3.67157 12.75 4.5V15L9 12.75L5.25 15V4.5C5.25 3.67157 5.92157 3 6.75 3"
                            stroke="#7367F0"
                            style="
                                stroke: #7367f0;
                                stroke: color(display-p3 0.451 0.4039 0.9412);
                                stroke-opacity: 1;
                            "
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                </button>
                <button className="btn bg-[#dfdcf5]">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                    >
                        <path
                            d="M16.875 12.5775L16.3125 10.4175C16.2567 10.201 16.1183 10.015 15.9269 9.89932C15.7355 9.78366 15.5065 9.74757 15.2888 9.79879L13.1175 10.35C12.9568 10.3899 12.8113 10.4763 12.6992 10.5983C12.5872 10.7204 12.5136 10.8727 12.4875 11.0363C12.4649 11.2027 12.4911 11.3722 12.563 11.524C12.6349 11.6758 12.7494 11.8034 12.8925 11.8913L13.2975 12.1275C13.3323 12.1507 13.3622 12.1805 13.3854 12.2152C13.4086 12.25 13.4246 12.289 13.4325 12.33C13.4367 12.371 13.4318 12.4124 13.4182 12.4513C13.4046 12.4902 13.3826 12.5256 13.3538 12.555C12.8048 13.1753 12.1362 13.6784 11.3881 14.0341C10.6399 14.3898 9.8277 14.5908 9.00004 14.625C7.84341 14.622 6.71527 14.266 5.7664 13.6046C4.81753 12.9432 4.09314 12.0079 3.69004 10.9238C3.65302 10.8142 3.59358 10.7136 3.51552 10.6283C3.43746 10.543 3.34248 10.4749 3.23664 10.4283C3.1308 10.3818 3.01642 10.3577 2.90079 10.3578C2.78516 10.3579 2.67082 10.3821 2.56504 10.4288C2.4555 10.4658 2.35487 10.5252 2.26956 10.6033C2.18426 10.6814 2.11615 10.7763 2.06958 10.8822C2.02301 10.988 1.999 11.1024 1.99908 11.218C1.99916 11.3337 2.02333 11.448 2.07004 11.5538C2.59993 12.9622 3.54772 14.175 4.78634 15.0296C6.02496 15.8842 7.49523 16.3397 9.00004 16.335C10.139 16.296 11.256 16.0103 12.2737 15.4975C13.2915 14.9847 14.1859 14.2572 14.895 13.365C14.9386 13.3145 14.9987 13.281 15.0647 13.2707C15.1307 13.2604 15.1981 13.2739 15.255 13.3088L15.5925 13.5113C15.7255 13.59 15.8768 13.6326 16.0313 13.635C16.1607 13.6358 16.2886 13.6068 16.405 13.5502C16.5215 13.4937 16.6233 13.4111 16.7027 13.3088C16.7821 13.2066 16.8369 13.0875 16.8629 12.9607C16.8889 12.8338 16.8853 12.7028 16.8525 12.5775H16.875ZM2.71129 8.20129L4.88254 7.65004C5.04332 7.61013 5.1888 7.52378 5.30083 7.40174C5.41287 7.27971 5.4865 7.12739 5.51254 6.96379C5.5352 6.79735 5.50898 6.62792 5.43707 6.47612C5.36516 6.32432 5.25067 6.19669 5.10754 6.10879L4.75879 5.90629C4.72398 5.88318 4.69412 5.85337 4.67094 5.8186C4.64777 5.78384 4.63174 5.74481 4.62379 5.70379C4.61948 5.66108 4.62427 5.61794 4.63784 5.57722C4.65142 5.5365 4.67347 5.49912 4.70254 5.46754C5.24309 4.84975 5.90178 4.34635 6.63982 3.98699C7.37787 3.62763 8.18036 3.41956 9.00004 3.37504C10.1593 3.37981 11.2894 3.73913 12.2386 4.40476C13.1878 5.07039 13.9106 6.01047 14.31 7.09879C14.3405 7.21222 14.3943 7.31804 14.4679 7.40949C14.5416 7.50095 14.6336 7.57601 14.738 7.62987C14.8423 7.68374 14.9568 7.71523 15.074 7.72232C15.1912 7.72941 15.3086 7.71196 15.4187 7.67106C15.5288 7.63017 15.6292 7.56675 15.7134 7.48485C15.7975 7.40295 15.8637 7.30438 15.9076 7.19545C15.9515 7.08651 15.9721 6.96962 15.9683 6.85224C15.9644 6.73486 15.936 6.61959 15.885 6.51379C15.3688 5.09991 14.4326 3.87769 13.202 3.01102C11.9714 2.14436 10.5052 1.6747 9.00004 1.66504C7.86908 1.72124 6.76316 2.01828 5.75624 2.53629C4.74932 3.0543 3.86461 3.78134 3.16129 4.66879C3.11772 4.71936 3.05758 4.75279 2.99163 4.76309C2.92568 4.7734 2.85821 4.75991 2.80129 4.72504L2.40754 4.50004C2.26746 4.40716 2.10312 4.35762 1.93504 4.35762C1.76697 4.35762 1.60262 4.40716 1.46254 4.50004C1.3195 4.60156 1.21066 4.7441 1.15039 4.90883C1.09013 5.07355 1.08129 5.25268 1.12504 5.42254L1.68754 7.58254C1.73464 7.76498 1.84069 7.92675 1.9892 8.04272C2.13771 8.15868 2.32037 8.22233 2.50879 8.22379L2.71129 8.20129Z"
                            fill="#7367F0"
                            style="
                                fill: #7367f0;
                                fill: color(display-p3 0.451 0.4039 0.9412);
                                fill-opacity: 1;
                            "
                        />
                    </svg>
                </button>
            </div>

            <button
                className="btn btn-primary flex flex-row gap-2"
                @click="onSearchClick"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="19"
                    height="18"
                    viewBox="0 0 19 18"
                    fill="none"
                >
                    <circle
                        cx="8"
                        cy="7.5"
                        r="5.25"
                        stroke="white"
                        style="stroke: white; stroke-opacity: 1"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                    <path
                        d="M16.25 15.75L11.75 11.25"
                        stroke="white"
                        style="stroke: white; stroke-opacity: 1"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                </svg>

                Hľadať
            </button>

            <div class="flex flex-row gap-2">
                <button className="btn bg-[#dfdcf5]">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                    >
                        <path
                            d="M9 6V9L10.5 10.5"
                            stroke="#7367F0"
                            style="
                                stroke: #7367f0;
                                stroke: color(display-p3 0.451 0.4039 0.9412);
                                stroke-opacity: 1;
                            "
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M1.54146 8.17357C1.49948 8.58565 1.79951 8.95373 2.21159 8.99571C2.62368 9.03768 2.99176 8.73765 3.03374 8.32557L1.54146 8.17357ZM3.36707 10.9922C3.22495 10.6032 2.79434 10.403 2.40527 10.5451C2.0162 10.6872 1.81601 11.1178 1.95813 11.5069L3.36707 10.9922ZM1.5376 14.9996C1.5376 15.4138 1.87338 15.7496 2.2876 15.7496C2.70181 15.7496 3.0376 15.4138 3.0376 14.9996H1.5376ZM2.2876 11.2496V10.4996C1.87338 10.4996 1.5376 10.8354 1.5376 11.2496H2.2876ZM6.0376 11.9996C6.45181 11.9996 6.7876 11.6638 6.7876 11.2496C6.7876 10.8354 6.45181 10.4996 6.0376 10.4996V11.9996ZM3.03374 8.32557C3.34303 5.28921 5.88244 2.96885 8.93432 2.93399L8.91719 1.43409C5.10234 1.47766 1.92807 4.37811 1.54146 8.17357L3.03374 8.32557ZM8.93432 2.93399C11.9862 2.89913 14.578 5.16088 14.9565 8.18939L16.4449 8.00334C15.9717 4.2177 12.732 1.39052 8.91719 1.43409L8.93432 2.93399ZM14.9565 8.18939C15.3351 11.2179 13.3798 14.048 10.4133 14.7655L10.7659 16.2234C14.4741 15.3266 16.9181 11.789 16.4449 8.00334L14.9565 8.18939ZM10.4133 14.7655C7.4467 15.4829 4.41426 13.859 3.36707 10.9922L1.95813 11.5069C3.26711 15.0904 7.05766 17.1203 10.7659 16.2234L10.4133 14.7655ZM3.0376 14.9996V11.2496H1.5376V14.9996H3.0376ZM2.2876 11.9996H6.0376V10.4996H2.2876V11.9996Z"
                            fill="#7367F0"
                            style="
                                fill: #7367f0;
                                fill: color(display-p3 0.451 0.4039 0.9412);
                                fill-opacity: 1;
                            "
                        />
                    </svg>
                </button>
                <button className="btn bg-[#dfdcf5]">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                    >
                        <path
                            d="M2.25 2.25L15.75 15.75"
                            stroke="#7367F0"
                            style="
                                stroke: #7367f0;
                                stroke: color(display-p3 0.451 0.4039 0.9412);
                                stroke-opacity: 1;
                            "
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                        <path
                            d="M6.75003 3C6.33582 3 6.00003 3.33579 6.00003 3.75C6.00003 4.16421 6.33582 4.5 6.75003 4.5V3ZM13.875 3.75L14.1232 3.04226C14.0435 3.01429 13.9596 3 13.875 3V3.75ZM14.25 4.875L14.805 5.3795C14.8299 5.35214 14.8527 5.32298 14.8732 5.29226L14.25 4.875ZM10.6583 7.711C10.3797 8.0175 10.4023 8.49183 10.7088 8.77046C11.0153 9.04909 11.4896 9.02649 11.7682 8.72L10.6583 7.711ZM11.25 10.5C11.25 10.0858 10.9142 9.75002 10.5 9.75002C10.0858 9.75002 9.75003 10.0858 9.75003 10.5H11.25ZM10.5 14.25L10.05 14.85C10.2773 15.0205 10.5814 15.0479 10.8354 14.9208C11.0895 14.7938 11.25 14.5341 11.25 14.25H10.5ZM7.50003 12H6.75003C6.75003 12.2361 6.86118 12.4584 7.05003 12.6L7.50003 12ZM7.50003 9.00002H8.25003C8.25003 8.81344 8.18049 8.63356 8.05499 8.49551L7.50003 9.00002ZM3.75003 4.87502L3.12699 5.29253C3.14752 5.32316 3.17028 5.35224 3.19508 5.37952L3.75003 4.87502ZM4.37308 4.4575C4.68759 4.18796 4.72406 3.71449 4.45452 3.39997C4.18498 3.08545 3.71151 3.04899 3.39699 3.31853L4.37308 4.4575ZM6.75003 4.5H13.875V3H6.75003V4.5ZM13.6268 4.45774L15.0498 3.9834C14.9031 3.54327 14.561 3.1958 14.1232 3.04226L13.6268 4.45774ZM13.6268 4.45774V4.45774L14.8732 5.29226C15.1313 4.90676 15.1966 4.42352 15.0498 3.9834L13.6268 4.45774ZM13.6951 4.3705L10.6583 7.711L11.7682 8.72L14.805 5.3795L13.6951 4.3705ZM9.75003 10.5V14.25H11.25V10.5H9.75003ZM10.95 13.65L7.95003 11.4L7.05003 12.6L10.05 14.85L10.95 13.65ZM8.25003 12V9.00002H6.75003V12H8.25003ZM8.05499 8.49551L4.30499 4.37051L3.19508 5.37952L6.94508 9.50452L8.05499 8.49551ZM4.37308 4.4575V4.4575L3.39699 3.31853C2.81988 3.8131 2.70389 4.66115 3.12699 5.29253L4.37308 4.4575Z"
                            fill="#7367F0"
                            style="
                                fill: #7367f0;
                                fill: color(display-p3 0.451 0.4039 0.9412);
                                fill-opacity: 1;
                            "
                        />
                    </svg>
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {touroperators} from '@/data/touroperators.js';
import {ref} from 'vue';

const props = defineProps<{
    selectedDestinations: string[];
}>();

const computedSelectedDestinations = computed(() => props.selectedDestinations);

const emit = defineEmits<{
    (
        e: 'search',
        payload: {
            minPrice: string;
            maxPrice: string;
            adults: string;
            childrenAges: string[];
            hotelSearch: string;
            selectedOperators: string[];
            nights: number[];
            centerDistance?: number[];
            beachDistance?: number[];
            dateRange: string[];
            discountType: 'all' | 'last-minute' | 'first-moment';
            hotelStars: number[];
            selectedFacility: string[];
            selectedMeal: string[];
            selectedTransport: string[];
            selectedTourType: string[];
            tourId: string;
            page: '1';
        },
    ): void;
    (e: 'update:selectedDestinations', payload: string[]): void;
}>();

/* Refs */
const minPrice = ref<string>('');
const maxPrice = ref<string>('');
const adults = ref<string>('');
const childrenAges = ref<string>('');
const hotelSearch = ref<string>('');
const selectedOperators = ref([]);
const nights = ref([0, 30]);
const centerDistance = ref([0, 999999]);
const beachDistance = ref([0, 999999]);

const today = new Date();
const nextYear = new Date();
nextYear.setFullYear(today.getFullYear() + 1);

const dateRange = ref<string[]>([
    today.toISOString().split('T')[0],
    nextYear.toISOString().split('T')[0],
]); //[isoDate, isoDate]
const discountType = ref<'all' | 'last-minute' | 'first-moment'>('all');
const hotelStars = ref('5');
const facilities = ref<string[]>([
    'wifi',
    'parking',
    'pool',
    'restaurant',
    'bar',
    'gym',
    'spa',
    'pets',
]);
const selectedFacility = ref<string[]>([]);
const selectedMeal = ref<string[]>([]);
const cateringOptions = ref<string[]>([
    'All Inclusive Ultra',
    'All Inclusive',
    'Plná penzia',
    'Polpenzia',
    'Raňajky',
    'Bez stravy',
]);

const selectedTransport = ref<string[]>([]);
const transportationOptions = ref<string[]>([
    'plane-bratislava',
    'plane-kosice',
    'plane-poprad',
]);

const selectedTourType = ref<string[]>([]);
const tourTypeOptions = ref<string[]>([
    'poznávacie',
    'plážové',
    'lyžiarske',
    'wellness',
]);

const tourId = ref<string>('');

/* Methods */
const onSearchClick = () => {
    const hotelStarsArrayBasedOnMaxHotelStars = Array.from(
        {length: parseInt(hotelStars.value)},
        (_, i) => i + 1,
    );

    console.log('nights', nights.value);
    emit('search', {
        minPrice: minPrice.value,
        maxPrice: maxPrice.value,
        adults: adults.value,
        childrenAges:
            childrenAges.value?.split(',').map(age => age.trim()) || [],
        hotelSearch: hotelSearch.value,
        selectedOperators: selectedOperators.value,
        nights: nights.value,
        centerDistance:
            centerDistance.value[1] === 999999
                ? undefined
                : centerDistance.value,
        beachDistance:
            beachDistance.value[1] === 999999 ? undefined : beachDistance.value,
        dateRange: dateRange.value,
        discountType: discountType.value,
        hotelStars: hotelStarsArrayBasedOnMaxHotelStars,
        selectedFacility: selectedFacility.value,
        selectedMeal: selectedMeal.value,
        selectedTransport: selectedTransport.value,
        selectedTourType: selectedTourType.value,
        tourId: tourId.value,
        page: '1',
    });
};

const destinations = ref<
    {
        country: string;
        subDestinations: string[];
    }[]
>([]);

const getLocations = async () => {
    const result = await $fetch(
        `/api/vacations/filters/locations?adults=${adults.value}&children_ages=${childrenAges.value}`,
    );

    if (result) {
        destinations.value = result.initialCountries;
    }
};

onMounted(() => {
    getLocations();
});

// if adults/children change, fetch new locations
watch([adults, childrenAges], () => {
    getLocations();
});
</script>
