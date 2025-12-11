import { defineStore } from 'pinia';
import type { CartItem, ProductVariant } from '~/types';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),
  getters: {
    totalItems: (state) => state.items.reduce((total, item) => total + item.quantity, 0),
    subtotal: (state) => state.items.reduce((total, item) => total + (item.price * item.quantity), 0),
  },
  actions: {
    addToCart(variant: ProductVariant, product: { title: string, handle: string, images: { src: string }[] }, quantity: number = 1) {
      const existingItem = this.items.find(item => item.id === variant.id);
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        this.items.push({
          ...variant,
          quantity,
          productTitle: product.title,
          productHandle: product.handle,
          image: product.images[0]?.src || '',
        });
      }
    },
    removeFromCart(variantId: string) {
      const index = this.items.findIndex(item => item.id === variantId);
      if (index > -1) {
        this.items.splice(index, 1);
      }
    },
    updateQuantity(variantId: string, quantity: number) {
      const item = this.items.find(item => item.id === variantId);
      if (item) {
        item.quantity = quantity;
        if (item.quantity <= 0) {
          this.removeFromCart(variantId);
        }
      }
    },
    clearCart() {
      this.items = [];
    }
  },
});

