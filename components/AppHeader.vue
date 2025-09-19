<template>
    <div class="bg-base-100 sticky top-0 lg:h-[90px] shadow-sm z-20">
        <div class="container mx-auto p-4">
            <header>
                <div
                    class="navbar-center flex items-center gap-5 w-full justify-between"
                >
                    <NuxtLink to="/" class="w-[180px]">
                        <IconHolidayo />
                    </NuxtLink>
                    <ul
                        class="menu hidden lg:flex menu-horizontal text-base font-medium w-full justify-center"
                    >
                        <li>
                            <NuxtLink
                                :class="{active: isActive('/orders')}"
                                to="/orders"
                            >
                                Objednávky
                            </NuxtLink>
                        </li>
                        <li>
                            <NuxtLink
                                :class="{active: isActive('/customers')}"
                                to="/customers"
                            >
                                Zákazníci
                            </NuxtLink>
                        </li>
                        <li>
                            <NuxtLink
                                :class="{active: isActive('/business-cases')}"
                                to="/business-cases"
                            >
                                Business cases
                            </NuxtLink>
                        </li>
                        <li>
                            <NuxtLink
                                :class="{active: isActive('/chat')}"
                                to="/chat"
                            >
                                Chat
                            </NuxtLink>
                        </li>
                        <li>
                            <NuxtLink
                                :class="{active: isActive('/vacation-search')}"
                                to="/vacation-search"
                            >
                                Vacation Search
                            </NuxtLink>
                        </li>
                        <li>
                            <NuxtLink
                                to="/tools"
                                :class="{active: isActive('/tools')}"
                                >Tools</NuxtLink
                            >
                        </li>
                    </ul>
                    <div class="flex gap-4 items-center">
                        <label class="swap swap-rotate">
                            <input
                                type="checkbox"
                                class="theme-controller"
                                value="dark"
                            />
                            <Icon
                                icon="heroicons:moon"
                                class="w-6 h-6 swap-on fill-current"
                            />
                            <Icon
                                icon="heroicons:sun"
                                class="w-6 h-6 swap-off fill-current"
                            />
                        </label>
                        <div class="avatar">
                            <div class="w-8 h-8 rounded-full">
                                <img
                                    src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                                />
                            </div>
                        </div>
                        <div class="drawer drawer-end lg:hidden">
                            <input
                                id="my-drawer-4"
                                type="checkbox"
                                class="drawer-toggle"
                            />
                            <div class="drawer-content">
                                <!-- Page content here -->
                                <label
                                    for="my-drawer-4"
                                    class="lg:hidden drawer-button btn btn-circle bg-transparent"
                                >
                                    <!-- hamburger icon -->
                                    <svg
                                        class="swap-off fill-current"
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 512 512"
                                    >
                                        <path
                                            d="M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z"
                                        />
                                    </svg>
                                </label>
                            </div>
                            <div class="drawer-side">
                                <label
                                    for="my-drawer-4"
                                    aria-label="close sidebar"
                                    class="drawer-overlay"
                                />
                                <ul
                                    class="menu bg-base-200 text-base-content min-h-full w-80 p-4 justify-center"
                                >
                                    <!-- Sidebar content here -->
                                    <li>
                                        <NuxtLink
                                            :class="{
                                                active: isActive('/orders'),
                                            }"
                                            to="/orders"
                                        >
                                            Objednávky
                                        </NuxtLink>
                                    </li>
                                    <li>
                                        <NuxtLink
                                            :class="{
                                                active: isActive('/customers'),
                                            }"
                                            to="/customers"
                                        >
                                            Zákazníci
                                        </NuxtLink>
                                    </li>
                                    <li>
                                        <NuxtLink
                                            :class="{
                                                active: isActive(
                                                    '/business-cases',
                                                ),
                                            }"
                                            to="/business-cases"
                                        >
                                            Business cases
                                        </NuxtLink>
                                    </li>
                                    <li>
                                        <NuxtLink
                                            :class="{active: isActive('/chat')}"
                                            to="/chat"
                                        >
                                            Chat
                                        </NuxtLink>
                                    </li>
                                    <li>
                                        <NuxtLink
                                            :class="{
                                                active: isActive(
                                                    '/vacation-search',
                                                ),
                                            }"
                                            to="/vacation-search"
                                        >
                                            Vacation Search
                                        </NuxtLink>
                                    </li>
                                    <li>
                                        <NuxtLink
                                            to="/tools"
                                            :class="{
                                                active: isActive('/tools'),
                                            }"
                                        >
                                            Tools
                                        </NuxtLink>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    </div>
</template>

<script>
import IconHolidayo from '~/assets/icons/icon-holidayo.svg';

const supabase = useSupabaseClient();

export default {
    components: {
        IconHolidayo,
    },
    setup() {
        const route = useRoute();

        const isActive = path => {
            return route.path === path;
        };

        return {
            isActive,
        };
    },
    methods: {
        async logout() {
            const {error} = await supabase.auth.signOut();
            if (error) {
                console.error('Error logging out:', error.message);
            } else {
                window.location.reload();
            }
        },
    },
};
</script>
