<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { products } from '~/data/mock';
import { useCartStore } from '~/stores/cart';
import type { Product, ProductVariant } from '~/types';
import { Check, Star } from 'lucide-vue-next';

const route = useRoute();
const cartStore = useCartStore();

const productId = route.params.id as string;
const product = computed(() => products.find(p => p.id === productId));

// State for selected options
const selectedOptions = ref<Record<string, string>>({});

// Initialize selected options with first variant or defaults
if (product.value && product.value.variants.length > 0) {
  const firstVariant = product.value.variants[0];
  firstVariant.selectedOptions.forEach(opt => {
    selectedOptions.value[opt.name] = opt.value;
  });
}

// Find current variant based on selected options
const currentVariant = computed(() => {
  if (!product.value) return null;
  return product.value.variants.find(variant => 
    variant.selectedOptions.every(opt => selectedOptions.value[opt.name] === opt.value)
  );
});

const currentImage = ref(product.value?.images[0]?.src);

const updateOption = (name: string, value: string) => {
  selectedOptions.value[name] = value;
};

const addToCart = () => {
  if (product.value && currentVariant.value) {
    cartStore.addToCart(currentVariant.value, product.value);
    // Show toast or feedback
    alert('Added to cart!');
  }
};

const price = computed(() => {
  const p = currentVariant.value ? currentVariant.value.price : product.value?.price;
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(p || 0);
});

// Mock Reviews
const reviews = [
  { id: 1, author: 'Jane D.', rating: 5, date: '2023-10-15', content: 'Absolutely love this! Fits perfectly.' },
  { id: 2, author: 'John S.', rating: 4, date: '2023-10-10', content: 'Good quality, fast shipping.' },
];
</script>

<template>
  <div v-if="product" class="bg-white">
    <div class="pt-6 pb-16 sm:pb-24">
      <!-- Breadcrumbs -->
      <nav aria-label="Breadcrumb" class="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <ol role="list" class="flex items-center space-x-4">
          <li>
            <NuxtLink to="/" class="text-sm font-medium text-gray-500 hover:text-gray-900">Home</NuxtLink>
          </li>
          <li>
            <svg class="flex-shrink-0 h-5 w-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
            </svg>
          </li>
          <li>
            <NuxtLink to="/products" class="text-sm font-medium text-gray-500 hover:text-gray-900">Products</NuxtLink>
          </li>
          <li>
            <svg class="flex-shrink-0 h-5 w-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
            </svg>
          </li>
          <li class="text-sm font-medium text-gray-900" aria-current="page">{{ product.title }}</li>
        </ol>
      </nav>

      <div class="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div class="lg:grid lg:grid-cols-2 lg:gap-x-8 lg:items-start">
          
          <!-- Image Gallery -->
          <div class="flex flex-col-reverse">
            <!-- Image Selector (Thumbnails) -->
            <div class="mt-6 w-full max-w-2xl mx-auto block lg:max-w-none">
              <div class="flex space-x-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:gap-6 lg:space-x-0 lg:pb-0">
                <button 
                  v-for="(image, idx) in product.images" 
                  :key="idx" 
                  class="relative h-24 w-24 flex-shrink-0 bg-white rounded-md flex items-center justify-center text-sm font-medium uppercase text-gray-900 cursor-pointer hover:bg-gray-50 focus:outline-none focus:ring focus:ring-offset-4 focus:ring-opacity-50"
                  @click="currentImage = image.src"
                >
                  <span class="sr-only">View image {{ idx + 1 }}</span>
                  <span class="absolute inset-0 rounded-md overflow-hidden">
                    <img :src="image.src" :alt="image.altText" class="w-full h-full object-center object-cover" />
                  </span>
                  <span :class="[currentImage === image.src ? 'ring-indigo-500' : 'ring-transparent', 'absolute inset-0 rounded-md ring-2 ring-offset-2 pointer-events-none']" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div class="w-full aspect-w-1 aspect-h-1">
              <img :src="currentImage || product.images[0]?.src" :alt="product.title" class="w-full h-full object-center object-cover sm:rounded-lg" />
            </div>
          </div>

          <!-- Product Info -->
          <div class="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
            <h1 class="text-3xl font-extrabold tracking-tight text-gray-900">{{ product.title }}</h1>
            
            <div class="mt-3">
              <p class="text-3xl text-gray-900">{{ price }}</p>
            </div>

            <!-- Reviews -->
            <div class="mt-3">
              <div class="flex items-center">
                <div class="flex items-center">
                  <Star v-for="rating in [0, 1, 2, 3, 4]" :key="rating" :class="[product.rating > rating ? 'text-yellow-400' : 'text-gray-300', 'h-5 w-5 flex-shrink-0']" aria-hidden="true" fill="currentColor" />
                </div>
                <p class="sr-only">{{ product.rating }} out of 5 stars</p>
                <a href="#reviews" class="ml-3 text-sm font-medium text-indigo-600 hover:text-indigo-500">{{ product.reviewCount }} reviews</a>
              </div>
            </div>

            <div class="mt-6">
              <div class="text-base text-gray-700 space-y-6" v-html="product.description"></div>
            </div>

            <div class="mt-6">
              <!-- Variant Selectors -->
              <div v-for="option in product.options" :key="option.name" class="mt-4">
                <h3 class="text-sm text-gray-900 font-medium">{{ option.name }}</h3>
                <div class="mt-2 flex items-center space-x-3">
                  <button 
                    v-for="value in option.values" 
                    :key="value"
                    @click="updateOption(option.name, value)"
                    :class="[
                      selectedOptions[option.name] === value 
                        ? 'bg-indigo-600 border-transparent text-white hover:bg-indigo-700' 
                        : 'bg-white border-gray-300 text-gray-900 hover:bg-gray-50',
                      'border rounded-md py-3 px-3 flex items-center justify-center text-sm font-medium uppercase sm:flex-1 cursor-pointer focus:outline-none'
                    ]"
                  >
                    {{ value }}
                  </button>
                </div>
              </div>

              <div class="mt-10 flex sm:flex-col1">
                <button 
                  type="submit" 
                  class="w-full bg-indigo-600 border border-transparent rounded-md py-3 px-8 flex items-center justify-center text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500 sm:max-w-xs sm:w-full"
                  :disabled="!currentVariant?.available"
                  @click="addToCart"
                >
                  {{ currentVariant?.available ? 'Add to bag' : 'Out of stock' }}
                </button>
              </div>
            </div>

            <section aria-labelledby="details-heading" class="mt-12">
              <h2 id="details-heading" class="sr-only">Additional details</h2>
              <div class="border-t divide-y divide-gray-200">
                <div class="py-4">
                   <h3 class="font-medium text-gray-900">Features</h3>
                   <ul class="mt-4 pl-4 list-disc text-sm text-gray-600">
                     <li>Premium materials</li>
                     <li>Handcrafted</li>
                     <li>Ethically sourced</li>
                   </ul>
                </div>
              </div>
            </section>
          </div>
        </div>
        
        <!-- Reviews Section -->
        <div id="reviews" class="mt-16 pt-10 border-t border-gray-200">
           <h3 class="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h3>
           <div class="space-y-8">
             <div v-for="review in reviews" :key="review.id" class="flex space-x-4">
               <div class="flex-shrink-0">
                 <div class="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500">
                    {{ review.author.charAt(0) }}
                 </div>
               </div>
               <div>
                 <div class="flex items-center mb-1">
                   <h4 class="text-sm font-bold text-gray-900 mr-2">{{ review.author }}</h4>
                   <span class="text-xs text-gray-500">{{ review.date }}</span>
                 </div>
                 <div class="flex items-center mb-2">
                    <Star v-for="r in 5" :key="r" :class="[review.rating >= r ? 'text-yellow-400' : 'text-gray-300', 'h-4 w-4']" fill="currentColor" />
                 </div>
                 <p class="text-sm text-gray-600">{{ review.content }}</p>
               </div>
             </div>
           </div>
        </div>

      </div>
    </div>
  </div>
  <div v-else class="container mx-auto px-4 py-32 text-center">
    <h1 class="text-2xl font-bold text-gray-900">Product not found</h1>
    <NuxtLink to="/products" class="mt-4 inline-block text-indigo-600 hover:text-indigo-500">
      Back to shop
    </NuxtLink>
  </div>
</template>
