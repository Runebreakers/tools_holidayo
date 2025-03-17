<template>
    <div class="card border shadow-sm">
        <div class="card-body">
            <!-- If no facilities are passed, it could be empty or fallback -->
            <div class="grid grid-cols-2 gap-4">
                <div
                    v-for="(facility, index) in facilities?.slice(
                        0,
                        showMore ? facilities.length : 10,
                    )"
                    :key="index"
                    class="flex gap-3 items-center"
                >
                    <!-- Example: same wifi icon for all, or conditionally switch? -->
                    <Icon icon="tabler:wifi" class="text-primary h-6 w-6" />
                    <span>{{ facility }}</span>
                </div>
            </div>
            <button
                v-if="facilities && facilities.length > 10"
                class="btn w-fit -mb-4 mt-1 underline underline-offset-2 text-base btn-ghost"
                @click="showMore = !showMore"
            >
                Zobraziť {{ showMore ? 'menej' : 'viac' }}
                <Icon
                    v-if="!showMore"
                    icon="tabler:chevron-down"
                    class="h-6 w-6"
                />
                <Icon
                    v-if="showMore"
                    icon="tabler:chevron-up"
                    class="h-6 w-6"
                />
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    facilities: string[];
}>();
const showMore = ref(false);
</script>
