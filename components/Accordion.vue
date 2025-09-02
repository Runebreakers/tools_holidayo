<template>
    <div class="collapse collapse-plus mb-4 z-10">
        <input type="checkbox" :name="accordionName" />
        <div
            class="collapse-title text-xl font-medium text-center bg-primary text-primary-content"
        >
            {{ title }}
        </div>
        <div class="collapse-content">
            <slot />
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{
    title: string;
    name?: string;
}>();

const accordionName = computed(
    () => props.name || `accordion-${Math.random().toString(36).substr(2, 9)}`,
);
</script>
