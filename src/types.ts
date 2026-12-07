export type CategoryType = 'Skincare' | 'Haircare' | 'Body Wellness';

export interface Product {
  id: string;
  name: string;
  category: CategoryType;
  subCategory: string;
  price: number; // in UGX
  images: string[];
  description: string;
  ingredients: string;
  directions: string;
  benefits: string[];
  stock: number;
  sizes: string[];
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  rating: number;
  reviewsCount: number;
}

export interface BundleOffer {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  description: string;
  image: string;
  productIds: string[];
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  quantity: number;
  isBundle?: boolean;
  bundleName?: string;
}

export type OrderStatus = 
  | 'Pending payment'
  | 'Payment confirmed'
  | 'Processing'
  | 'Dispatched'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 
  | 'MTN Mobile Money' 
  | 'Airtel Money' 
  | 'Visa/Mastercard' 
  | 'Cash on Delivery';

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  email: string;
  district: string;
  address: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentReference?: string;
  paymentVerified: boolean;
  status: OrderStatus;
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  district: string;
  address: string;
}

export interface Expense {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
}
