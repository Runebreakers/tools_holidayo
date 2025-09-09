<template>
    <div class="collapse collapse-plus mb-4">
        <input :id="uniqueId" type="checkbox" />
        <label
            class="collapse-title text-2xl font-bold text-center bg-base-300 py-6"
            :for="uniqueId"
        >
            {{ title }}
        </label>
        <div class="collapse-content overflow-x-auto bg-base-300">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
import {computed} from 'vue';

const props = defineProps<{
    title: string;
    uniqueId?: string;
}>();

const uniqueId = computed(
    () =>
        props.uniqueId ||
        `accordion-${Math.random().toString(36).substr(2, 9)}`,
);
</script>
