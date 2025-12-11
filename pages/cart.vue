<script setup lang="ts">
import { useCartStore } from '~/stores/cart';
import { Trash2, Minus, Plus, ArrowRight } from 'lucide-vue-next';
import { computed } from 'vue';

const cartStore = useCartStore();

const subtotal = computed(() => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cartStore.subtotal);
});

const shippingEstimate = 5.00;
const taxEstimate = cartStore.subtotal * 0.08;

const total = computed(() => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cartStore.subtotal + shippingEstimate + taxEstimate);
});

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
};
</script>

<template>
  <div class="bg-white">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 class="text-3xl font-extrabold tracking-tight text-gray-900 mb-8">Shopping Cart</h1>
      
      <div v-if="cartStore.items.length > 0" class="mt-12 lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start xl:gap-x-16">
        
        <!-- Cart Items List -->
        <section aria-labelledby="cart-heading" class="lg:col-span-7">
          <h2 id="cart-heading" class="sr-only">Items in your shopping cart</h2>
          <ul role="list" class="border-t border-b border-gray-200 divide-y divide-gray-200">
            <li v-for="item in cartStore.items" :key="item.id" class="flex py-6 sm:py-10">
              <div class="flex-shrink-0">
                <img 
                  :src="item.image" 
                  :alt="item.productTitle" 
                  class="w-24 h-24 rounded-md object-center object-cover sm:w-32 sm:h-32"
                />
              </div>

              <div class="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                <div class="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                  <div>
                    <div class="flex justify-between">
                      <h3 class="text-sm">
                        <NuxtLink :to="`/products/${item.productHandle}`" class="font-medium text-gray-700 hover:text-gray-800">
                          {{ item.productTitle }}
                        </NuxtLink>
                      </h3>
                    </div>
                    <div class="mt-1 flex text-sm">
                      <p class="text-gray-500">{{ item.title }}</p>
                    </div>
                    <p class="mt-1 text-sm font-medium text-gray-900">{{ formatPrice(item.price) }}</p>
                  </div>

                  <div class="mt-4 sm:mt-0 sm:pr-9">
                    <label :for="`quantity-${item.id}`" class="sr-only">Quantity, {{ item.productTitle }}</label>
                    <div class="flex items-center border border-gray-300 rounded-md w-32">
                       <button 
                         @click="cartStore.updateQuantity(item.id, item.quantity - 1)"
                         class="px-3 py-1 text-gray-600 hover:bg-gray-100"
                       >
                         <Minus class="h-4 w-4" />
                       </button>
                       <input 
                         type="number" 
                         :id="`quantity-${item.id}`" 
                         :value="item.quantity"
                         readonly
                         class="w-12 text-center border-none focus:ring-0 text-sm"
                       />
                       <button 
                         @click="cartStore.updateQuantity(item.id, item.quantity + 1)"
                         class="px-3 py-1 text-gray-600 hover:bg-gray-100"
                       >
                         <Plus class="h-4 w-4" />
                       </button>
                    </div>

                    <div class="absolute top-0 right-0">
                      <button 
                        @click="cartStore.removeFromCart(item.id)" 
                        type="button" 
                        class="-m-2 p-2 inline-flex text-gray-400 hover:text-gray-500"
                      >
                        <span class="sr-only">Remove</span>
                        <Trash2 class="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </section>

        <!-- Order Summary -->
        <section aria-labelledby="summary-heading" class="mt-16 bg-gray-50 rounded-lg px-4 py-6 sm:p-6 lg:p-8 lg:mt-0 lg:col-span-5">
          <h2 id="summary-heading" class="text-lg font-medium text-gray-900">Order summary</h2>

          <dl class="mt-6 space-y-4">
            <div class="flex items-center justify-between">
              <dt class="text-sm text-gray-600">Subtotal</dt>
              <dd class="text-sm font-medium text-gray-900">{{ subtotal }}</dd>
            </div>
            <div class="flex items-center justify-between border-t border-gray-200 pt-4">
              <dt class="flex items-center text-sm text-gray-600">
                <span>Shipping estimate</span>
              </dt>
              <dd class="text-sm font-medium text-gray-900">{{ formatPrice(shippingEstimate) }}</dd>
            </div>
            <div class="flex items-center justify-between border-t border-gray-200 pt-4">
              <dt class="flex text-sm text-gray-600">
                <span>Tax estimate</span>
              </dt>
              <dd class="text-sm font-medium text-gray-900">{{ formatPrice(taxEstimate) }}</dd>
            </div>
            <div class="flex items-center justify-between border-t border-gray-200 pt-4">
              <dt class="text-base font-medium text-gray-900">Order total</dt>
              <dd class="text-base font-medium text-gray-900">{{ total }}</dd>
            </div>
          </dl>

          <div class="mt-6">
            <NuxtLink 
              to="/checkout" 
              class="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500 flex items-center justify-center gap-2"
            >
              Checkout
              <ArrowRight class="h-4 w-4" />
            </NuxtLink>
          </div>
        </section>
      </div>

      <!-- Empty Cart State -->
      <div v-else class="text-center py-16 bg-gray-50 rounded-lg">
         <h2 class="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
         <p class="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
         <NuxtLink 
           to="/products" 
           class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700"
         >
           Start Shopping
         </NuxtLink>
      </div>
    </div>
  </div>
</template>

