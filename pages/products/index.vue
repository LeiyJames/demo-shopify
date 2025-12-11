<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { products, categories } from '~/data/mock';
import { Filter } from 'lucide-vue-next';
import type { Product } from '~/types';

const route = useRoute();
const router = useRouter();

// Filters state
const selectedCategory = ref<string>(route.query.category as string || '');
const searchQuery = ref<string>(route.query.q as string || '');
const sortOption = ref<string>(route.query.sort as string || 'featured');
const priceRange = ref<number>(1000); // max price filter
const isFiltersOpen = ref(false); // Mobile filter toggle

// Watch for route query changes (for search from header)
watch(() => route.query.q, (newQ) => {
  searchQuery.value = (newQ as string) || '';
});

// Update URL on filter change
watch([selectedCategory, sortOption, searchQuery], () => {
  const query: any = {
    ...route.query,
    category: selectedCategory.value || undefined,
    sort: sortOption.value,
    q: searchQuery.value || undefined
  };
  
  // Clean undefined
  Object.keys(query).forEach(key => query[key] === undefined && delete query[key]);

  router.push({ query });
});

const filteredProducts = computed(() => {
  let result = [...products];

  // Filter by Search Query
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase();
    result = result.filter(p => 
      p.title.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) ||
      p.tags.some(tag => tag.toLowerCase().includes(q))
    );
  }

  // Filter by Category
  if (selectedCategory.value) {
    const category = categories.find(c => c.handle === selectedCategory.value);
    if (category) {
       // Mock logic: assuming products have tags matching category handle (e.g. 'men', 'women')
       // Real app would filter by collection ID or handle
       result = result.filter(p => p.tags.includes(selectedCategory.value) || p.productType.toLowerCase() === selectedCategory.value);
    }
  }

  // Filter by Price
  result = result.filter(p => p.price <= priceRange.value);

  // Sorting
  switch (sortOption.value) {
    case 'price-low-high':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-high-low':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      // Mock: assumption that higher ID is newer or just reverse original
      result.reverse(); 
      break;
    default:
      // featured - keep original order
      break;
  }

  return result;
});
</script>

<template>
  <div class="bg-white">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      <!-- Mobile Filter Toggle -->
      <div class="md:hidden mb-6">
        <button 
          @click="isFiltersOpen = !isFiltersOpen"
          class="flex items-center justify-center w-full px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          <Filter class="h-4 w-4 mr-2" />
          {{ isFiltersOpen ? 'Hide Filters' : 'Show Filters' }}
        </button>
      </div>

      <div class="flex flex-col md:flex-row gap-8">
        
        <!-- Sidebar Filters -->
        <aside :class="['w-full md:w-64 flex-shrink-0', isFiltersOpen ? 'block' : 'hidden md:block']">
          <div class="space-y-6 sticky top-24">
            
            <!-- Mobile/Sidebar Search (Visible only on mobile usually, but kept for sidebar completeness) -->
            <div class="md:hidden">
               <h3 class="text-lg font-medium text-gray-900 mb-4">Search</h3>
               <input 
                  v-model="searchQuery" 
                  type="text" 
                  placeholder="Search..." 
                  class="w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border"
               />
            </div>

            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-4">Categories</h3>
              <div class="space-y-2">
                <div class="flex items-center">
                   <input 
                    type="radio" 
                    id="cat-all" 
                    value="" 
                    v-model="selectedCategory"
                    class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  />
                  <label for="cat-all" class="ml-2 text-sm text-gray-600">All Products</label>
                </div>
                <div v-for="category in categories" :key="category.id" class="flex items-center">
                  <input 
                    type="radio" 
                    :id="`cat-${category.handle}`" 
                    :value="category.handle" 
                    v-model="selectedCategory"
                    class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                  />
                  <label :for="`cat-${category.handle}`" class="ml-2 text-sm text-gray-600">{{ category.title }}</label>
                </div>
              </div>
            </div>

            <div>
              <h3 class="text-lg font-medium text-gray-900 mb-4">Sort By</h3>
              <select 
                v-model="sortOption" 
                class="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
              </select>
            </div>
            
            <div>
               <h3 class="text-lg font-medium text-gray-900 mb-4">Max Price: ${{ priceRange }}</h3>
               <input 
                 type="range" 
                 min="0" 
                 max="200" 
                 step="10" 
                 v-model.number="priceRange" 
                 class="w-full"
               />
            </div>
          </div>
        </aside>

        <!-- Product Grid -->
        <div class="flex-1">
          <div class="mb-6">
            <h1 class="text-3xl font-bold text-gray-900">
              {{ searchQuery ? `Search results for "${searchQuery}"` : (selectedCategory ? categories.find(c => c.handle === selectedCategory)?.title : 'All Products') }}
            </h1>
            <p class="text-gray-500 mt-2">{{ filteredProducts.length }} products found</p>
          </div>

          <div v-if="filteredProducts.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
             <ProductCard 
              v-for="product in filteredProducts" 
              :key="product.id" 
              :product="product" 
            />
          </div>
          <div v-else class="text-center py-12">
            <p class="text-lg text-gray-500">No products found matching your criteria.</p>
            <button 
              @click="selectedCategory = ''; priceRange = 1000; searchQuery = ''" 
              class="mt-4 text-indigo-600 font-medium hover:text-indigo-500"
            >
              Clear filters
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>
