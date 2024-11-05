<template>
    <div>
        <NuxtLayout>
            <NuxtPage />
            <Toaster />
        </NuxtLayout>
    </div>
</template>

<script setup lang="ts">
import {Toaster} from '@steveyuowo/vue-hot-toast';
import '@steveyuowo/vue-hot-toast/vue-hot-toast.css';
</script>
