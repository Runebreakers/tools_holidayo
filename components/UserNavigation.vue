<template>
    <ul class="menu menu-horizontal bg-base-200">
        <li>
            <NuxtLink
                :to="`/customers/${userId}`"
                :class="{ 'active': isActive(`/customers/${userId}`) }"
            >
                Prehľad
            </NuxtLink>
        </li>
        <li>
            <NuxtLink
                :to="`/customers/${userId}/travelers`"
                :class="{ 'active': isActive(`/customers/${userId}/travelers`) }"
            >
                Cestovatelia
            </NuxtLink>
        </li>
        <!-- <li>
            <NuxtLink
                to="/customers/single/notifications"
                :class="{ 'active': isActive('/customers/single/notifications') }"
            >
                Notifikácie
            </NuxtLink>
        </li>
        <li>
            <NuxtLink
                to="/customers/single/tracking"
                :class="{ 'active': isActive('/customers/single/tracking') }"
            >
                História aktivít
            </NuxtLink>
        </li> -->
    </ul>
</template>

<script setup lang="ts">
defineProps<{
    userId: string;
}>();

const route = useRoute();

const isActive = (path: string) => {
    return route.path === path;
};
</script>
