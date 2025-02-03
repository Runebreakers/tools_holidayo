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


<style>
 .no-scrollbar::-webkit-scrollbar {
          display: none;
      }
     /* Hide scrollbar for IE, Edge and Firefox */
      .no-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
    }
</style>