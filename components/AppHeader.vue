<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { ShoppingCart, Menu, X, Search, User } from 'lucide-vue-next';
import { useCartStore } from '~/stores/cart';

const isMenuOpen = ref(false);
const isSearchOpen = ref(false);
const searchQuery = ref('');
const cartStore = useCartStore();
const router = useRouter();

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value;
  if (isSearchOpen.value) {
    // Focus logic could go here
  }
};

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ path: '/products', query: { q: searchQuery.value } });
    searchQuery.value = '';
    isSearchOpen.value = false;
  }
};

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/products' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];
</script>

<template>
  <header class="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
    <nav class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Mobile menu button -->
        <div class="flex items-center sm:hidden">
          <button
            @click="toggleMenu"
            class="p-2 rounded-md text-gray-600 hover:text-gray-900 focus:outline-none"
          >
            <Menu v-if="!isMenuOpen" class="h-6 w-6" />
            <X v-else class="h-6 w-6" />
          </button>
        </div>

        <!-- Logo -->
        <div class="flex-shrink-0 flex items-center">
          <NuxtLink to="/" class="text-2xl font-bold text-indigo-600">
            Aura & Co.
          </NuxtLink>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden sm:flex sm:space-x-8">
          <NuxtLink
            v-for="item in navigation"
            :key="item.name"
            :to="item.href"
            class="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            active-class="text-indigo-600"
          >
            {{ item.name }}
          </NuxtLink>
        </div>

        <!-- Right side icons -->
        <div class="flex items-center space-x-4">
          
          <!-- Search Icon & Input -->
          <div class="relative flex items-center">
             <div v-if="isSearchOpen" class="absolute right-0 top-1/2 transform -translate-y-1/2 mr-10 w-48 sm:w-64">
                <input 
                  v-model="searchQuery"
                  @keyup.enter="handleSearch"
                  type="text" 
                  placeholder="Search products..." 
                  class="w-full pl-4 pr-4 py-1 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  autoFocus
                />
             </div>
             <button @click="toggleSearch" class="p-2 text-gray-600 hover:text-indigo-600 transition-colors z-10">
               <Search class="h-5 w-5" />
             </button>
          </div>

          <NuxtLink to="/account" class="p-2 text-gray-600 hover:text-indigo-600 transition-colors hidden sm:block">
            <User class="h-5 w-5" />
          </NuxtLink>
          <NuxtLink to="/cart" class="p-2 text-gray-600 hover:text-indigo-600 transition-colors relative">
            <ShoppingCart class="h-5 w-5" />
            <span
              v-if="cartStore.totalItems > 0"
              class="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full"
            >
              {{ cartStore.totalItems }}
            </span>
          </NuxtLink>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu -->
    <div v-show="isMenuOpen" class="sm:hidden border-t border-gray-200">
      <div class="pt-2 pb-3 space-y-1 px-4">
        <NuxtLink
          v-for="item in navigation"
          :key="item.name"
          :to="item.href"
          class="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-50"
          active-class="bg-indigo-50 text-indigo-600"
          @click="isMenuOpen = false"
        >
          {{ item.name }}
        </NuxtLink>
         <NuxtLink
          to="/account"
          class="block px-3 py-2 rounded-md text-base font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-50"
          active-class="bg-indigo-50 text-indigo-600"
          @click="isMenuOpen = false"
        >
          My Account
        </NuxtLink>
      </div>
    </div>
  </header>
</template>
