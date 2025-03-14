<template>
    <div
        ref="slider"
        :style="{width: customWidth}"
        class="min-w-36 px-2 mb-4"
    />
</template>

<script setup>
import {ref, onMounted, onBeforeUnmount, watch} from 'vue';
import 'nouislider/dist/nouislider.css';

const props = defineProps({
    width: {
        type: String,
        default: '200px',
    },
    modelValue: {
        type: Array,
        default: () => [0, 20],
    },
    min: {
        type: Number,
        default: 0,
    },
    max: {
        type: Number,
        default: 20,
    },
    step: {
        type: Number,
        default: 1,
    },
});

const emit = defineEmits(['update:modelValue']);

let noUiSlider;
const slider = ref(null);
const internalValues = ref([...props.modelValue]);

const customWidth = props.width;

onMounted(async () => {
    const nouislider = await import('nouislider');
    noUiSlider = nouislider.default;

    const instance = noUiSlider.create(slider.value, {
        start: internalValues.value,
        connect: true,
        range: {
            min: props.min,
            max: props.max,
        },
        step: props.step,
        tooltips: [true, true],
        format: {
            to: value => Math.round(value),
            from: value => Number(value),
        },
    });

    // Emit updated values when user interacts with slider
    instance.on('update', newValues => {
        const roundedValues = newValues.map(v => Math.round(v));
        internalValues.value = roundedValues;
        emit('update:modelValue', roundedValues);
    });

    // Reactively watch for external value changes
    watch(
        () => props.modelValue,
        newVal => {
            if (slider.value && slider.value.noUiSlider) {
                slider.value.noUiSlider.set(newVal);
            }
        },
    );
});

// Cleanup on component unmount
onBeforeUnmount(() => {
    if (slider.value && slider.value.noUiSlider) {
        slider.value.noUiSlider.destroy();
    }
});
</script>

<style>
.noUi-tooltip {
    background: #e5e7eb;
    border-radius: 6px;
    border: none;
    min-width: 32px;
    font-size: 13px;
    padding-top: 4px;
    padding-bottom: 4px;
}

.noUi-connect {
    background-color: #4a00ff;
}
</style>
