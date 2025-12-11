<script setup lang="ts">
import { Facebook, Twitter, Instagram, Mail } from 'lucide-vue-next';

const currentYear = new Date().getFullYear();

const footerLinks = {
  shop: [
    { name: 'New Arrivals', href: '/products?sort=newest' },
    { name: 'Best Sellers', href: '/products?tag=bestseller' },
    { name: 'All Products', href: '/products' },
    { name: 'Sale', href: '/products?on_sale=true' },
  ],
  support: [
    { name: 'Contact Us', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Shipping & Returns', href: '/policies/shipping' },
    { name: 'Privacy Policy', href: '/policies/privacy' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Terms of Service', href: '/policies/terms' },
  ],
};
</script>

<template>
  <footer class="bg-gray-900 text-white">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        <!-- Brand Info -->
        <div>
          <h3 class="text-xl font-bold mb-4">Aura & Co.</h3>
          <p class="text-gray-400 text-sm mb-4">
            Your one-stop shop for premium quality products. We believe in sustainable fashion and customer satisfaction.
          </p>
          <div class="flex space-x-4">
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <Facebook class="h-5 w-5" />
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <Twitter class="h-5 w-5" />
            </a>
            <a href="#" class="text-gray-400 hover:text-white transition-colors">
              <Instagram class="h-5 w-5" />
            </a>
          </div>
        </div>

        <!-- Shop Links -->
        <div>
          <h4 class="text-lg font-semibold mb-4">Shop</h4>
          <ul class="space-y-2">
            <li v-for="link in footerLinks.shop" :key="link.name">
              <NuxtLink :to="link.href" class="text-gray-400 hover:text-white text-sm transition-colors">
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Support Links -->
        <div>
          <h4 class="text-lg font-semibold mb-4">Support</h4>
          <ul class="space-y-2">
            <li v-for="link in footerLinks.support" :key="link.name">
              <NuxtLink :to="link.href" class="text-gray-400 hover:text-white text-sm transition-colors">
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h4 class="text-lg font-semibold mb-4">Stay in the loop</h4>
          <p class="text-gray-400 text-sm mb-4">Subscribe to our newsletter for exclusive offers and updates.</p>
          <form @submit.prevent class="flex flex-col space-y-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              class="px-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button 
              type="submit" 
              class="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium flex items-center justify-center gap-2"
            >
              <Mail class="h-4 w-4" />
              Subscribe
            </button>
          </form>
        </div>

      </div>
      
      <div class="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
        <p class="text-gray-500 text-sm">&copy; {{ currentYear }} Aura & Co. All rights reserved.</p>
        <div class="flex space-x-4 mt-4 md:mt-0">
           <!-- Trust Badges (SVGs or Icons) -->
           <div class="h-8 w-12 bg-gray-800 rounded flex items-center justify-center text-xs text-gray-500">VISA</div>
           <div class="h-8 w-12 bg-gray-800 rounded flex items-center justify-center text-xs text-gray-500">MC</div>
           <div class="h-8 w-12 bg-gray-800 rounded flex items-center justify-center text-xs text-gray-500">AMEX</div>
           <div class="h-8 w-12 bg-gray-800 rounded flex items-center justify-center text-xs text-gray-500">PayPal</div>
        </div>
      </div>
    </div>
  </footer>
</template>

