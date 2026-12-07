import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, Review, UserProfile, OrderStatus, Expense, BundleOffer } from '../types';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS, INITIAL_EXPENSES, INITIAL_BUNDLES } from '../data/initialProducts';

interface ShopContextType {
  products: Product[];
  bundles: BundleOffer[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  reviews: Review[];
  expenses: Expense[];
  recentlyViewed: Product[];
  currentPage: string;
  setCurrentPage: (page: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedProductForModal: Product | null;
  setSelectedProductForModal: (p: Product | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
  isTrackerOpen: boolean;
  setIsTrackerOpen: (open: boolean) => void;
  isAiConsultantOpen: boolean;
  setIsAiConsultantOpen: (open: boolean) => void;
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  
  // Actions
  addToCart: (product: Product, selectedSize: string, quantity?: number) => void;
  addBundleToCart: (bundle: BundleOffer) => void;
  removeFromCart: (productId: string, selectedSize: string) => void;
  updateCartQuantity: (productId: string, selectedSize: string, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'status' | 'paymentVerified'>) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  verifyPayment: (orderId: string) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addReview: (review: Omit<Review, 'id' | 'date'>) => void;
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  trackViewedProduct: (product: Product) => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('varuune_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [bundles] = useState<BundleOffer[]>(INITIAL_BUNDLES);

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('varuune_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('varuune_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('varuune_orders');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'VAR-1084',
        customerName: 'Brenda Namubiru',
        phone: '0772123456',
        email: 'brenda@gmail.com',
        district: 'Kampala',
        address: 'Plot 15, Kololo Hill Drive',
        notes: 'Please call on arrival',
        items: [
          { product: INITIAL_PRODUCTS[0], selectedSize: '100ml', quantity: 1 },
          { product: INITIAL_PRODUCTS[1], selectedSize: '250ml', quantity: 1 }
        ],
        subtotal: 83000,
        deliveryFee: 10000,
        discount: 0,
        total: 93000,
        paymentMethod: 'MTN Mobile Money',
        paymentReference: 'MOMO-984210',
        paymentVerified: true,
        status: 'Payment confirmed',
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
      }
    ];
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('varuune_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('varuune_expenses');
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('varuune_user');
    return saved ? JSON.parse(saved) : {
      name: 'Sarah Kigozi',
      email: 'sarah.k@gmail.com',
      phone: '0704987654',
      district: 'Kampala',
      address: 'Bukoto, near Kigozi Plaza'
    };
  });

  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState<boolean>(false);
  const [isAiConsultantOpen, setIsAiConsultantOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('varuune_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('varuune_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('varuune_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('varuune_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('varuune_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('varuune_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('varuune_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('varuune_user');
    }
  }, [user]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const trackViewedProduct = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 5);
    });
  };

  const addToCart = (product: Product, selectedSize: string, quantity = 1) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.selectedSize === selectedSize
      );
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += quantity;
        return copy;
      }
      return [...prev, { product, selectedSize, quantity }];
    });
    showToast(`Added ${product.name} (${selectedSize}) to your cart ✨`);
    setIsCartOpen(true);
  };

  const addBundleToCart = (bundle: BundleOffer) => {
    // Add bundle items
    bundle.productIds.forEach(id => {
      const prod = products.find(p => p.id === id);
      if (prod) {
        addToCart(prod, prod.sizes[0] || 'Standard', 1);
      }
    });
    showToast(`Added bundle "${bundle.name}" to cart with 15% discount! ✨`);
  };

  const removeFromCart = (productId: string, selectedSize: string) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.selectedSize === selectedSize)));
    showToast('Item removed from cart.');
  };

  const updateCartQuantity = (productId: string, selectedSize: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.product.id === productId && item.selectedSize === selectedSize) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => {
      if (prev.includes(productId)) {
        showToast('Removed from wishlist');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Added to your wishlist ❤️');
        return [...prev, productId];
      }
    });
  };

  const createOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'status' | 'paymentVerified'>) => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const isAutoVerified = orderData.paymentMethod === 'Cash on Delivery';
    const newOrder: Order = {
      ...orderData,
      id: `VAR-${randomNum}`,
      paymentVerified: isAutoVerified,
      status: isAutoVerified ? 'Processing' : 'Pending payment',
      createdAt: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    showToast(`Order ${newOrder.id} placed successfully!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    showToast(`Order ${orderId} status updated to ${status}`);
  };

  const verifyPayment = (orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, paymentVerified: true, status: 'Payment confirmed' } : o));
    showToast(`Payment for order ${orderId} verified and reconciled successfully.`);
  };

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newId = `var-${Date.now().toString().slice(-4)}`;
    const newProd: Product = { ...productData, id: newId };
    setProducts(prev => [newProd, ...prev]);
    showToast('New product added successfully!');
  };

  const updateProduct = (updated: Product) => {
    setProducts(prev => prev.map(p => p.id === updated.id ? updated : p));
    showToast('Product updated successfully!');
  };

  const deleteProduct = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast('Product deleted.');
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newRev: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [newRev, ...prev]);
    showToast('Thank you for your review! ⭐');
  };

  const addExpense = (expenseData: Omit<Expense, 'id'>) => {
    const newExp: Expense = {
      ...expenseData,
      id: `exp-${Date.now()}`
    };
    setExpenses(prev => [newExp, ...prev]);
    showToast('Business expense recorded successfully.');
  };

  return (
    <ShopContext.Provider value={{
      products,
      bundles,
      cart,
      wishlist,
      orders,
      reviews,
      expenses,
      recentlyViewed,
      currentPage,
      setCurrentPage,
      selectedCategory,
      setSelectedCategory,
      searchQuery,
      setSearchQuery,
      selectedProductForModal,
      setSelectedProductForModal,
      isCartOpen,
      setIsCartOpen,
      isCheckoutOpen,
      setIsCheckoutOpen,
      isAuthOpen,
      setIsAuthOpen,
      isTrackerOpen,
      setIsTrackerOpen,
      isAiConsultantOpen,
      setIsAiConsultantOpen,
      user,
      setUser,
      toastMessage,
      showToast,
      addToCart,
      addBundleToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      createOrder,
      updateOrderStatus,
      verifyPayment,
      addProduct,
      updateProduct,
      deleteProduct,
      addReview,
      addExpense,
      trackViewedProduct
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) throw new Error('useShop must be used within ShopProvider');
  return context;
};
