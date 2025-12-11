<script setup lang="ts">
import type { Product } from '~/types';
import { computed } from 'vue';

const props = defineProps<{
  product: Product;
}>();

const price = computed(() => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(props.product.price);
});

const compareAtPrice = computed(() => {
  if (props.product.compareAtPrice) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(props.product.compareAtPrice);
  }
  return null;
});
</script>

<template>
  <NuxtLink :to="`/products/${product.id}`" class="group block">
    <div class="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg bg-gray-200 xl:aspect-w-7 xl:aspect-h-8">
      <img
        :src="product.images[0]?.src"
        :alt="product.images[0]?.altText || product.title"
        class="h-full w-full object-cover object-center group-hover:opacity-75 transition-opacity duration-300"
      />
      <div v-if="product.compareAtPrice && product.compareAtPrice > product.price" class="absolute top-2 right-2">
         <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
           Sale
         </span>
      </div>
    </div>
    <h3 class="mt-4 text-sm text-gray-700 font-medium">{{ product.title }}</h3>
    <div class="mt-1 flex items-center justify-between">
      <p class="text-lg font-medium text-gray-900">{{ price }}</p>
      <p v-if="compareAtPrice" class="text-sm font-medium text-gray-500 line-through">{{ compareAtPrice }}</p>
    </div>
  </NuxtLink>
</template>

