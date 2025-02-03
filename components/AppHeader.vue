<template>
    <div class="bg-base-100 sticky top-0 z-10 h-[90px]">
        <div class="container mx-auto p-4 space-y-8">
            <header>
                <div
                    class="navbar-center hidden lg:flex items-center gap-5 w-full justify-evenly"
                >
                    <NuxtLink to="/" class="w-[180px]">
                        <IconHolidayo />
                    </NuxtLink>
                    <ul
                        class="menu menu-horizontal text-base font-medium w-full justify-center"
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
                        <!-- <li>
                            <NuxtLink
                                :class="{active: isActive('/business-cases')}"
                                to="/business-cases"
                            >
                                Business cases
                            </NuxtLink>
                        </li> -->
                        <li>
                            <NuxtLink
                                :class="{active: isActive('/chat')}"
                                to="/chat"
                            >
                                Chat
                            </NuxtLink>
                        </li>
                    </ul>
                    <div class="flex gap-4 items-center">
                        <Icon
                            icon="heroicons:magnifying-glass"
                            class="w-6 h-6"
                        />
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
