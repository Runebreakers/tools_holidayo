<template>
    <div class="hero bg-base-200 min-h-screen max-w-screen">
        <div class="hero-content flex-col lg:flex-row-reverse">
            <div class="text-center lg:text-left">
                <div class="max-w-[325px] mx-auto">
                    <IconHolidayo />
                </div>
                <p class="py-6 md:min-w-[500px] text-center">
                    Prihlásiť sa do aplikácie a happy writing! 🚀
                </p>
            </div>
            <div class="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <form class="card-body" @submit.prevent="handleLogin">
                    <div class="form-control">
                        <label class="label">
                            <span class="label-text">Email</span>
                        </label>
                        <input
                            v-model="email"
                            type="email"
                            placeholder="email"
                            class="input input-bordered"
                            required
                        />
                    </div>
                    <div class="form-control">
                        <label class="label">
                            <span class="label-text">Password</span>
                        </label>
                        <input
                            v-model="password"
                            type="password"
                            placeholder="password"
                            class="input input-bordered"
                            required
                        />
                    </div>
                    <div class="form-control mt-6">
                        <button type="submit" class="btn btn-primary">
                            Login
                        </button>
                    </div>
                </form>
                <div
                    v-if="error"
                    class="alert alert-error fixed bottom-4 left-1/2 -translate-x-1/2 w-fit"
                >
                    <span>{{ error }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import {ref} from 'vue';
import IconHolidayo from '~/assets/icons/icon-holidayo.svg';

definePageMeta({
    layout: false,
});

const email = ref('');
const password = ref('');
const error = ref<string | null>(null);

const handleLogin = async () => {
    try {
        const loginRes = await $fetch('/api/login', {
            method: 'POST',
            body: {
                email: email.value,
                password: password.value,
            },
        });

        if (loginRes === 'success') {
            console.log('success');
            window.location.href = '/';
        } else {
            error.value = 'Invalid email or password.';
        }
    } catch (err) {
        console.error('Error logging in:', err);
        error.value = 'Invalid email or password.';
    } finally {
        if (error.value) {
            setTimeout(() => {
                error.value = null;
            }, 3000);
        }
    }
};
</script>
