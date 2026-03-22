// Mock data for InkPenEx Digital Marketplace with Unsplash Images
import { COLORS } from '../constants';

// ===================== CATEGORIES =====================
export const MAIN_CATEGORIES = [
  {
    id: 'cat_1',
    name: 'Mobile Apps',
    icon: 'cellphone',
    color: COLORS.primary,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=500&auto=format&fit=crop',
    productCount: 156,
    subcategories: [
      { id: 'sub_1_1', name: 'Ecommerce Apps', count: 28 },
      { id: 'sub_1_2', name: 'Delivery Apps', count: 22 },
      { id: 'sub_1_3', name: 'Restaurant Apps', count: 18 },
      { id: 'sub_1_4', name: 'School Apps', count: 14 },
    ],
  },
  {
    id: 'cat_2',
    name: 'Websites',
    icon: 'web',
    color: COLORS.secondary,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500&auto=format&fit=crop',
    productCount: 203,
    subcategories: [
      { id: 'sub_2_1', name: 'Business Websites', count: 45 },
      { id: 'sub_2_2', name: 'Ecommerce Websites', count: 38 },
    ],
  },
  {
    id: 'cat_3',
    name: 'Designs',
    icon: 'palette',
    color: COLORS.primary,
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=500&auto=format&fit=crop',
    productCount: 312,
    subcategories: [
      { id: 'sub_3_1', name: 'Logo Templates', count: 78 },
      { id: 'sub_3_2', name: 'Poster Templates', count: 56 },
    ],
  },
  {
    id: 'cat_4',
    name: 'Automation',
    icon: 'robot',
    color: COLORS.secondary,
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=500&auto=format&fit=crop',
    productCount: 45,
    subcategories: [
      { id: 'sub_6_1', name: 'Marketing Automation', count: 12 },
      { id: 'sub_6_2', name: 'Chatbots', count: 14 },
    ],
  },
];

// ===================== BANNERS =====================
export const BANNERS = [
  {
    id: 'banner_1',
    title: 'Ready-Made Apps',
    subtitle: 'Build your dream business today',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1200&auto=format&fit=crop',
    tag: 'OFFER',
  },
  {
    id: 'banner_2',
    title: 'Professional Websites',
    subtitle: 'Premium templates for agencies',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop',
    tag: 'NEW',
  },
  {
    id: 'banner_3',
    title: 'Custom Logic',
    subtitle: 'Hire developers for your backend',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop',
    tag: 'SERVICE',
  },
];

// ===================== PRODUCTS =====================
export const PRODUCTS = [
  {
    id: 'prod_1',
    name: 'Restaurant App Bundle',
    shortDesc: 'Complete ordering system with dashboard',
    description: 'A professional restaurant mobile application ecosystem.',
    categoryId: 'cat_1',
    price: 24999,
    originalPrice: 34999,
    discount: 29,
    rating: 4.8,
    reviewCount: 234,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop',
    platform: 'Android + iOS',
    seller: { name: 'TechStack Studios', verified: true },
    tag: 'BESTSELLER (₹)',
    trending: true,
    featured: true,
  },
  {
    id: 'prod_2',
    name: 'E-commerce Website Template',
    shortDesc: 'Modern shopping site like Amazon',
    description: 'Fully responsive e-commerce web platform.',
    categoryId: 'cat_2',
    price: 18999,
    originalPrice: 24999,
    discount: 24,
    rating: 4.9,
    reviewCount: 156,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
    platform: 'React + Node',
    seller: { name: 'WebPro Labs', verified: true },
    tag: 'TOP RATED (₹)',
    trending: true,
    featured: true,
  },
  {
    id: 'prod_3',
    name: 'Premium Logo Collection',
    shortDesc: '500+ Vector logos for startups',
    description: 'Massive library of high-quality branding assets.',
    categoryId: 'cat_3',
    price: 4999,
    originalPrice: 8999,
    discount: 44,
    rating: 4.5,
    reviewCount: 412,
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=600&auto=format&fit=crop',
    platform: 'Figma / AI',
    seller: { name: 'Design Hub', verified: false },
    tag: 'SAVE ₹4K',
    trending: true,
    featured: false,
  },
  {
    id: 'prod_4',
    name: 'AI Customer Bot',
    shortDesc: 'Automated support for your business',
    description: 'Intelligent AI chatbot using GPT-4.',
    categoryId: 'cat_4',
    price: 12000,
    originalPrice: 15000,
    discount: 20,
    rating: 4.7,
    reviewCount: 98,
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd05a?q=80&w=600&auto=format&fit=crop',
    platform: 'Cloud API',
    seller: { name: 'BotLogic', verified: true },
    tag: 'AI POWERED',
    trending: false,
    featured: true,
  },
];

export const TRENDING_PRODUCTS = PRODUCTS.filter(p => p.trending);
export const FEATURED_PRODUCTS = PRODUCTS.filter(p => p.featured);
export const NEW_ARRIVALS = [...PRODUCTS].reverse();
export const STARTUP_BUNDLES = [
  {
    id: 'b1',
    name: 'Elite Startup Package',
    description: 'App + Website + Logo',
    price: 44999,
    originalPrice: 64999,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop',
    tag: 'SAVE ₹20K',
  }
];
export const CUSTOM_PROJECT_TYPES = [
  { id: 'c1', name: 'Mobile App', icon: 'cellphone', color: COLORS.primary },
  { id: 'c2', name: 'Website', icon: 'web', color: COLORS.secondary },
  { id: 'c3', name: 'Ui Design', icon: 'palette', color: COLORS.primary },
];
export const SAMPLE_REVIEWS = [];
