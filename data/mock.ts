import type { Product, Category } from '~/types';

export const categories: Category[] = [
  {
    id: 'cat_1',
    title: 'Men',
    handle: 'men',
    image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'cat_2',
    title: 'Women',
    handle: 'women',
    image: 'https://images.unsplash.com/photo-1617137968427-b2b581be775a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'cat_3',
    title: 'Accessories',
    handle: 'accessories',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'cat_4',
    title: 'Shoes',
    handle: 'shoes',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  }
];

export const products: Product[] = [
  {
    id: 'prod_1',
    title: 'Classic White Tee',
    handle: 'classic-white-tee',
    description: 'A timeless classic. This essential white t-shirt is made from 100% organic cotton, featuring a comfortable regular fit and a soft, breathable fabric. Perfect for everyday wear.',
    vendor: 'Basic Co.',
    productType: 'T-Shirt',
    tags: ['men', 'clothing', 'top', 'bestseller'],
    price: 29.99,
    compareAtPrice: 35.00,
    rating: 4.8,
    reviewCount: 124,
    images: [
      { src: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', altText: 'Classic White Tee Front' },
      { src: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', altText: 'Classic White Tee Back' }
    ],
    options: [
      { name: 'Size', values: ['S', 'M', 'L', 'XL'] },
      { name: 'Color', values: ['White', 'Black'] }
    ],
    variants: [
      {
        id: 'var_1_1',
        title: 'White / S',
        price: 29.99,
        available: true,
        sku: 'CWT-W-S',
        selectedOptions: [{ name: 'Size', value: 'S' }, { name: 'Color', value: 'White' }]
      },
      {
        id: 'var_1_2',
        title: 'White / M',
        price: 29.99,
        available: true,
        sku: 'CWT-W-M',
        selectedOptions: [{ name: 'Size', value: 'M' }, { name: 'Color', value: 'White' }]
      },
      {
        id: 'var_1_3',
        title: 'Black / S',
        price: 29.99,
        available: true,
        sku: 'CWT-B-S',
        selectedOptions: [{ name: 'Size', value: 'S' }, { name: 'Color', value: 'Black' }]
      },
       {
        id: 'var_1_4',
        title: 'Black / M',
        price: 29.99,
        available: true,
        sku: 'CWT-B-M',
        selectedOptions: [{ name: 'Size', value: 'M' }, { name: 'Color', value: 'Black' }]
      }
    ]
  },
  {
    id: 'prod_2',
    title: 'Denim Jacket',
    handle: 'denim-jacket',
    description: 'Rugged and stylish, this denim jacket is the perfect outer layer for any casual outfit. Features button closure and dual chest pockets.',
    vendor: 'Urban Wear',
    productType: 'Jacket',
    tags: ['men', 'clothing', 'outerwear'],
    price: 89.99,
    rating: 4.5,
    reviewCount: 45,
    images: [
      { src: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', altText: 'Denim Jacket Front' }
    ],
    options: [
      { name: 'Size', values: ['M', 'L', 'XL'] }
    ],
    variants: [
      {
        id: 'var_2_1',
        title: 'M',
        price: 89.99,
        available: true,
        sku: 'DJ-M',
        selectedOptions: [{ name: 'Size', value: 'M' }]
      },
      {
        id: 'var_2_2',
        title: 'L',
        price: 89.99,
        available: true,
        sku: 'DJ-L',
        selectedOptions: [{ name: 'Size', value: 'L' }]
      }
    ]
  },
  {
    id: 'prod_3',
    title: 'Summer Floral Dress',
    handle: 'summer-floral-dress',
    description: 'Lightweight and breezy floral dress perfect for summer days. Features a V-neck and a flowing skirt.',
    vendor: 'Chic Boutique',
    productType: 'Dress',
    tags: ['women', 'clothing', 'dress', 'summer'],
    price: 59.99,
    compareAtPrice: 79.99,
    rating: 4.9,
    reviewCount: 203,
    images: [
      { src: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', altText: 'Summer Floral Dress' }
    ],
    options: [
      { name: 'Size', values: ['XS', 'S', 'M', 'L'] }
    ],
    variants: [
      {
        id: 'var_3_1',
        title: 'S',
        price: 59.99,
        available: true,
        sku: 'SFD-S',
        selectedOptions: [{ name: 'Size', value: 'S' }]
      },
      {
        id: 'var_3_2',
        title: 'M',
        price: 59.99,
        available: false,
        sku: 'SFD-M',
        selectedOptions: [{ name: 'Size', value: 'M' }]
      }
    ]
  },
   {
    id: 'prod_4',
    title: 'Leather Crossbody Bag',
    handle: 'leather-crossbody-bag',
    description: 'Genuine leather crossbody bag with adjustable strap. Compact yet spacious enough for your essentials.',
    vendor: 'Luxe Leather',
    productType: 'Bag',
    tags: ['women', 'accessories', 'bag'],
    price: 120.00,
    rating: 4.7,
    reviewCount: 15,
    images: [
      { src: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', altText: 'Leather Bag' }
    ],
    options: [
      { name: 'Color', values: ['Brown', 'Black'] }
    ],
    variants: [
      {
        id: 'var_4_1',
        title: 'Brown',
        price: 120.00,
        available: true,
        sku: 'LCB-BR',
        selectedOptions: [{ name: 'Color', value: 'Brown' }]
      }
    ]
  },
  {
    id: 'prod_5',
    title: 'Running Sneakers',
    handle: 'running-sneakers',
    description: 'High-performance running shoes with superior cushioning and support.',
    vendor: 'SportPro',
    productType: 'Shoes',
    tags: ['shoes', 'sports', 'running'],
    price: 110.00,
    rating: 4.6,
    reviewCount: 89,
    images: [
      { src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', altText: 'Red Sneakers' }
    ],
    options: [
      { name: 'Size', values: ['8', '9', '10', '11'] }
    ],
    variants: [
      {
        id: 'var_5_1',
        title: '9',
        price: 110.00,
        available: true,
        sku: 'RS-9',
        selectedOptions: [{ name: 'Size', value: '9' }]
      }
    ]
  }
];

