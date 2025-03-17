<template>
    <div class="flex-col flex gap-2 w-full">
        <!-- Label for the date picker -->
        <div class="text-sm text-gray-500">Termíny a dĺžka</div>

        <!-- Date Range Input -->
        <Flatpickr
            v-model="dateRange"
            :config="flatpickrConfig"
            class="input input-bordered w-full"
        />
    </div>
</template>

<script setup>
import {ref} from 'vue';
import Flatpickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
import {Slovak} from 'flatpickr/dist/l10n/sk';

const dateRange = ref([]);

const flatpickrConfig = {
    mode: 'range',
    dateFormat: 'd.m.Y',
    locale: Slovak,
};

const emits = defineEmits(['date-change']);

// Emit the date range when it changes
watch(dateRange, (newVal) => {
    const newValSplitAtDoString = newVal.split(' do ');
    // convert DD.MM.YYYY to YYYY-MM-DD
    const converted = newValSplitAtDoString.map((date) => {
        const [day, month, year] = date.split('.');
        return `${year}-${month}-${day}`;
    });
    emits('date-change', converted);
});
</script>

<style>
.flatpickr-day.selected,
.flatpickr-day.startRange,
.flatpickr-day.endRange,
.flatpickr-day.selected.inRange,
.flatpickr-day.startRange.inRange,
.flatpickr-day.endRange.inRange,
.flatpickr-day.selected:focus,
.flatpickr-day.startRange:focus,
.flatpickr-day.endRange:focus,
.flatpickr-day.selected:hover,
.flatpickr-day.startRange:hover,
.flatpickr-day.endRange:hover,
.flatpickr-day.selected.prevMonthDay,
.flatpickr-day.startRange.prevMonthDay,
.flatpickr-day.endRange.prevMonthDay,
.flatpickr-day.selected.nextMonthDay,
.flatpickr-day.startRange.nextMonthDay,
.flatpickr-day.endRange.nextMonthDay {
    background: #4a00ff;
    border-color: #4a00ff;
}
</style>
