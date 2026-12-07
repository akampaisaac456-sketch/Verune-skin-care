import { Product, Review, Expense } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'var-hair-oil',
    name: 'Varuune Hair Growth Oil',
    category: 'Haircare',
    subCategory: 'Hair growth oil',
    price: 48000,
    images: [
      'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1608248597359-f37b427b5d13?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'An intensive herbal infusion with rosemary, castor oil, peppermint, and amla. Stimulates dormant follicles, strengthens edges, and promotes rapid hair growth for all hair types.',
    ingredients: 'Ricinus Communis (Castor) Seed Oil, Rosmarinus Officinalis (Rosemary) Leaf Oil, Emblica Officinalis (Amla) Extract, Mentha Piperita (Peppermint) Oil, Nigella Sativa (Black Seed) Oil.',
    directions: 'Apply a few drops directly to the scalp using the dropper. Massage thoroughly for 3-5 minutes. Use 3 times a week for optimal hair growth.',
    benefits: ['Accelerates hair and edge growth', 'Combats dandruff and itchy scalp', 'Strengthens hair strands from root to tip', 'Adds magnificent natural sheen'],
    stock: 45,
    sizes: ['100ml', '250ml'],
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 210
  },
  {
    id: 'var-aloe-gel',
    name: 'Varuune Aloe Vera Gel',
    category: 'Skincare',
    subCategory: 'Aloe vera gels',
    price: 35000,
    images: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Pure cooling aloe vera gel blended with cucumber distillate and tea tree. Perfect for soothing razor burns, facial hydration, after-sun care, and scalp hydration.',
    ingredients: 'Aloe Barbadensis Leaf Juice (99%), Cucumis Sativus (Cucumber) Fruit Extract, Melaleuca Alternifolia (Tea Tree) Oil, Carbomer, Natural Preservative.',
    directions: 'Apply liberally to face, body, or scalp as needed. Can be stored in the refrigerator for an extra cooling sensation.',
    benefits: ['Instant cooling and calming relief', 'Hydrates oily and acne-prone skin', 'Soothes irritation and redness', 'Lightweight non-sticky gel texture'],
    stock: 60,
    sizes: ['250ml', '500ml'],
    isFeatured: true,
    isNewArrival: true,
    rating: 4.8,
    reviewsCount: 94
  },
  {
    id: 'var-shea-butter',
    name: 'Varuune Shea Butter',
    category: 'Skincare',
    subCategory: 'Shea butter',
    price: 45000,
    images: [
      'https://images.unsplash.com/photo-1608248597359-f37b427b5d13?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Luxuriously whipped raw Nile shea butter infused with golden jojoba and vitamin E. Deeply moisturises dry skin, fades blemishes, and restores natural radiance.',
    ingredients: '100% Raw Vitellaria Paradoxa (Shea) Butter, Organic Jojoba Oil, Sweet Almond Oil, Tocopherol (Vitamin E), Natural Botanical Essence.',
    directions: 'Scoop a small amount into palms, warm gently between hands, and massage into clean damp skin daily.',
    benefits: ['Deep hydration for 24 hours', 'Improves skin elasticity', 'Soothes eczema and dry patches', 'Rich in natural vitamins A & E'],
    stock: 35,
    sizes: ['250ml', '500ml'],
    isFeatured: true,
    isBestSeller: true,
    rating: 4.9,
    reviewsCount: 156
  }
];

export const INITIAL_BUNDLES = [
  {
    id: 'bundle-glow',
    name: 'Varuune Ultimate Glow Bundle',
    price: 110000, // discounted from 128,000
    originalPrice: 128000,
    description: 'Includes Varuune Shea Butter (250ml) & Varuune Aloe Vera Gel (250ml) plus complimentary organic bamboo applicator.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800',
    productIds: ['var-shea-butter', 'var-aloe-gel']
  },
  {
    id: 'bundle-hair',
    name: 'Varuune Complete Hair & Scalp Set',
    price: 75000, // discounted from 83,000
    originalPrice: 83000,
    description: 'Includes Varuune Hair Growth Oil (100ml) & Varuune Aloe Vera Gel (250ml) for ultimate edge and scalp restoration.',
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=800',
    productIds: ['var-hair-oil', 'var-aloe-gel']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'var-shea-butter',
    author: 'Amina Nankya (Kampala)',
    rating: 5,
    comment: 'The whipped shea butter is unmatched! My skin has never looked so nourished and glowing through the dry season. Delivery in Kampala was super fast too!',
    date: '2026-11-20'
  },
  {
    id: 'rev-2',
    productId: 'var-hair-oil',
    author: 'Grace Atuhaire (Entebbe)',
    rating: 5,
    comment: 'My hairline edges were struggling, but after 3 weeks of using the Varuune Hair Growth Oil, baby hairs are popping up everywhere! Thank you Varuune!',
    date: '2026-11-22'
  },
  {
    id: 'rev-3',
    productId: 'var-aloe-gel',
    author: 'David Mugisha (Jinja)',
    rating: 5,
    comment: 'The Aloe Vera Gel is extremely soothing after a long day in the sun. Pure quality and zero sticky residue.',
    date: '2026-11-25'
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: 'exp-1', title: 'Raw Nile Shea Butter Supply', category: 'Raw Materials', amount: 850000, date: '2026-11-10' },
  { id: 'exp-2', title: 'Kampala Delivery Logistics Fuel', category: 'Logistics', amount: 250000, date: '2026-11-15' },
  { id: 'exp-3', title: 'Eco-Friendly Packaging & Bottles', category: 'Packaging', amount: 450000, date: '2026-11-20' }
];
