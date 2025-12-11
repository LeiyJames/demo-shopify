export interface ProductImage {
  src: string;
  altText: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  sku: string;
  selectedOptions: {
    name: string;
    value: string;
  }[];
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  vendor: string;
  productType: string;
  tags: string[];
  price: number; // Base price for display
  compareAtPrice?: number;
  images: ProductImage[];
  variants: ProductVariant[];
  options: {
    name: string;
    values: string[];
  }[];
  rating?: number;
  reviewCount?: number;
}

export interface CartItem extends ProductVariant {
  quantity: number;
  productTitle: string;
  productHandle: string;
  image: string;
}

export interface Category {
  id: string;
  title: string;
  handle: string;
  image?: string;
}

