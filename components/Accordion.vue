<template>
    <div class="collapse collapse-plus mb-4">
        <input type="checkbox" :id="uniqueId" />
        <label
            class="collapse-title text-xl font-medium text-center bg-primary text-primary-content"
            :for="uniqueId"
        >
            {{ title }}
        </label>
        <div class="collapse-content overflow-x-auto">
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
    () => props.uniqueId || `accordion-${Math.random().toString(36).substr(2, 9)}`,
);
</script>
