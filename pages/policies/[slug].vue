<script setup lang="ts">
import { useRoute } from 'vue-router';
import { computed } from 'vue';

const route = useRoute();
const slug = route.params.slug as string;

const policies: Record<string, { title: string, content: string }> = {
  privacy: {
    title: 'Privacy Policy',
    content: `
      <p>Your privacy is important to us. This policy explains how we collect and use your data.</p>
      <h3>Information We Collect</h3>
      <p>We collect information you provide directly to us, such as when you create an account or make a purchase.</p>
      <h3>How We Use Your Information</h3>
      <p>We use your information to process transactions, send updates, and improve our services.</p>
    `
  },
  terms: {
    title: 'Terms of Service',
    content: `
      <p>By using our website, you agree to these terms.</p>
      <h3>Use of Services</h3>
      <p>You agree to use our services only for lawful purposes.</p>
      <h3>Intellectual Property</h3>
      <p>All content on this site is our property.</p>
    `
  },
  shipping: {
    title: 'Shipping & Returns',
    content: `
      <h3>Shipping Policy</h3>
      <p>We ship worldwide. Standard shipping takes 5-7 business days.</p>
      <h3>Return Policy</h3>
      <p>If you are not satisfied with your purchase, you can return it within 30 days for a full refund.</p>
    `
  }
};

const policy = computed(() => policies[slug] || { title: 'Policy Not Found', content: 'The requested policy could not be found.' });
</script>

<template>
  <div class="bg-white py-16 px-4 overflow-hidden sm:px-6 lg:px-8 lg:py-24">
    <div class="relative max-w-xl mx-auto">
      <div class="text-center">
        <h2 class="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{{ policy.title }}</h2>
      </div>
      <div class="mt-12 text-lg text-gray-500 prose prose-indigo mx-auto" v-html="policy.content"></div>
    </div>
  </div>
</template>

