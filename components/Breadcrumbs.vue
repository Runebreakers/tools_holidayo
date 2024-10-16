<template>
    <div class="flex justify-between w-full">
        <h1 class="text-xl font-semibold">{{ title }}</h1>
        <div class="breadcrumbs text-base">
            <ul>
                <li>
                    <NuxtLink to="/">
                        <Icon icon="heroicons:home-solid" class="w-5 h-5" />
                    </NuxtLink>
                </li>
                <li v-for="(crumb, index) in breadcrumbs" :key="index">
                    <template v-if="!crumb.isLast">
                        <NuxtLink :to="crumb.to">{{ crumb.text }}</NuxtLink>
                    </template>
                    <template v-else>
                        <span>{{ crumb.text }}</span>
                    </template>
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup lang="ts">
import {computed} from 'vue';
import {useRoute} from 'vue-router';

interface Props {
    title: string;
    paramName?: string;
}

const props = defineProps<Props>();
const route = useRoute();

const pathArray = computed(() => {
    const path = route.path.split('?')[0];
    return path.split('/').filter(Boolean);
});

const pathDefinitionsArray = computed(() => {
    return route.matched
        .map(record => record.path)
        .join('')
        .split('/')
        .filter(Boolean);
});

const breadcrumbs = computed(() => {
    const crumbs = [];
    let accumulatedPath = '';

    for (let i = 0; i < pathArray.value.length; i++) {
        const segment = pathArray.value[i];
        const pathDefSegment = pathDefinitionsArray.value[i];
        accumulatedPath += '/' + segment;

        let text = '';

        if (pathDefSegment && pathDefSegment.startsWith(':')) {
            // This is a dynamic segment (route param)
            text = props.paramName || segment;
        } else {
            text = segment.charAt(0).toUpperCase() + segment.slice(1);
        }

        crumbs.push({
            text,
            to: accumulatedPath,
            isLast: i === pathArray.value.length - 1,
        });
    }

    return crumbs;
});
</script>
