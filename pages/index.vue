<script setup lang="ts">
import HeroBanner from '~/components/home/HeroBanner.vue';
import FeaturedCollection from '~/components/home/FeaturedCollection.vue';
import { categories } from '~/data/mock';

useHead({
  title: 'Home | Aura & Co.',
  meta: [
    { name: 'description', content: 'Welcome to our store.' }
  ]
});
</script>

<template>
  <div>
    <HeroBanner />
    
    <!-- Categories Section -->
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold tracking-tight text-gray-900 mb-8">Shop by Category</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <NuxtLink 
            v-for="category in categories" 
            :key="category.id"
            :to="`/products?category=${category.handle}`"
            class="group relative h-64 overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow"
          >
            <img 
              :src="category.image" 
              :alt="category.title" 
              class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div class="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-40 transition-opacity flex items-center justify-center">
              <h3 class="text-2xl font-bold text-white">{{ category.title }}</h3>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <FeaturedCollection />
    
    <!-- Promotions / Newsletter -->
    <section class="bg-indigo-600 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold text-white mb-4">Get 20% Off Your First Order</h2>
        <p class="text-indigo-100 mb-8 max-w-2xl mx-auto">
          Join our newsletter and be the first to know about new arrivals, sales, and exclusive offers.
        </p>
        <form class="max-w-md mx-auto flex gap-4">
          <input 
            type="email" 
            placeholder="Enter your email" 
            class="flex-grow px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button 
            type="submit" 
            class="bg-gray-900 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-800 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

