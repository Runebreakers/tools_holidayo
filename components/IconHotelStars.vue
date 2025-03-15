<template>
    <div class="flex gap-1">
      <Icon
        v-for="index in totalStars"
        :key="index"
        icon="tabler:star-filled"
        class="text-yellow-500 h-6 w-6"
      />
    </div>
  </template>
  
  <script setup>
  const props = defineProps({
    totalStars: {
      type: Number,
      default: 5,
      validator: (value) => value >= 1 && value <= 5
    }
  })
  </script>
  