<script setup lang="ts">
import { products } from '~/data/mock';
// Just showing first 4 products as featured for now
const featuredProducts = products.slice(0, 4);
</script>

<template>
  <section class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-3xl font-bold tracking-tight text-gray-900">Featured Products</h2>
        <NuxtLink to="/products" class="text-indigo-600 hover:text-indigo-500 font-medium">
          View all &rarr;
        </NuxtLink>
      </div>
      
      <div class="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
        <ProductCard 
          v-for="product in featuredProducts" 
          :key="product.id" 
          :product="product" 
        />
      </div>
    </div>
  </section>
</template>

