const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Currency conversion (1 USD = 280 PKR)
const USD_TO_PKR = 280;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Helper function to convert USD to PKR
const toPKR = (usdPrice) => {
  if (!usdPrice) return 0;
  return Math.round(usdPrice * USD_TO_PKR);
};

// Helper function to convert all prices in an object
const convertPricesToPKR = (obj) => {
  if (!obj) return obj;
  
  if (Array.isArray(obj)) {
    return obj.map(item => convertPricesToPKR(item));
  }
  
  if (typeof obj === 'object') {
    const converted = {};
    for (const key in obj) {
      if (['price', 'regularPrice', 'salePrice', 'subtotal', 'discount', 'shipping', 'tax', 'total', 'value', 'minOrder', 'maxDiscount'].includes(key)) {
        converted[key] = toPKR(obj[key]);
      } else {
        converted[key] = convertPricesToPKR(obj[key]);
      }
    }
    return converted;
  }
  
  return obj;
};

// In-memory database
const db = {
  products: [],
  categories: [],
  orders: [],
  customers: [],
  cart: {},
  reviews: [],
  coupons: [],
  deliveryZones: [],
  settings: {
    siteName: 'Clothify',
    siteDescription: 'Premium Fashion & Clothing Store',
    freeShippingThreshold: toPKR(75),
    defaultDeliveryCharge: toPKR(9.99),
    contactInfo: {
      phone: '021-1234567',
      email: 'support@clothify.pk',
      whatsapp: '+923001234567',
      address: {
        street: 'Shop 123, Dolmen Mall',
        city: 'Clifton, Karachi',
        country: 'Pakistan'
      },
      businessHours: {
        weekdays: '9:00 AM - 6:00 PM',
        saturday: '10:00 AM - 4:00 PM',
        sunday: 'Closed'
      }
    },
    socialMedia: {
      facebook: 'https://facebook.com/clothify',
      instagram: 'https://instagram.com/clothify',
      twitter: 'https://twitter.com/clothify',
      youtube: 'https://youtube.com/clothify',
      tiktok: '',
      whatsapp: '+923001234567'
    },
    seo: {
      title: 'Clothify - Premium Fashion & Clothing Store',
      description: 'Discover the latest trends in fashion with Clothify. Shop premium clothing, accessories, and more.',
      keywords: 'clothing, fashion, apparel, store, shop, buy clothes online',
      ogImage: '/uploads/og-image.jpg',
      twitterCard: 'summary_large_image',
      canonicalUrl: 'https://clothify.com',
      schemaOrg: {
        '@context': 'https://schema.org',
        '@type': 'WebStore',
        name: 'Clothify',
        description: 'Premium Fashion & Clothing Store',
        url: 'https://clothify.com',
        logo: 'https://clothify.com/logo.png',
        sameAs: [
          'https://instagram.com/clothify',
          'https://facebook.com/clothify',
          'https://twitter.com/clothify'
        ]
      }
    }
  }
};

// Initialize with sample data
initializeSampleData();

function initializeSampleData() {
  // Categories
  db.categories = [
    {
      id: 'cat-1',
      name: 'Men',
      slug: 'men',
      description: 'Men\'s clothing collection',
      image: 'https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=800',
      parent: null,
      count: 12
    },
    {
      id: 'cat-2',
      name: 'Women',
      slug: 'women',
      description: 'Women\'s clothing collection',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800',
      parent: null,
      count: 15
    },
    {
      id: 'cat-3',
      name: 'Kids',
      slug: 'kids',
      description: 'Kids clothing collection',
      image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=800',
      parent: null,
      count: 8
    },
    {
      id: 'cat-4',
      name: 'Accessories',
      slug: 'accessories',
      description: 'Fashion accessories',
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800',
      parent: null,
      count: 20
    }
  ];

  // Sample Products
  db.products = [
    {
      id: 'prod-1',
      name: 'Classic Oxford Shirt',
      slug: 'classic-oxford-shirt',
      description: 'A timeless oxford shirt crafted from premium cotton. Perfect for both casual and formal occasions. Features a button-down collar, chest pocket, and a relaxed fit.',
      shortDescription: 'Premium cotton oxford shirt for men',
      price: 79.99,
      regularPrice: 99.99,
      salePrice: 79.99,
      onSale: true,
      stockQuantity: 45,
      stockStatus: 'instock',
      sku: 'OXF-001',
      categories: [{ id: 'cat-1', name: 'Men', slug: 'men' }],
      tags: ['shirt', 'formal', 'cotton', 'menswear'],
      images: [
        { src: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800', alt: 'Oxford Shirt Front' },
        { src: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=800', alt: 'Oxford Shirt Back' }
      ],
      reviews: [],
      averageRating: 4.5,
      totalReviews: 23,
      attributes: [
        { name: 'Color', options: ['White', 'Light Blue', 'Pink'] },
        { name: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] }
      ],
      dimensions: { length: '30', width: '25', height: '5' },
      weight: '0.3',
      seo: {
        title: 'Classic Oxford Shirt - Premium Menswear | Clothify',
        metaDescription: 'Shop the Classic Oxford Shirt at Clothify. Premium cotton, perfect fit. Free shipping on orders over $50.',
        focusKeywords: ['oxford shirt', 'mens shirt', 'formal shirt']
      },
      relatedProducts: ['prod-2', 'prod-5'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-2',
      name: 'Slim Fit Denim Jeans',
      slug: 'slim-fit-denim-jeans',
      description: 'Modern slim fit jeans crafted from premium stretch denim. Features a classic five-pocket design with modern styling.',
      shortDescription: 'Stretch denim slim fit jeans',
      price: 89.99,
      regularPrice: 89.99,
      salePrice: null,
      onSale: false,
      stockQuantity: 60,
      stockStatus: 'instock',
      sku: 'DEN-002',
      categories: [{ id: 'cat-1', name: 'Men', slug: 'men' }],
      tags: ['jeans', 'denim', 'casual', 'slim fit'],
      images: [
        { src: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800', alt: 'Denim Jeans Front' }
      ],
      reviews: [],
      averageRating: 4.7,
      totalReviews: 45,
      attributes: [
        { name: 'Color', options: ['Dark Blue', 'Light Blue', 'Black'] },
        { name: 'Size', options: ['28', '30', '32', '34', '36'] }
      ],
      dimensions: { length: '42', width: '30', height: '3' },
      weight: '0.5',
      seo: {
        title: 'Slim Fit Denim Jeans - Modern Menswear | Clothify',
        metaDescription: 'Discover our premium slim fit denim jeans. Comfortable stretch fabric, modern style. Shop now at Clothify.',
        focusKeywords: ['denim jeans', 'mens jeans', 'slim fit jeans']
      },
      relatedProducts: ['prod-1', 'prod-3'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-3',
      name: 'Floral Summer Dress',
      slug: 'floral-summer-dress',
      description: 'Beautiful floral print dress perfect for summer days. Features a flattering A-line silhouette with adjustable straps.',
      shortDescription: 'Floral print A-line summer dress',
      price: 129.99,
      regularPrice: 159.99,
      salePrice: 129.99,
      onSale: true,
      stockQuantity: 35,
      stockStatus: 'instock',
      sku: 'DRS-003',
      categories: [{ id: 'cat-2', name: 'Women', slug: 'women' }],
      tags: ['dress', 'floral', 'summer', 'women'],
      images: [
        { src: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800', alt: 'Floral Dress Front' }
      ],
      reviews: [],
      averageRating: 4.8,
      totalReviews: 67,
      attributes: [
        { name: 'Color', options: ['Floral Blue', 'Floral Pink', 'Floral Yellow'] },
        { name: 'Size', options: ['XS', 'S', 'M', 'L', 'XL'] }
      ],
      dimensions: { length: '35', width: '20', height: '3' },
      weight: '0.25',
      seo: {
        title: 'Floral Summer Dress - Trendy Womens Fashion | Clothify',
        metaDescription: 'Shop our beautiful floral summer dress. A-line silhouette, adjustable straps. Perfect for any summer occasion.',
        focusKeywords: ['summer dress', 'floral dress', 'womens dress']
      },
      relatedProducts: ['prod-4', 'prod-6'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-4',
      name: 'Premium Wool Blazer',
      slug: 'premium-wool-blazer',
      description: 'Sophisticated wool blazer perfect for the modern professional. Features a tailored fit with classic notch lapels.',
      shortDescription: 'Tailored wool blazer for men',
      price: 249.99,
      regularPrice: 299.99,
      salePrice: 249.99,
      onSale: true,
      stockQuantity: 20,
      stockStatus: 'instock',
      sku: 'BLZ-004',
      categories: [{ id: 'cat-1', name: 'Men', slug: 'men' }],
      tags: ['blazer', 'formal', 'wool', 'business'],
      images: [
        { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', alt: 'Wool Blazer' }
      ],
      reviews: [],
      averageRating: 4.9,
      totalReviews: 31,
      attributes: [
        { name: 'Color', options: ['Navy', 'Charcoal', 'Black'] },
        { name: 'Size', options: ['S', 'M', 'L', 'XL'] }
      ],
      dimensions: { length: '30', width: '25', height: '6' },
      weight: '0.8',
      seo: {
        title: 'Premium Wool Blazer - Professional Menswear | Clothify',
        metaDescription: 'Elevate your style with our premium wool blazer. Tailored fit, quality construction. Perfect for business occasions.',
        focusKeywords: ['wool blazer', 'mens blazer', 'formal jacket']
      },
      relatedProducts: ['prod-1', 'prod-2'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-5',
      name: 'Casual Cotton T-Shirt',
      slug: 'casual-cotton-t-shirt',
      description: 'Essential crew neck t-shirt made from 100% organic cotton. Soft, comfortable, and perfect for everyday wear.',
      shortDescription: 'Organic cotton crew neck t-shirt',
      price: 34.99,
      regularPrice: 34.99,
      salePrice: null,
      onSale: false,
      stockQuantity: 150,
      stockStatus: 'instock',
      sku: 'TSH-005',
      categories: [{ id: 'cat-1', name: 'Men', slug: 'men' }],
      tags: ['t-shirt', 'casual', 'cotton', 'organic'],
      images: [
        { src: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800', alt: 'Cotton T-Shirt' }
      ],
      reviews: [],
      averageRating: 4.6,
      totalReviews: 89,
      attributes: [
        { name: 'Color', options: ['White', 'Black', 'Navy', 'Gray', 'Olive'] },
        { name: 'Size', options: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] }
      ],
      dimensions: { length: '28', width: '22', height: '2' },
      weight: '0.2',
      seo: {
        title: 'Casual Cotton T-Shirt - Essential Basics | Clothify',
        metaDescription: 'Shop our essential organic cotton t-shirt. Soft, comfortable, and eco-friendly. Perfect for everyday wear.',
        focusKeywords: ['cotton t-shirt', 'mens t-shirt', 'organic cotton']
      },
      relatedProducts: ['prod-1', 'prod-2'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-6',
      name: 'Elegant Evening Gown',
      slug: 'elegant-evening-gown',
      description: 'Stunning evening gown featuring intricate beadwork and a flowing silhouette. Perfect for special occasions.',
      shortDescription: 'Beaded evening gown for women',
      price: 399.99,
      regularPrice: 499.99,
      salePrice: 399.99,
      onSale: true,
      stockQuantity: 12,
      stockStatus: 'instock',
      sku: 'GWN-006',
      categories: [{ id: 'cat-2', name: 'Women', slug: 'women' }],
      tags: ['gown', 'evening', 'formal', 'elegant'],
      images: [
        { src: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800', alt: 'Evening Gown' }
      ],
      reviews: [],
      averageRating: 4.9,
      totalReviews: 18,
      attributes: [
        { name: 'Color', options: ['Black', 'Navy', 'Burgundy'] },
        { name: 'Size', options: ['XS', 'S', 'M', 'L'] }
      ],
      dimensions: { length: '60', width: '25', height: '5' },
      weight: '0.6',
      seo: {
        title: 'Elegant Evening Gown - Formal Womens Wear | Clothify',
        metaDescription: 'Discover our stunning elegant evening gown. Intricate beadwork, flowing silhouette. Perfect for special occasions.',
        focusKeywords: ['evening gown', 'formal dress', 'womens formal wear']
      },
      relatedProducts: ['prod-3', 'prod-4'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-7',
      name: 'Kids Dinosaur Print Hoodie',
      slug: 'kids-dinosaur-hoodie',
      description: 'Adorable dinosaur print hoodie for kids. Made from soft fleece with a fun graphic print.',
      shortDescription: 'Fun dinosaur print kids hoodie',
      price: 44.99,
      regularPrice: 54.99,
      salePrice: 44.99,
      onSale: true,
      stockQuantity: 40,
      stockStatus: 'instock',
      sku: 'KID-007',
      categories: [{ id: 'cat-3', name: 'Kids', slug: 'kids' }],
      tags: ['hoodie', 'kids', 'dinosaur', 'fun'],
      images: [
        { src: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800', alt: 'Kids Dinosaur Hoodie' }
      ],
      reviews: [],
      averageRating: 4.7,
      totalReviews: 52,
      attributes: [
        { name: 'Color', options: ['Green', 'Blue', 'Gray'] },
        { name: 'Size', options: ['3-4Y', '5-6Y', '7-8Y', '9-10Y'] }
      ],
      dimensions: { length: '22', width: '18', height: '3' },
      weight: '0.3',
      seo: {
        title: 'Kids Dinosaur Hoodie - Fun Childrens Clothing | Clothify',
        metaDescription: 'Shop our adorable dinosaur hoodie for kids. Soft fleece, fun graphics. Perfect for playtime adventures.',
        focusKeywords: ['kids hoodie', 'childrens clothing', 'dinosaur hoodie']
      },
      relatedProducts: ['prod-8'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-8',
      name: 'Kids Unicorn Leggings',
      slug: 'kids-unicorn-leggings',
      description: 'Magical unicorn print leggings for girls. Stretchy, comfortable, and perfect for everyday wear.',
      shortDescription: 'Sparkly unicorn print leggings',
      price: 24.99,
      regularPrice: 24.99,
      salePrice: null,
      onSale: false,
      stockQuantity: 65,
      stockStatus: 'instock',
      sku: 'KID-008',
      categories: [{ id: 'cat-3', name: 'Kids', slug: 'kids' }],
      tags: ['leggings', 'kids', 'unicorn', 'girls'],
      images: [
        { src: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800', alt: 'Kids Unicorn Leggings' }
      ],
      reviews: [],
      averageRating: 4.8,
      totalReviews: 78,
      attributes: [
        { name: 'Color', options: ['Rainbow', 'Pink', 'Purple'] },
        { name: 'Size', options: ['3-4Y', '5-6Y', '7-8Y', '9-10Y'] }
      ],
      dimensions: { length: '18', width: '12', height: '2' },
      weight: '0.15',
      seo: {
        title: 'Kids Unicorn Leggings - Magical Childrens Wear | Clothify',
        metaDescription: 'Sparkly unicorn leggings for girls! Comfortable stretch fabric, fun rainbow print. Kids will love them.',
        focusKeywords: ['kids leggings', 'unicorn clothing', 'girls leggings']
      },
      relatedProducts: ['prod-7'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-9',
      name: 'Leather Crossbody Bag',
      slug: 'leather-crossbody-bag',
      description: 'Stylish genuine leather crossbody bag. Features multiple compartments and an adjustable strap.',
      shortDescription: 'Genuine leather crossbody bag',
      price: 159.99,
      regularPrice: 199.99,
      salePrice: 159.99,
      onSale: true,
      stockQuantity: 28,
      stockStatus: 'instock',
      sku: 'BAG-009',
      categories: [{ id: 'cat-4', name: 'Accessories', slug: 'accessories' }],
      tags: ['bag', 'leather', 'crossbody', 'accessory'],
      images: [
        { src: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800', alt: 'Leather Crossbody Bag' }
      ],
      reviews: [],
      averageRating: 4.6,
      totalReviews: 34,
      attributes: [
        { name: 'Color', options: ['Brown', 'Black', 'Tan'] },
        { name: 'Size', options: ['One Size'] }
      ],
      dimensions: { length: '10', width: '8', height: '4' },
      weight: '0.4',
      seo: {
        title: 'Leather Crossbody Bag - Premium Accessories | Clothify',
        metaDescription: 'Shop our stylish leather crossbody bag. Genuine leather, multiple compartments. Perfect for everyday use.',
        focusKeywords: ['leather bag', 'crossbody bag', 'womens bag']
      },
      relatedProducts: ['prod-10', 'prod-11'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-10',
      name: 'Classic Aviator Sunglasses',
      slug: 'classic-aviator-sunglasses',
      description: 'Timeless aviator sunglasses with UV400 protection. Metal frame with gradient lenses.',
      shortDescription: 'UV400 aviator sunglasses',
      price: 89.99,
      regularPrice: 89.99,
      salePrice: null,
      onSale: false,
      stockQuantity: 50,
      stockStatus: 'instock',
      sku: 'SUN-010',
      categories: [{ id: 'cat-4', name: 'Accessories', slug: 'accessories' }],
      tags: ['sunglasses', 'aviator', 'accessory', 'summer'],
      images: [
        { src: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800', alt: 'Aviator Sunglasses' }
      ],
      reviews: [],
      averageRating: 4.7,
      totalReviews: 62,
      attributes: [
        { name: 'Color', options: ['Gold/Green', 'Silver/Blue', 'Rose Gold/Brown'] },
        { name: 'Size', options: ['One Size'] }
      ],
      dimensions: { length: '6', width: '6', height: '2' },
      weight: '0.1',
      seo: {
        title: 'Classic Aviator Sunglasses - UV400 Protection | Clothify',
        metaDescription: 'Shop our classic aviator sunglasses. UV400 protection, stylish design. Perfect for sun protection and style.',
        focusKeywords: ['aviator sunglasses', 'womens sunglasses', 'UV400 sunglasses']
      },
      relatedProducts: ['prod-9', 'prod-11'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-11',
      name: 'Silk Scarf',
      slug: 'silk-scarf',
      description: 'Luxurious 100% silk scarf with an elegant print. Versatile accessory for any outfit.',
      shortDescription: '100% silk printed scarf',
      price: 79.99,
      regularPrice: 99.99,
      salePrice: 79.99,
      onSale: true,
      stockQuantity: 35,
      stockStatus: 'instock',
      sku: 'SCF-011',
      categories: [{ id: 'cat-4', name: 'Accessories', slug: 'accessories' }],
      tags: ['scarf', 'silk', 'accessory', 'luxury'],
      images: [
        { src: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800', alt: 'Silk Scarf' }
      ],
      reviews: [],
      averageRating: 4.9,
      totalReviews: 28,
      attributes: [
        { name: 'Color', options: ['Floral', 'Geometric', 'Solid'] },
        { name: 'Size', options: ['One Size'] }
      ],
      dimensions: { length: '36', width: '36', height: '1' },
      weight: '0.1',
      seo: {
        title: 'Luxury Silk Scarf - Elegant Accessories | Clothify',
        metaDescription: 'Discover our luxurious silk scarf. 100% pure silk, elegant prints. Add a touch of luxury to any outfit.',
        focusKeywords: ['silk scarf', 'luxury scarf', 'womens scarf']
      },
      relatedProducts: ['prod-9', 'prod-10'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod-12',
      name: 'Wool Peacoat',
      slug: 'wool-peacoat',
      description: 'Classic wool peacoat with double-breasted design. Perfect for cold weather styling.',
      shortDescription: 'Double-breasted wool peacoat',
      price: 299.99,
      regularPrice: 349.99,
      salePrice: 299.99,
      onSale: true,
      stockQuantity: 18,
      stockStatus: 'instock',
      sku: 'COT-012',
      categories: [{ id: 'cat-1', name: 'Men', slug: 'men' }],
      tags: ['coat', 'wool', 'winter', 'peacoat'],
      images: [
        { src: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800', alt: 'Wool Peacoat' }
      ],
      reviews: [],
      averageRating: 4.8,
      totalReviews: 41,
      attributes: [
        { name: 'Color', options: ['Navy', 'Charcoal', 'Camel'] },
        { name: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] }
      ],
      dimensions: { length: '35', width: '28', height: '6' },
      weight: '1.2',
      seo: {
        title: 'Wool Peacoat - Classic Winter Coat | Clothify',
        metaDescription: 'Shop our classic wool peacoat. Double-breasted design, premium wool. Stay warm in style this winter.',
        focusKeywords: ['wool peacoat', 'mens coat', 'winter coat']
      },
      relatedProducts: ['prod-4', 'prod-1'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  // Sample Reviews
  db.reviews = [
    { id: 'rev-1', productId: 'prod-1', author: 'John D.', rating: 5, comment: 'Excellent quality! Fits perfectly.', createdAt: new Date().toISOString() },
    { id: 'rev-2', productId: 'prod-1', author: 'Mike S.', rating: 4, comment: 'Good shirt, fast shipping.', createdAt: new Date().toISOString() },
    { id: 'rev-3', productId: 'prod-3', author: 'Sarah M.', rating: 5, comment: 'Beautiful dress! Exactly as pictured.', createdAt: new Date().toISOString() }
  ];

  // Sample Coupons (values in PKR)
  db.coupons = [
    { id: 'coupon-1', code: 'WELCOME20', type: 'percent', value: 20, minOrder: toPKR(50), maxDiscount: toPKR(100), active: true },
    { id: 'coupon-2', code: 'FREESHIP', type: 'free_shipping', minOrder: toPKR(75), active: true },
    { id: 'coupon-3', code: 'SAVE10', type: 'fixed', value: toPKR(10), minOrder: 0, active: true }
  ];

  // Sample Delivery Zones
  db.deliveryZones = [
    { 
      id: 'zone-1', 
      name: 'Karachi', 
      type: 'city',
      charge: toPKR(9.99),
      freeThreshold: toPKR(75),
      estimatedDays: '2-3',
      active: true
    },
    { 
      id: 'zone-2', 
      name: 'Lahore', 
      type: 'city',
      charge: toPKR(11.99),
      freeThreshold: toPKR(75),
      estimatedDays: '3-4',
      active: true
    },
    { 
      id: 'zone-3', 
      name: 'Islamabad/Rawalpindi', 
      type: 'city',
      charge: toPKR(11.99),
      freeThreshold: toPKR(75),
      estimatedDays: '3-4',
      active: true
    },
    { 
      id: 'zone-4', 
      name: 'Other Major Cities', 
      type: 'region',
      charge: toPKR(14.99),
      freeThreshold: toPKR(75),
      estimatedDays: '4-5',
      active: true
    },
    { 
      id: 'zone-5', 
      name: 'Remote Areas', 
      type: 'region',
      charge: toPKR(19.99),
      freeThreshold: toPKR(100),
      estimatedDays: '5-7',
      active: true
    }
  ];
}

// ============== API ROUTES ==============

// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'Clothify API',
    version: '1.0.0',
    description: 'Premium Fashion & Clothing E-Commerce API',
    documentation: '/api',
    endpoints: {
      health: '/api/health',
      products: '/api/products',
      categories: '/api/categories',
      search: '/api/search',
      cart: '/api/cart/:cartId',
      orders: '/api/orders',
      customers: '/api/customers',
      reviews: '/api/reviews',
      coupons: '/api/coupons',
      deliveryZones: '/api/delivery-zones',
      deliveryCalculate: '/api/delivery/calculate',
      seo: '/api/seo-settings',
      stats: '/api/stats'
    }
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ============== PRODUCT ROUTES ==============

// Get all products with filtering, sorting, pagination
app.get('/api/products', (req, res) => {
  let { page = 1, limit = 12, category, minPrice, maxPrice, search, sort = 'date-desc', onSale, inStock } = req.query;
  
  let products = [...db.products];
  
  // Filter by category
  if (category) {
    products = products.filter(p => p.categories.some(c => c.slug === category));
  }
  
  // Filter by price
  if (minPrice) {
    products = products.filter(p => p.price >= parseFloat(minPrice));
  }
  if (maxPrice) {
    products = products.filter(p => p.price <= parseFloat(maxPrice));
  }
  
  // Filter by search
  if (search) {
    const searchLower = search.toLowerCase();
    products = products.filter(p => 
      p.name.toLowerCase().includes(searchLower) ||
      p.description.toLowerCase().includes(searchLower) ||
      p.tags.some(t => t.toLowerCase().includes(searchLower))
    );
  }
  
  // Filter on sale items
  if (onSale === 'true') {
    products = products.filter(p => p.onSale);
  }
  
  // Filter in stock
  if (inStock === 'true') {
    products = products.filter(p => p.stockStatus === 'instock' && p.stockQuantity > 0);
  }
  
  // Sorting
  switch (sort) {
    case 'price-asc':
      products.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      products.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      products.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-desc':
      products.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'rating':
      products.sort((a, b) => b.averageRating - a.averageRating);
      break;
    default:
      products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  
  // Pagination
  const total = products.length;
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  products = products.slice(offset, offset + parseInt(limit));
  
  res.json({
    products: convertPricesToPKR(products),
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      totalPages
    }
  });
});

// Get single product by slug
app.get('/api/products/:slug', (req, res) => {
  const product = db.products.find(p => p.slug === req.params.slug);
  
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  // Get related products
  const relatedProducts = db.products.filter(p => 
    product.relatedProducts.includes(p.id) && p.id !== product.id
  ).slice(0, 4);
  
  // Get product reviews
  const reviews = db.reviews.filter(r => r.productId === product.id);
  
  res.json(convertPricesToPKR({ product, relatedProducts, reviews }));
});

// Get featured products
app.get('/api/products-featured/list', (req, res) => {
  const featured = db.products.filter(p => p.totalReviews >= 20).slice(0, 8);
  res.json(convertPricesToPKR(featured));
});

// Get sale products
app.get('/api/products-on-sale/list', (req, res) => {
  const onSale = db.products.filter(p => p.onSale);
  res.json(convertPricesToPKR(onSale));
});

// Get new arrivals
app.get('/api/products-new/list', (req, res) => {
  const sorted = [...db.products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(convertPricesToPKR(sorted.slice(0, 8)));
});

// ============== CATEGORY ROUTES ==============

// Get all categories
app.get('/api/categories', (req, res) => {
  res.json(db.categories);
});

// Get category by slug
app.get('/api/categories/:slug', (req, res) => {
  const category = db.categories.find(c => c.slug === req.params.slug);
  
  if (!category) {
    return res.status(404).json({ error: 'Category not found' });
  }
  
  const products = db.products.filter(p => p.categories.some(c => c.slug === req.params.slug));
  
  res.json(convertPricesToPKR({ category, products }));
});

// ============== CART ROUTES ==============

// Get cart
app.get('/api/cart/:cartId', (req, res) => {
  const cart = db.cart[req.params.cartId] || { items: [], totals: { subtotal: 0, tax: 0, shipping: 0, discount: 0, total: 0 } };
  res.json(convertPricesToPKR(cart));
});

// Add to cart
app.post('/api/cart/:cartId/items', (req, res) => {
  const { cartId } = req.params;
  const { productId, quantity, variation } = req.body;
  
  const product = db.products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  if (!db.cart[cartId]) {
    db.cart[cartId] = { items: [], totals: { subtotal: 0, tax: 0, shipping: 0, discount: 0, total: 0 } };
  }
  
  const existingIndex = db.cart[cartId].items.findIndex(
    item => item.productId === productId && JSON.stringify(item.variation) === JSON.stringify(variation)
  );
  
  if (existingIndex > -1) {
    db.cart[cartId].items[existingIndex].quantity += quantity;
  } else {
    db.cart[cartId].items.push({
      id: uuidv4(),
      productId,
      name: product.name,
      price: product.salePrice || product.price,
      image: product.images[0]?.src,
      quantity,
      variation
    });
  }
  
  calculateCartTotals(cartId);
  res.json(convertPricesToPKR(db.cart[cartId]));
});

// Update cart item
app.put('/api/cart/:cartId/items/:itemId', (req, res) => {
  const { cartId, itemId } = req.params;
  const { quantity } = req.body;
  
  if (!db.cart[cartId]) {
    return res.status(404).json({ error: 'Cart not found' });
  }
  
  const itemIndex = db.cart[cartId].items.findIndex(item => item.id === itemId);
  if (itemIndex === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  
  if (quantity <= 0) {
    db.cart[cartId].items.splice(itemIndex, 1);
  } else {
    db.cart[cartId].items[itemIndex].quantity = quantity;
  }
  
  calculateCartTotals(cartId);
  res.json(convertPricesToPKR(db.cart[cartId]));
});

// Remove from cart
app.delete('/api/cart/:cartId/items/:itemId', (req, res) => {
  const { cartId, itemId } = req.params;
  
  if (!db.cart[cartId]) {
    return res.status(404).json({ error: 'Cart not found' });
  }
  
  db.cart[cartId].items = db.cart[cartId].items.filter(item => item.id !== itemId);
  calculateCartTotals(cartId);
  res.json(convertPricesToPKR(db.cart[cartId]));
});

// Clear cart
app.delete('/api/cart/:cartId', (req, res) => {
  db.cart[req.params.cartId] = { items: [], totals: { subtotal: 0, tax: 0, shipping: 0, discount: 0, total: 0 } };
  res.json(convertPricesToPKR(db.cart[req.params.cartId]));
});

// Apply coupon
app.post('/api/cart/:cartId/apply-coupon', (req, res) => {
  const { cartId } = req.params;
  const { code } = req.body;
  
  if (!db.cart[cartId]) {
    return res.status(404).json({ error: 'Cart not found' });
  }
  
  const coupon = db.coupons.find(c => c.code.toUpperCase() === code.toUpperCase() && c.active);
  
  if (!coupon) {
    return res.status(400).json({ error: 'Invalid coupon code' });
  }
  
  if (coupon.minOrder && db.cart[cartId].totals.subtotal < coupon.minOrder) {
    return res.status(400).json({ error: `Minimum order of PKR ${coupon.minOrder * USD_TO_PKR} required` });
  }
  
  db.cart[cartId].coupon = coupon;
  calculateCartTotals(cartId);
  res.json(convertPricesToPKR(db.cart[cartId]));
});

// Remove coupon
app.delete('/api/cart/:cartId/coupon', (req, res) => {
  const { cartId } = req.params;
  
  if (db.cart[cartId]) {
    delete db.cart[cartId].coupon;
    calculateCartTotals(cartId);
  }
  
  res.json(convertPricesToPKR(db.cart[cartId]));
});

function calculateCartTotals(cartId) {
  const cart = db.cart[cartId];
  if (!cart) return;
  
  cart.totals.subtotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Apply coupon discount
  let discount = 0;
  if (cart.coupon) {
    if (cart.coupon.type === 'percent') {
      discount = (cart.totals.subtotal * cart.coupon.value) / 100;
      if (cart.coupon.maxDiscount) {
        discount = Math.min(discount, cart.coupon.maxDiscount);
      }
    } else if (cart.coupon.type === 'fixed') {
      discount = cart.coupon.value;
    }
  }
  cart.totals.discount = discount;
  
  // Calculate shipping based on delivery zone
  const zone = cart.deliveryZone ? db.deliveryZones.find(z => z.id === cart.deliveryZone) : null;
  const freeThreshold = zone?.freeThreshold || db.settings.freeShippingThreshold;
  const defaultCharge = zone?.charge || db.settings.defaultDeliveryCharge;
  
  cart.totals.shipping = cart.totals.subtotal >= freeThreshold ? 0 : defaultCharge;
  cart.totals.deliveryZone = zone ? { id: zone.id, name: zone.name } : null;
  
  if (cart.coupon?.type === 'free_shipping') {
    cart.totals.shipping = 0;
  }
  
  // Calculate tax (8%)
  cart.totals.tax = (cart.totals.subtotal - cart.totals.discount) * 0.08;
  
  // Calculate total
  cart.totals.total = cart.totals.subtotal - cart.totals.discount + cart.totals.shipping + cart.totals.tax;
}

// Set delivery zone for cart
app.post('/api/cart/:cartId/delivery-zone', (req, res) => {
  const { cartId } = req.params;
  const { zoneId, city, country } = req.body;
  
  if (!db.cart[cartId]) {
    return res.status(404).json({ error: 'Cart not found' });
  }
  
  // Find zone by ID or by city name
  let zone = null;
  if (zoneId) {
    zone = db.deliveryZones.find(z => z.id === zoneId);
  } else if (city) {
    const cityLower = city.toLowerCase();
    zone = db.deliveryZones.find(z => 
      z.name.toLowerCase().includes(cityLower) ||
      cityLower.includes(z.name.toLowerCase())
    );
  }
  
  if (zone) {
    db.cart[cartId].deliveryZone = zone.id;
  } else {
    delete db.cart[cartId].deliveryZone;
  }
  
  calculateCartTotals(cartId);
  res.json(convertPricesToPKR(db.cart[cartId]));
});

// ============== ORDER ROUTES ==============

// Create order
app.post('/api/orders', (req, res) => {
  const { cartId, customer, shippingAddress, billingAddress } = req.body;
  
  if (!db.cart[cartId] || db.cart[cartId].items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }
  
  const order = {
    id: uuidv4(),
    orderNumber: `ORD-${Date.now()}`,
    items: [...db.cart[cartId].items],
    totals: { ...db.cart[cartId].totals },
    customer: { id: customer?.id || 'guest', email: customer?.email },
    shippingAddress,
    billingAddress,
    paymentMethod: 'cod',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  db.orders.push(order);
  
  // Clear cart
  delete db.cart[cartId];
  
  res.status(201).json(convertPricesToPKR(order));
});

// Get order by ID
app.get('/api/orders/:id', (req, res) => {
  const order = db.orders.find(o => o.id === req.params.id || o.orderNumber === req.params.id);
  
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  
  res.json(convertPricesToPKR(order));
});

// Get customer orders
app.get('/api/orders/customer/:email', (req, res) => {
  const orders = db.orders.filter(o => o.customer.email === req.params.email);
  res.json(convertPricesToPKR(orders));
});

// Get all orders (Admin)
app.get('/api/orders', (req, res) => {
  const { status, customerId, startDate, endDate, page = 1, limit = 20 } = req.query;
  
  let orders = [...db.orders];
  
  // Filter by status
  if (status) {
    orders = orders.filter(o => o.status === status);
  }
  
  // Filter by customer
  if (customerId) {
    orders = orders.filter(o => o.customer.id === customerId);
  }
  
  // Sort by date (newest first)
  orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  // Pagination
  const total = orders.length;
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  orders = orders.slice(offset, offset + parseInt(limit));
  
  res.json({
    orders: convertPricesToPKR(orders),
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      totalPages
    }
  });
});

// Update order status (Admin)
app.put('/api/orders/:id/status', (req, res) => {
  const { status } = req.body;
  const order = db.orders.find(o => o.id === req.params.id);
  
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }
  
  order.status = status;
  order.updatedAt = new Date().toISOString();
  
  res.json(convertPricesToPKR(order));
});

// Update order (Admin)
app.put('/api/orders/:id', (req, res) => {
  const order = db.orders.find(o => o.id === req.params.id);
  
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  
  const { shippingAddress, billingAddress, paymentMethod, status, notes } = req.body;
  
  if (shippingAddress) order.shippingAddress = { ...order.shippingAddress, ...shippingAddress };
  if (billingAddress) order.billingAddress = { ...order.billingAddress, ...billingAddress };
  if (paymentMethod) order.paymentMethod = paymentMethod;
  if (status) order.status = status;
  if (notes !== undefined) order.notes = notes;
  order.updatedAt = new Date().toISOString();
  
  res.json(convertPricesToPKR(order));
});

// Delete order (Admin)
app.delete('/api/orders/:id', (req, res) => {
  const orderIndex = db.orders.findIndex(o => o.id === req.params.id);
  
  if (orderIndex === -1) {
    return res.status(404).json({ error: 'Order not found' });
  }
  
  const deletedOrder = db.orders.splice(orderIndex, 1)[0];
  
  res.json({ message: 'Order deleted successfully', order: convertPricesToPKR(deletedOrder) });
});

// ============== CUSTOMER ROUTES ==============

// Register customer
app.post('/api/customers', (req, res) => {
  const { email, firstName, lastName, password } = req.body;
  
  if (db.customers.find(c => c.email === email)) {
    return res.status(400).json({ error: 'Email already registered' });
  }
  
  const customer = {
    id: uuidv4(),
    email,
    firstName,
    lastName,
    password,
    addresses: [],
    orders: [],
    wishlist: [],
    createdAt: new Date().toISOString()
  };
  
  db.customers.push(customer);
  res.status(201).json({ id: customer.id, email: customer.email, firstName, lastName });
});

// Login customer
app.post('/api/customers/login', (req, res) => {
  const { email, password } = req.body;
  
  const customer = db.customers.find(c => c.email === email && c.password === password);
  
  if (!customer) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  res.json({
    id: customer.id,
    email: customer.email,
    firstName: customer.firstName,
    lastName: customer.lastName
  });
});

// Get customer profile
app.get('/api/customers/:id', (req, res) => {
  const customer = db.customers.find(c => c.id === req.params.id);
  
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  const { password, ...profile } = customer;
  res.json(profile);
});

// Update customer
app.put('/api/customers/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  
  const customerIndex = db.customers.findIndex(c => c.id === id);
  
  if (customerIndex === -1) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  db.customers[customerIndex] = { ...db.customers[customerIndex], ...updates };
  const { password, ...customer } = db.customers[customerIndex];
  res.json(customer);
});

// Get all customers (Admin)
app.get('/api/customers', (req, res) => {
  const { search, page = 1, limit = 20 } = req.query;
  
  let customers = db.customers.map(c => {
    const { password, ...customer } = c;
    return customer;
  });
  
  if (search) {
    const searchLower = search.toLowerCase();
    customers = customers.filter(c => 
      c.email.toLowerCase().includes(searchLower) ||
      c.firstName.toLowerCase().includes(searchLower) ||
      c.lastName.toLowerCase().includes(searchLower)
    );
  }
  
  const total = customers.length;
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  customers = customers.slice(offset, offset + parseInt(limit));
  
  res.json({
    customers,
    pagination: { page: parseInt(page), limit: parseInt(limit), total, totalPages }
  });
});

// Add address to customer
app.post('/api/customers/:id/addresses', (req, res) => {
  const { id } = req.params;
  const address = req.body;
  
  const customer = db.customers.find(c => c.id === id);
  
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  const newAddress = {
    id: uuidv4(),
    ...address,
    isDefault: customer.addresses.length === 0
  };
  
  customer.addresses.push(newAddress);
  const { password, ...profile } = customer;
  res.json(profile);
});

// Update address
app.put('/api/customers/:id/addresses/:addressId', (req, res) => {
  const { id, addressId } = req.params;
  const updates = req.body;
  
  const customer = db.customers.find(c => c.id === id);
  
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  const addressIndex = customer.addresses.findIndex(a => a.id === addressId);
  
  if (addressIndex === -1) {
    return res.status(404).json({ error: 'Address not found' });
  }
  
  customer.addresses[addressIndex] = { ...customer.addresses[addressIndex], ...updates };
  const { password, ...profile } = customer;
  res.json(profile);
});

// Delete address
app.delete('/api/customers/:id/addresses/:addressId', (req, res) => {
  const { id, addressId } = req.params;
  
  const customer = db.customers.find(c => c.id === id);
  
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  customer.addresses = customer.addresses.filter(a => a.id !== addressId);
  const { password, ...profile } = customer;
  res.json(profile);
});

// Change password
app.put('/api/customers/:id/password', (req, res) => {
  const { id } = req.params;
  const { currentPassword, newPassword } = req.body;
  
  const customer = db.customers.find(c => c.id === id);
  
  if (!customer) {
    return res.status(404).json({ error: 'Customer not found' });
  }
  
  if (customer.password !== currentPassword) {
    return res.status(400).json({ error: 'Current password is incorrect' });
  }
  
  customer.password = newPassword;
  customer.updatedAt = new Date().toISOString();
  
  res.json({ message: 'Password updated successfully' });
});

// ============== REVIEW ROUTES ==============

// Add review
app.post('/api/reviews', (req, res) => {
  const { productId, author, rating, comment } = req.body;
  
  const product = db.products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  const review = {
    id: uuidv4(),
    productId,
    author,
    rating,
    comment,
    createdAt: new Date().toISOString()
  };
  
  db.reviews.push(review);
  
  // Update product rating
  const productReviews = db.reviews.filter(r => r.productId === productId);
  const avgRating = productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length;
  product.averageRating = Math.round(avgRating * 10) / 10;
  product.totalReviews = productReviews.length;
  
  res.status(201).json(review);
});

// Get product reviews
app.get('/api/reviews/product/:productId', (req, res) => {
  const reviews = db.reviews.filter(r => r.productId === req.params.productId);
  res.json(reviews);
});

// ============== SEO ROUTES ==============

// Get sitemap data
app.get('/api/sitemap.xml', (req, res) => {
  const baseUrl = 'https://clothify.com';
  
  const urls = [
    { loc: baseUrl, priority: '1.0', changefreq: 'daily' },
    { loc: `${baseUrl}/shop`, priority: '0.9', changefreq: 'daily' },
    ...db.categories.map(cat => ({
      loc: `${baseUrl}/category/${cat.slug}`,
      priority: '0.8',
      changefreq: 'weekly'
    })),
    ...db.products.map(prod => ({
      loc: `${baseUrl}/product/${prod.slug}`,
      priority: '0.7',
      changefreq: 'weekly',
      lastmod: prod.updatedAt
    }))
  ];
  
  res.set('Content-Type', 'text/xml');
  res.send(generateSitemap(urls));
});

function generateSitemap(urls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <priority>${url.priority}</priority>
    <changefreq>${url.changefreq}</changefreq>
    ${url.lastmod ? `<lastmod>${new Date(url.lastmod).toISOString().split('T')[0]}</lastmod>` : ''}
  </url>`).join('\n')}
</urlset>`;
}

// Get structured data for a product
app.get('/api/structured-data/product/:slug', (req, res) => {
  const product = db.products.find(p => p.slug === req.params.slug);
  
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images.map(img => img.src),
    sku: product.sku,
    brand: {
      '@type': 'Brand',
      name: 'Clothify'
    },
    offers: {
      '@type': 'Offer',
      url: `https://clothify.com/product/${product.slug}`,
      priceCurrency: 'PKR',
      price: toPKR(product.salePrice || product.price),
      availability: product.stockStatus === 'instock' 
        ? 'https://schema.org/InStock' 
        : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'Clothify'
      }
    },
    aggregateRating: product.totalReviews > 0 ? {
      '@type': 'AggregateRating',
      ratingValue: product.averageRating,
      reviewCount: product.totalReviews
    } : undefined
  };
  
  res.json(structuredData);
});

// Get store structured data
app.get('/api/structured-data/store', (req, res) => {
  res.json({
    '@context': 'https://schema.org',
    '@type': 'WebStore',
    name: 'Clothify',
    description: 'Premium Fashion & Clothing Store',
    url: 'https://clothify.com',
    logo: 'https://clothify.com/logo.png',
    image: 'https://clothify.com/store-image.jpg',
    priceRange: 'PKR',
    currenciesAccepted: 'PKR',
    paymentAccepted: 'Credit Card, Cash on Delivery',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Fashion Street',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '10001',
      addressCountry: 'US'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-555-123-4567',
      contactType: 'customer service',
      availableLanguage: 'English'
    },
    sameAs: [
      'https://instagram.com/clothify',
      'https://facebook.com/clothify',
      'https://twitter.com/clothify'
    ]
  });
});

// Get SEO settings
app.get('/api/seo/settings', (req, res) => {
  res.json(db.settings.seo);
});

app.get('/api/seo-settings', (req, res) => {
  res.json(db.settings);
});

// Update SEO settings (admin)
app.put('/api/seo/settings', (req, res) => {
  db.settings.seo = { ...db.settings.seo, ...req.body };
  res.json(db.settings.seo);
});

app.put('/api/seo-settings', (req, res) => {
  db.settings = { ...db.settings, ...req.body };
  res.json(db.settings);
});

// ============== SEARCH ROUTES ==============

// Global search with autocomplete
app.get('/api/search', (req, res) => {
  const { q } = req.query;
  
  if (!q || q.length < 2) {
    return res.json({ products: [], categories: [], suggestions: [] });
  }
  
  const query = q.toLowerCase();
  
  const products = db.products.filter(p => 
    p.name.toLowerCase().includes(query) ||
    p.description.toLowerCase().includes(query) ||
    p.tags.some(t => t.toLowerCase().includes(query)) ||
    p.categories.some(c => c.name.toLowerCase().includes(query))
  ).slice(0, 5);
  
  const categories = db.categories.filter(c => 
    c.name.toLowerCase().includes(query)
  ).slice(0, 3);
  
  const suggestions = [
    ...new Set([
      ...products.map(p => p.name),
      ...categories.map(c => c.name),
      ...db.products.flatMap(p => p.tags).filter(t => t.includes(query))
    ])
  ].slice(0, 8);
  
  res.json(convertPricesToPKR({ products, categories, suggestions }));
});

// ============== COUPON ROUTES ==============

// Validate coupon
app.get('/api/coupons/validate/:code', (req, res) => {
  const coupon = db.coupons.find(c => c.code.toUpperCase() === req.params.code.toUpperCase());
  
  if (!coupon || !coupon.active) {
    return res.status(404).json({ valid: false, error: 'Invalid coupon code' });
  }
  
  res.json({ valid: true, coupon });
});

// Get all coupons (admin)
app.get('/api/coupons', (req, res) => {
  res.json(db.coupons);
});

// ============== DELIVERY ZONES ROUTES ==============

// Get all delivery zones
app.get('/api/delivery-zones', (req, res) => {
  res.json(convertPricesToPKR(db.deliveryZones));
});

// Get active delivery zones for checkout
app.get('/api/delivery-zones/active', (req, res) => {
  const activeZones = db.deliveryZones.filter(z => z.active);
  res.json(convertPricesToPKR(activeZones));
});

// Get delivery charge for a specific zone
app.get('/api/delivery-zones/:id', (req, res) => {
  const zone = db.deliveryZones.find(z => z.id === req.params.id || z.name.toLowerCase().includes(req.params.id.toLowerCase()));
  
  if (!zone) {
    return res.status(404).json({ error: 'Delivery zone not found' });
  }
  
  res.json(convertPricesToPKR(zone));
});

// Calculate delivery charge based on city/country
app.post('/api/delivery/calculate', (req, res) => {
  const { city, country } = req.body;
  
  let zone = null;
  
  // First try to find by city
  if (city) {
    const cityLower = city.toLowerCase();
    zone = db.deliveryZones.find(z => 
      z.name.toLowerCase().includes(cityLower) ||
      cityLower.includes(z.name.toLowerCase())
    );
  }
  
  // If no zone found, return default
  if (!zone) {
    zone = {
      id: 'default',
      name: 'Standard Delivery',
      charge: db.settings.defaultDeliveryCharge,
      freeThreshold: db.settings.freeShippingThreshold,
      estimatedDays: '5-7'
    };
  }
  
  res.json(convertPricesToPKR({
    zone: zone.id,
    zoneName: zone.name,
    charge: zone.charge,
    freeThreshold: zone.freeThreshold,
    estimatedDays: zone.estimatedDays
  }));
});

// Create delivery zone (Admin)
app.post('/api/delivery-zones', (req, res) => {
  const { name, type, charge, freeThreshold, estimatedDays, active } = req.body;
  
  if (!name || charge === undefined) {
    return res.status(400).json({ error: 'Name and charge are required' });
  }
  
  const newZone = {
    id: `zone-${uuidv4()}`,
    name,
    type: type || 'city',
    charge: parseFloat(charge),
    freeThreshold: freeThreshold || db.settings.freeShippingThreshold,
    estimatedDays: estimatedDays || '3-5',
    active: active !== undefined ? active : true
  };
  
  db.deliveryZones.push(newZone);
  res.status(201).json(convertPricesToPKR(newZone));
});

// Update delivery zone (Admin)
app.put('/api/delivery-zones/:id', (req, res) => {
  const zone = db.deliveryZones.find(z => z.id === req.params.id);
  
  if (!zone) {
    return res.status(404).json({ error: 'Delivery zone not found' });
  }
  
  const { name, type, charge, freeThreshold, estimatedDays, active } = req.body;
  
  if (name) zone.name = name;
  if (type) zone.type = type;
  if (charge !== undefined) zone.charge = parseFloat(charge);
  if (freeThreshold !== undefined) zone.freeThreshold = parseFloat(freeThreshold);
  if (estimatedDays) zone.estimatedDays = estimatedDays;
  if (active !== undefined) zone.active = active;
  
  res.json(convertPricesToPKR(zone));
});

// Delete delivery zone (Admin)
app.delete('/api/delivery-zones/:id', (req, res) => {
  const index = db.deliveryZones.findIndex(z => z.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Delivery zone not found' });
  }
  
  db.deliveryZones.splice(index, 1);
  res.json({ success: true, message: 'Delivery zone deleted' });
});

// ============== SETTINGS ROUTES ==============

// Get site settings
app.get('/api/settings', (req, res) => {
  res.json(db.settings);
});

// Update site settings
app.put('/api/settings', (req, res) => {
  const { siteName, siteDescription, freeShippingThreshold, defaultDeliveryCharge } = req.body;
  
  if (siteName) db.settings.siteName = siteName;
  if (siteDescription) db.settings.siteDescription = siteDescription;
  if (freeShippingThreshold !== undefined) db.settings.freeShippingThreshold = parseFloat(freeShippingThreshold);
  if (defaultDeliveryCharge !== undefined) db.settings.defaultDeliveryCharge = parseFloat(defaultDeliveryCharge);
  
  res.json(db.settings);
});

// Get delivery settings
app.get('/api/settings/delivery', (req, res) => {
  res.json({
    freeShippingThreshold: db.settings.freeShippingThreshold,
    defaultDeliveryCharge: db.settings.defaultDeliveryCharge,
    zones: db.deliveryZones
  });
});

// Update delivery settings
app.put('/api/settings/delivery', (req, res) => {
  const { freeShippingThreshold, defaultDeliveryCharge } = req.body;
  
  if (freeShippingThreshold !== undefined) {
    db.settings.freeShippingThreshold = parseFloat(freeShippingThreshold);
  }
  if (defaultDeliveryCharge !== undefined) {
    db.settings.defaultDeliveryCharge = parseFloat(defaultDeliveryCharge);
  }
  
  res.json({
    freeShippingThreshold: db.settings.freeShippingThreshold,
    defaultDeliveryCharge: db.settings.defaultDeliveryCharge
  });
});

// ============== SOCIAL MEDIA ROUTES ==============

// Get social media links (public)
app.get('/api/social-media', (req, res) => {
  res.json(db.settings.socialMedia);
});

// Update social media links (Admin)
app.put('/api/social-media', (req, res) => {
  const { facebook, instagram, twitter, youtube, tiktok, whatsapp } = req.body;
  
  if (facebook !== undefined) db.settings.socialMedia.facebook = facebook;
  if (instagram !== undefined) db.settings.socialMedia.instagram = instagram;
  if (twitter !== undefined) db.settings.socialMedia.twitter = twitter;
  if (youtube !== undefined) db.settings.socialMedia.youtube = youtube;
  if (tiktok !== undefined) db.settings.socialMedia.tiktok = tiktok;
  if (whatsapp !== undefined) db.settings.socialMedia.whatsapp = whatsapp;
  
  res.json(db.settings.socialMedia);
});

// ============== CONTACT INFO ROUTES ==============

// Get contact info (public)
app.get('/api/contact', (req, res) => {
  res.json(db.settings.contactInfo);
});

// Update contact info (Admin)
app.put('/api/contact', (req, res) => {
  const { phone, email, whatsapp, address, businessHours } = req.body;
  
  if (phone !== undefined) db.settings.contactInfo.phone = phone;
  if (email !== undefined) db.settings.contactInfo.email = email;
  if (whatsapp !== undefined) db.settings.contactInfo.whatsapp = whatsapp;
  
  if (address) {
    if (address.street !== undefined) db.settings.contactInfo.address.street = address.street;
    if (address.city !== undefined) db.settings.contactInfo.address.city = address.city;
    if (address.country !== undefined) db.settings.contactInfo.address.country = address.country;
  }
  
  if (businessHours) {
    if (businessHours.weekdays !== undefined) db.settings.contactInfo.businessHours.weekdays = businessHours.weekdays;
    if (businessHours.saturday !== undefined) db.settings.contactInfo.businessHours.saturday = businessHours.saturday;
    if (businessHours.sunday !== undefined) db.settings.contactInfo.businessHours.sunday = businessHours.sunday;
  }
  
  res.json(db.settings.contactInfo);
});

// ============== STATISTICS ROUTES (Admin) ==============

// Get dashboard stats
app.get('/api/stats', (req, res) => {
  const stats = {
    totalProducts: db.products.length,
    totalOrders: db.orders.length,
    totalCustomers: db.customers.length,
    totalRevenue: toPKR(db.orders.reduce((sum, o) => sum + o.totals.total, 0)),
    currency: 'PKR',
    topProducts: db.products.sort((a, b) => b.totalReviews - a.totalReviews).slice(0, 5),
    recentOrders: db.orders.slice(-10).reverse()
  };
  
  res.json(convertPricesToPKR(stats));
});

app.listen(PORT, () => {
  console.log(`🛍️  Clothify API running on http://localhost:${PORT}`);
  console.log(`💰 Currency: PKR (1 USD = ${USD_TO_PKR} PKR)`);
  console.log(`📦 ${db.products.length} products loaded`);
  console.log(`📂 ${db.categories.length} categories loaded`);
  console.log(`🚚 ${db.deliveryZones.length} delivery zones loaded`);
});
