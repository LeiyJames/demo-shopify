<script setup lang="ts">
import { ref } from 'vue';

const user = ref({
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phone: '+1 (555) 123-4567',
  address: '123 Main St, Springfield, IL 62701, USA',
  memberSince: 'January 2023',
  orders: [
    { id: '#1001', date: 'Oct 15, 2023', total: '$120.00', status: 'Delivered' },
    { id: '#1002', date: 'Nov 02, 2023', total: '$45.50', status: 'Processing' },
    { id: '#1003', date: 'Dec 10, 2023', total: '$210.00', status: 'Shipped' },
  ]
});
</script>

<template>
  <div class="bg-gray-50 min-h-screen py-12">
    <div class="container mx-auto px-4 sm:px-6 lg:px-8">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl font-extrabold text-gray-900 mb-8">My Account</h1>

        <!-- Profile Header -->
        <div class="bg-white shadow overflow-hidden sm:rounded-lg mb-8">
          <div class="px-4 py-5 sm:px-6 flex items-center space-x-5">
            <div class="flex-shrink-0">
              <img class="h-20 w-20 rounded-full object-cover border-2 border-indigo-100" :src="user.avatar" alt="User avatar" />
            </div>
            <div>
              <h3 class="text-xl font-bold text-gray-900">{{ user.firstName }} {{ user.lastName }}</h3>
              <p class="text-sm text-gray-500">Member since {{ user.memberSince }}</p>
            </div>
          </div>
          
          <div class="border-t border-gray-200">
            <dl>
              <div class="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">Full name</dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{{ user.firstName }} {{ user.lastName }}</dd>
              </div>
              <div class="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">Email address</dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{{ user.email }}</dd>
              </div>
              <div class="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">Phone number</dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{{ user.phone }}</dd>
              </div>
               <div class="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt class="text-sm font-medium text-gray-500">Shipping Address</dt>
                <dd class="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{{ user.address }}</dd>
              </div>
            </dl>
          </div>
        </div>

        <!-- Order History -->
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Order History</h2>
        <div class="bg-white shadow overflow-hidden sm:rounded-md">
          <ul role="list" class="divide-y divide-gray-200">
            <li v-for="order in user.orders" :key="order.id">
              <div class="px-4 py-4 sm:px-6 hover:bg-gray-50 transition-colors cursor-pointer">
                <div class="flex items-center justify-between">
                  <p class="text-sm font-medium text-indigo-600 truncate">Order {{ order.id }}</p>
                  <div class="ml-2 flex-shrink-0 flex">
                    <p class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800" v-if="order.status === 'Delivered'">
                      {{ order.status }}
                    </p>
                    <p class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800" v-else-if="order.status === 'Processing'">
                      {{ order.status }}
                    </p>
                    <p class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800" v-else>
                      {{ order.status }}
                    </p>
                  </div>
                </div>
                <div class="mt-2 sm:flex sm:justify-between">
                  <div class="sm:flex">
                    <p class="flex items-center text-sm text-gray-500">
                      Placed on {{ order.date }}
                    </p>
                  </div>
                  <div class="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                    <p class="font-medium text-gray-900">Total: {{ order.total }}</p>
                  </div>
                </div>
              </div>
            </li>
          </ul>
        </div>

      </div>
    </div>
  </div>
</template>
