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

const slider = ref(null);

const customWidth = props.width;
const sliderInstance = ref(null);

onMounted(async () => {
    const nouislider = await import('nouislider');
    const noUiSlider = nouislider.default;

    sliderInstance.value = noUiSlider.create(slider.value, {
        start: props.modelValue,
        connect: true,
        range: {
            min: props.min,
            max: props.max,
        },
        step: props.step,
        tooltips: [true, true],
        format: {
            to: v => Math.round(v),
            from: v => +v,
        },
    });

    sliderInstance.value.on('update', values => {
        // Emit up to parent
        const rounded = values.map(v => Math.round(v));
        emit('update:modelValue', rounded);
    });
});

watch(
    () => props.modelValue,
    newVal => {
        if (sliderInstance.value) {
            const currentVals = sliderInstance.value.get().map(Number);
            // Compare before calling set():
            if (JSON.stringify(newVal) !== JSON.stringify(currentVals)) {
                sliderInstance.value.set(newVal);
            }
        }
    },
);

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
