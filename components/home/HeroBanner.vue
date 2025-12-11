<script setup lang="ts">
</script>

<template>
  <div class="relative bg-indigo-900 text-white overflow-hidden">
    <div class="absolute inset-0">
      <img 
        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
        alt="Hero Background" 
        class="w-full h-full object-cover opacity-30"
      />
    </div>
    <div class="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 flex flex-col items-center text-center">
      <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
        Summer Collection 2025
      </h1>
      <p class="mt-6 text-xl text-indigo-100 max-w-3xl">
        Discover the latest trends in fashion. Sustainable materials, timeless designs, and premium quality for the modern lifestyle.
      </p>
      <div class="mt-10">
        <NuxtLink 
          to="/products" 
          class="inline-block bg-white text-indigo-900 py-3 px-8 rounded-md font-medium hover:bg-indigo-50 transition-colors shadow-lg"
        >
          Shop Now
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

