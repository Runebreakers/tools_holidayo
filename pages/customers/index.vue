<template>
    <div class="container mx-auto flex flex-col gap-8">
        <Breadcrumbs title="Zákazníci" />

        <!-- Users Table -->
        <div class="overflow-x-auto rounded-lg bg-base-100">
            <!-- Filters -->
            <div class="flex items-center gap-2 m-4">
                <!-- Search Bar -->
                <div class="flex items-center gap-2 max-w-[350px] m-4">
                    <label
                        class="input input-bordered input-sm flex items-center gap-2 grow"
                    >
                        <input
                            v-model="searchQuery"
                            type="text"
                            class="grow"
                            placeholder="Search by email"
                            @keyup.enter="onSearch"
                        />
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 16 16"
                            fill="currentColor"
                            class="h-4 w-4 opacity-70"
                        >
                            <path
                                fill-rule="evenodd"
                                d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
                                clip-rule="evenodd"
                            />
                        </svg>
                    </label>
                    <button class="btn btn-primary btn-sm" @click="onSearch">
                        Hľadať
                    </button>
                </div>
            </div>
            <table class="table">
                <!-- Table Head -->
                <thead>
                    <tr>
                        <th>
                            <label>
                                <input type="checkbox" class="checkbox" />
                            </label>
                        </th>
                        <th
                            :class="[
                                'cursor-pointer',
                                sortBy === 'email' ? 'text-primary' : '',
                            ]"
                            @click="toggleSort('email')"
                        >
                            Email
                            <Icon
                                v-if="sortBy === 'email'"
                                :icon="
                                    sortOrder === 'asc'
                                        ? 'heroicons:chevron-up'
                                        : 'heroicons:chevron-down'
                                "
                                class="inline w-4 h-4 ml-1"
                            />
                        </th>
                        <th
                            :class="[
                                'cursor-pointer',
                                sortBy === 'last_name' ? 'text-primary' : '',
                            ]"
                            @click="toggleSort('last_name')"
                        >
                            Zákazník
                            <Icon
                                v-if="sortBy === 'first_name'"
                                :icon="
                                    sortOrder === 'asc'
                                        ? 'heroicons:chevron-up'
                                        : 'heroicons:chevron-down'
                                "
                                class="inline w-4 h-4 ml-1"
                            />
                        </th>
                        <th>Vytvorený</th>
                        <th />
                    </tr>
                </thead>

                <!-- Table Body -->
                <tbody>
                    <!-- Iterate over users -->
                    <tr v-for="user in users" :key="user.sb_user_id">
                        <th>
                            <label>
                                <input type="checkbox" class="checkbox" />
                            </label>
                        </th>
                        <td>
                            <span class="text-primary font-semibold">{{
                                user.email
                            }}</span>
                        </td>
                        <td>
                            <div class="flex items-center gap-3">
                                <div class="avatar">
                                    <div class="mask mask-squircle h-12 w-12">
                                        <img
                                            :src="
                                                user.avatar || defaultAvatarUrl
                                            "
                                            alt="Avatar"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div class="font-semibold">
                                        {{ getUserName(user) }}
                                    </div>
                                </div>
                            </div>
                        </td>
                        <td>
                            {{
                                dayjs(user.created_at).format(
                                    'DD.MM.YYYY HH.mm',
                                )
                            }}
                        </td>
                        <th>
                            <!-- Actions -->
                            <NuxtLink
                                :to="`/customers/${user.sb_user_id}`"
                                class="btn btn-circle btn-sm"
                            >
                                <Icon icon="heroicons:eye" class="w-4 h-4" />
                            </NuxtLink>
                        </th>
                    </tr>
                </tbody>
            </table>
            <!-- Pagination Controls -->
            <div class="flex justify-center my-4">
                <div class="join">
                    <button
                        class="join-item btn"
                        :disabled="page === 1"
                        @click="prevPage"
                    >
                        «
                    </button>
                    <button class="join-item btn">
                        Page {{ page }} of {{ totalPages }}
                    </button>
                    <button
                        class="join-item btn"
                        :disabled="page === totalPages"
                        @click="nextPage"
                    >
                        »
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref, onMounted, watch} from 'vue';
import Breadcrumbs from '~/components/Breadcrumbs.vue';
import {Icon} from '@iconify/vue';
import dayjs from 'dayjs';

interface Account {
    sb_user_id: string;
    first_name?: string;
    name?: string;
    last_name?: string;
    avatar?: string;
    email: string;
    created_at: string;
}

const users = ref<Account[]>([]);
const page = ref(1);
const pageSize = ref(10);
const total = ref(0);
const totalPages = ref(0);
const searchQuery = ref('');
const defaultAvatarUrl = 'https://avatar.iran.liara.run/public/37';

const sortBy = ref('email');
const sortOrder = ref<'asc' | 'desc'>('asc');

const fetchUsers = async () => {
    try {
        const response = await $fetch('/api/users', {
            params: {
                page: page.value,
                pageSize: pageSize.value,
                search: searchQuery.value,
                sortBy: sortBy.value,
                sortOrder: sortOrder.value,
            },
        });

        users.value = response.users as Account[];
        total.value = response.total;
        totalPages.value = Math.ceil(total.value / pageSize.value);
    } catch (error) {
        console.error('Error fetching users:', error);
    }
};

const getUserName = (user: Account) => {
    if (user.first_name || user.last_name) {
        return `${user.last_name || ''} ${user.first_name || ''}`.trim();
    } else {
        return user.email;
    }
};

onMounted(() => {
    fetchUsers();
});

watch([page, sortBy, sortOrder], () => {
    fetchUsers();
});

const prevPage = () => {
    if (page.value > 1) {
        page.value--;
    }
};

const nextPage = () => {
    if (page.value < totalPages.value) {
        page.value++;
    }
};

const onSearch = () => {
    page.value = 1;
    fetchUsers();
};

const toggleSort = (column: string) => {
    if (sortBy.value === column) {
        sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc';
    } else {
        sortBy.value = column;
        sortOrder.value = 'asc';
    }
    page.value = 1;
};
</script>
