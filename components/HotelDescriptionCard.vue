<template>
    <div class="card border shadow-sm">
        <div class="card-body space-y-2">
            <h3 class="font-medium text-lg">Popis dovolenky</h3>
            <div class="border-b h-4 w-32" />
            <div v-html="showMore ? description : description?.slice(0, 300)" />
            <!-- Optionally show a “show more” button if the text is too long -->
            <button
                v-if="description && description.length > 300"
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
    description: string;
}>();

const showMore = ref(false);
</script>
