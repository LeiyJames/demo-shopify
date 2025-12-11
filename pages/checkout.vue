<script setup lang="ts">
import { ref, computed } from 'vue';
import { useCartStore } from '~/stores/cart';
import { Lock, Truck, CreditCard } from 'lucide-vue-next';

const cartStore = useCartStore();

const shippingMethod = ref('standard');
const paymentMethod = ref('card');

const subtotal = computed(() => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cartStore.subtotal);
});

const total = computed(() => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cartStore.subtotal + 5.00 + (cartStore.subtotal * 0.08));
});
</script>

<template>
  <div class="bg-gray-50 min-h-screen">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-3xl font-extrabold tracking-tight text-gray-900 mb-8">Checkout</h1>
        
        <div class="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
          
          <!-- Checkout Form -->
          <div class="lg:col-span-7 bg-white rounded-lg shadow-sm px-4 py-6 sm:p-6 mb-8 lg:mb-0">
            <form>
              <!-- Shipping Information -->
              <section aria-labelledby="shipping-heading" class="mb-10">
                <div class="flex items-center mb-4">
                  <Truck class="h-6 w-6 text-indigo-600 mr-2" />
                  <h2 id="shipping-heading" class="text-lg font-medium text-gray-900">Shipping Information</h2>
                </div>
                
                <div class="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                  <div class="sm:col-span-1">
                    <label for="first-name" class="block text-sm font-medium text-gray-700">First name</label>
                    <div class="mt-1">
                      <input type="text" id="first-name" name="first-name" autocomplete="given-name" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border" />
                    </div>
                  </div>

                  <div class="sm:col-span-1">
                    <label for="last-name" class="block text-sm font-medium text-gray-700">Last name</label>
                    <div class="mt-1">
                      <input type="text" id="last-name" name="last-name" autocomplete="family-name" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border" />
                    </div>
                  </div>

                  <div class="sm:col-span-2">
                    <label for="address" class="block text-sm font-medium text-gray-700">Address</label>
                    <div class="mt-1">
                      <input type="text" id="address" name="address" autocomplete="street-address" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border" />
                    </div>
                  </div>

                  <div class="sm:col-span-2">
                    <label for="city" class="block text-sm font-medium text-gray-700">City</label>
                    <div class="mt-1">
                      <input type="text" id="city" name="city" autocomplete="address-level2" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border" />
                    </div>
                  </div>
                   
                   <div class="sm:col-span-1">
                    <label for="country" class="block text-sm font-medium text-gray-700">Country</label>
                    <div class="mt-1">
                      <select id="country" name="country" autocomplete="country-name" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border">
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                      </select>
                    </div>
                  </div>

                  <div class="sm:col-span-1">
                    <label for="postal-code" class="block text-sm font-medium text-gray-700">ZIP / Postal code</label>
                    <div class="mt-1">
                      <input type="text" id="postal-code" name="postal-code" autocomplete="postal-code" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border" />
                    </div>
                  </div>
                </div>
              </section>

              <!-- Payment Information -->
               <section aria-labelledby="payment-heading">
                <div class="flex items-center mb-4">
                  <CreditCard class="h-6 w-6 text-indigo-600 mr-2" />
                  <h2 id="payment-heading" class="text-lg font-medium text-gray-900">Payment Details</h2>
                </div>
                
                <div class="space-y-4">
                   <div class="flex items-center">
                     <input id="card" name="payment-method" type="radio" checked class="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300">
                     <label for="card" class="ml-3 block text-sm font-medium text-gray-700">Credit Card</label>
                   </div>
                   <div class="bg-gray-50 p-4 rounded-md space-y-4">
                      <div class="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-4">
                        <div class="sm:col-span-4">
                           <label for="card-number" class="block text-sm font-medium text-gray-700">Card number</label>
                           <div class="mt-1">
                             <input type="text" id="card-number" name="card-number" autocomplete="cc-number" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border" placeholder="0000 0000 0000 0000" />
                           </div>
                        </div>
                        <div class="sm:col-span-2">
                           <label for="expiration-date" class="block text-sm font-medium text-gray-700">Expiration date (MM/YY)</label>
                           <div class="mt-1">
                             <input type="text" id="expiration-date" name="expiration-date" autocomplete="cc-exp" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border" placeholder="MM/YY" />
                           </div>
                        </div>
                        <div class="sm:col-span-2">
                           <label for="cvc" class="block text-sm font-medium text-gray-700">CVC</label>
                           <div class="mt-1">
                             <input type="text" id="cvc" name="cvc" autocomplete="csc" class="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm p-2 border" placeholder="123" />
                           </div>
                        </div>
                      </div>
                   </div>
                </div>
              </section>
              
              <div class="mt-10 pt-6 border-t border-gray-200">
                <button 
                  type="submit" 
                  class="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-indigo-500 flex items-center justify-center gap-2"
                >
                  <Lock class="h-4 w-4" />
                  Pay {{ total }}
                </button>
              </div>
            </form>
          </div>

          <!-- Order Summary (Sidebar) -->
          <div class="lg:col-span-5 bg-gray-50 rounded-lg px-4 py-6 sm:p-6">
            <h2 class="text-lg font-medium text-gray-900 mb-6">Order Summary</h2>
            <ul role="list" class="flex-auto overflow-y-auto divide-y divide-gray-200 mb-6 max-h-96">
               <li v-for="item in cartStore.items" :key="item.id" class="flex py-4 space-x-4">
                 <img 
                   :src="item.image" 
                   :alt="item.productTitle" 
                   class="flex-none w-16 h-16 rounded-md object-center object-cover border border-gray-200"
                 />
                 <div class="flex flex-col justify-between space-y-1">
                    <h3 class="text-sm font-medium text-gray-900">{{ item.productTitle }}</h3>
                    <p class="text-xs text-gray-500">{{ item.title }}</p>
                    <p class="text-xs text-gray-500">Qty: {{ item.quantity }}</p>
                 </div>
               </li>
            </ul>
            
             <dl class="space-y-4 border-t border-gray-200 pt-6">
              <div class="flex items-center justify-between">
                <dt class="text-sm text-gray-600">Subtotal</dt>
                <dd class="text-sm font-medium text-gray-900">{{ subtotal }}</dd>
              </div>
              <div class="flex items-center justify-between">
                <dt class="text-sm text-gray-600">Shipping</dt>
                <dd class="text-sm font-medium text-gray-900">$5.00</dd>
              </div>
              <div class="flex items-center justify-between">
                <dt class="text-sm text-gray-600">Taxes</dt>
                <dd class="text-sm font-medium text-gray-900">$12.00</dd>
              </div>
              <div class="flex items-center justify-between border-t border-gray-200 pt-4">
                <dt class="text-base font-medium text-gray-900">Total</dt>
                <dd class="text-base font-medium text-gray-900">{{ total }}</dd>
              </div>
            </dl>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

