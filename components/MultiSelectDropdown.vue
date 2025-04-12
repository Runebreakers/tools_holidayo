<template>
    <div ref="dropdown" class="relative">
        <!-- Dropdown Button -->
        <div
            v-if="!alwaysOpen"
            class="flex items-center justify-between p-3 border border-gray-300 rounded-lg cursor-pointer"
            @click="toggleDropdown"
        >
            <div class="text-gray-700 truncate max-w-[90%]">
                {{ selectedDisplay }}
            </div>
        </div>

        <!-- Dropdown Options -->
        <div
            v-if="isOpen || alwaysOpen"
            class="z-10 w-full bg-white border border-gray-300 rounded-lg shadow-lg"
            :class="{
                'absolute mt-2': !alwaysOpen,
                relative: alwaysOpen,
            }"
        >
            <!-- Search Bar -->
            <input
                v-model="searchQuery"
                type="text"
                placeholder="Search..."
                class="w-[94%] m-2 p-2 border border-gray-300 rounded-lg focus:outline-none"
            />

            <!-- Selected Options as Badges -->
            <div class="p-2 max-h-[100px] overflow-y-auto gap-2 flex flex-wrap">
                <span
                    v-for="option in selectedOptions"
                    :key="option"
                    class="rounded-lg bg-gray-100 flex items-center space-x-1 p-1 px-2"
                >
                    <span>{{ option }}</span>
                    <button
                        class="ml-1 text-gray-400 rounded-full"
                        @click.stop="removeOption(option)"
                    >
                        <Icon icon="ic:round-close" class="h-5 w-5" />
                    </button>
                </span>
            </div>

            <!-- List of Options -->
            <div
                class="p-2 space-y-2 overflow-auto"
                :class="{
                    'max-h-[500px]': !alwaysOpen,
                    'min-h-full max-h-[1261px]': alwaysOpen,
                }"
            >
                <div
                    v-if="enableAllOption"
                    class="flex items-center justify-between p-2 hover:bg-gray-100 rounded-lg cursor-pointer"
                >
                    <label
                        class="flex items-center space-x-2 cursor-pointer w-full justify-between mr-8"
                    >
                        <div class="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                :checked="allOptionSelected"
                                class="checkbox checkbox-primary"
                                @click="clearSelection"
                            />
                            <span class="text-gray-800 font-semibold"
                                >Všetky</span
                            >
                        </div>
                    </label>
                </div>
                <div
                    v-for="destination in filteredOptions"
                    :key="destination.country"
                >
                    <!-- Parent -->
                    <div
                        class="flex items-center justify-between p-2 hover:bg-gray-100 rounded-lg cursor-pointer"
                        @click="toggleParentVisibility(destination.country)"
                    >
                        <label
                            class="flex items-center space-x-2 cursor-pointer w-full justify-between mr-8"
                        >
                            <div class="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    :checked="
                                        isParentSelected(destination.country)
                                    "
                                    class="checkbox checkbox-primary"
                                    @change.stop="
                                        toggleParentSelection(destination)
                                    "
                                />
                                <span class="text-gray-800 font-semibold">{{
                                    destination.country
                                }}</span>
                            </div>
                            <span
                                v-if="destinationCounts[destination.country]"
                                class="text-gray-500"
                            >
                                {{ destinationCounts[destination.country] }}
                            </span>
                        </label>
                        <svg
                            v-if="destination.subDestinations.length > 0"
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-5 w-5 text-gray-500 transition-transform"
                            :class="{
                                'rotate-180': expandedParents.includes(
                                    destination.country,
                                ),
                            }"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fill-rule="evenodd"
                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                clip-rule="evenodd"
                            />
                        </svg>
                    </div>

                    <!-- Children -->
                    <div
                        v-if="expandedParents.includes(destination.country)"
                        class="ml-6 border-l border-gray-300 pl-4"
                    >
                        <label
                            v-for="sub in destination.subDestinations"
                            :key="sub"
                            class="flex items-center justify-between space-x-2 p-2 hover:bg-gray-100 rounded-lg cursor-pointer mr-8"
                        >
                            <div class="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    :checked="
                                        isChildSelected(
                                            destination.country,
                                            sub,
                                        )
                                    "
                                    class="checkbox checkbox-accent"
                                    @change="
                                        () =>
                                            toggleChildSelection(
                                                destination,
                                                sub,
                                            )
                                    "
                                />
                                <span class="text-gray-800">{{ sub }}</span>
                            </div>
                            <span
                                v-if="destinationCounts[sub]"
                                class="text-gray-500"
                            >
                                {{ destinationCounts[sub] }}
                            </span>
                        </label>
                    </div>
                </div>
            </div>

            <!-- Action Buttons -->
            <div
                v-if="!enableAllOption"
                class="p-2 border-t border-gray-300 flex justify-between"
            >
                <button
                    class="btn btn-outline btn-error"
                    @click="clearSelection"
                >
                    Clear
                </button>
                <!-- <button
                    v-if="!alwaysOpen"
                    class="btn btn-primary"
                    @click="confirmSelection"
                >
                    Confirm
                </button> -->
            </div>
        </div>
    </div>
</template>

<script setup>
import {ref, computed, defineProps, defineEmits, watch} from 'vue';

// Normalize options to always have 'country' and empty 'subDestinations'
const normalizedOptions = computed(() => {
    if (props.options.length && typeof props.options[0] === 'string') {
        return props.options.map(opt => ({country: opt, subDestinations: []}));
    }
    return props.options;
});

// Props & Emits
const props = defineProps({
    options: {type: Array, required: true},
    modelValue: {type: Array, default: () => []},
    placeholder: {type: String, default: 'Select options'},
    alwaysOpen: {type: Boolean, default: false},
    destinationCounts: {type: Object, default: () => ({})},
    enableAllOption: {type: Boolean, default: true},
});

const emit = defineEmits(['update:modelValue']);

// Reactive State
const isOpen = ref(false);
const searchQuery = ref('');
const selectedOptions = ref([...props.modelValue]);
const expandedParents = ref([]);
const allOptionSelected = computed(() => {
    return props.enableAllOption && selectedOptions.value.length === 0;
});

// watch for modelValue update and set selectedOptions
watch(
    () => props.modelValue,
    val => {
        selectedOptions.value = val;
    },
);

// Watch for syncing
watch(selectedOptions, () => emit('update:modelValue', selectedOptions.value), {
    deep: true,
});

const dropdown = ref(null);

// Close Dropdown on Outside Click
const handleClickOutside = event => {
    if (dropdown.value && !dropdown.value.contains(event.target)) {
        isOpen.value = false;
    }
};

// Add and remove event listeners
onMounted(() => {
    document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside);
});

// Computed Display Value
const selectedDisplay = computed(() => {
    return selectedOptions.value.length
        ? selectedOptions.value.join(', ')
        : props.placeholder;
});

// Filtered Options
const filteredOptions = computed(() => {
    return normalizedOptions.value.filter(
        option =>
            option &&
            option.country &&
            option.country
                .toLowerCase()
                .includes(searchQuery.value.toLowerCase()),
    );
});

// Toggle Dropdown
const toggleDropdown = () => {
    isOpen.value = !isOpen.value;
};

// Parent Selection
const isParentSelected = parent => selectedOptions.value.includes(parent);

const toggleParentSelection = destination => {
    const allSelected = isParentSelected(destination.country);
    if (allSelected) {
        selectedOptions.value = selectedOptions.value.filter(
            opt =>
                opt !== destination.country &&
                !destination.subDestinations.includes(opt),
        );
    } else {
        selectedOptions.value = selectedOptions.value.filter(
            opt => !destination.subDestinations.includes(opt),
        );
        selectedOptions.value.push(destination.country);
    }
};

// Child Selection
const isChildSelected = (parent, child) => {
    if (selectedOptions.value.includes(parent)) return true;
    return selectedOptions.value.includes(child);
};

const toggleChildSelection = (destination, sub) => {
    // If parent is selected, we need to "break it" and move to individual children
    if (selectedOptions.value.includes(destination.country)) {
        // Remove parent
        selectedOptions.value = selectedOptions.value.filter(
            opt => opt !== destination.country,
        );
        // Add all children EXCEPT the one we just unchecked
        selectedOptions.value.push(
            ...destination.subDestinations.filter(child => child !== sub),
        );
        return;
    }

    // Normal behavior: if child is selected, remove it; if not, add it
    if (selectedOptions.value.includes(sub)) {
        selectedOptions.value = selectedOptions.value.filter(
            opt => opt !== sub,
        );
    } else {
        selectedOptions.value.push(sub);
    }

    // If after this action all children are selected, we collapse them into parent
    const allChildrenSelected = destination.subDestinations.every(child =>
        selectedOptions.value.includes(child),
    );

    if (allChildrenSelected) {
        // Remove all children and add parent instead
        selectedOptions.value = selectedOptions.value.filter(
            opt => !destination.subDestinations.includes(opt),
        );
        selectedOptions.value.push(destination.country);
    }
};

// Parent Expand/Collapse
const toggleParentVisibility = parent => {
    if (expandedParents.value.includes(parent)) {
        expandedParents.value = expandedParents.value.filter(p => p !== parent);
    } else {
        expandedParents.value.push(parent);
    }
};

// Remove Option (Badge Click)
const removeOption = option => {
    const destination = normalizedOptions.value.find(d => d.country === option);
    if (destination) {
        selectedOptions.value = selectedOptions.value.filter(
            opt => opt !== option && !destination.subDestinations.includes(opt),
        );
    } else {
        selectedOptions.value = selectedOptions.value.filter(
            opt => opt !== option,
        );
    }
};

// Clear All
const clearSelection = () => {
    selectedOptions.value = [];
};

// Confirm Selection (Just Close)
// const confirmSelection = () => {
//     isOpen.value = false;
// };
</script>
