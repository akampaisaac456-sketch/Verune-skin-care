import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, Trash2, ShoppingBag, ArrowRight, Tag, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    setIsCheckoutOpen
  } = useShop();

  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // percentage or fixed
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal >= 150000 ? 0 : 10000; // Free delivery over 150,000 UGX
  const discountAmount = Math.round((subtotal * appliedDiscount) / 100);
  const finalTotal = subtotal + deliveryFee - discountAmount;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'GLOW10' || promoCode.trim().toUpperCase() === 'VARUUNE20') {
      const disc = promoCode.trim().toUpperCase() === 'GLOW10' ? 10 : 20;
      setAppliedDiscount(disc);
      setPromoMessage(`Success! ${disc}% discount applied.`);
    } else {
      setPromoMessage('Invalid promo code. Try GLOW10');
    }
  };

  const formatUgx = (price: number) => {
    return `UGX ${price.toLocaleString()}`;
  };

  if (!isCartOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-sm">
        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 bg-[#344e41] text-[#fefae0] flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
                <h2 className="font-serif font-bold text-lg">Your Shopping Cart ({cart.reduce((a, c) => a + c.quantity, 0)})</h2>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 text-[#fefae0] transition-colors"
                aria-label="Close cart"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Free Delivery Progress */}
            <div className="bg-[#fefae0] px-6 py-3 border-b border-[#dad7cd] text-xs text-[#344e41] font-medium">
              {subtotal >= 150000 ? (
                <div className="flex items-center space-x-1.5 text-emerald-700 font-bold">
                  <Sparkles className="w-4 h-4" />
                  <span>You have unlocked FREE Uganda Delivery!</span>
                </div>
              ) : (
                <div>
                  Add <strong className="text-[#d4af37]">{formatUgx(150000 - subtotal)}</strong> more for <strong className="text-[#344e41]">FREE Delivery</strong>!
                </div>
              )}
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <ShoppingBag className="w-16 h-16 text-neutral-300 mx-auto" />
                  <p className="text-neutral-500 text-sm">Your cart is currently empty.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="bg-[#344e41] text-[#fefae0] px-6 py-2.5 rounded-xl text-xs font-semibold shadow-md"
                  >
                    Explore Products
                  </button>
                </div>
              ) : (
                cart.map(item => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}`}
                    className="flex items-center space-x-4 bg-neutral-50 p-4 rounded-2xl border border-neutral-200"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-xl border border-neutral-200"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-neutral-800 text-sm truncate">{item.product.name}</h4>
                      <p className="text-xs text-[#588157] font-medium mb-1">Size: {item.selectedSize}</p>
                      <p className="text-xs font-bold text-[#344e41]">{formatUgx(item.product.price)}</p>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-neutral-300 rounded-lg bg-white">
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.selectedSize, -1)}
                            className="px-2 py-0.5 text-xs font-bold text-neutral-600 hover:bg-neutral-100"
                          >
                            -
                          </button>
                          <span className="px-2.5 py-0.5 text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.product.id, item.selectedSize, 1)}
                            className="px-2 py-0.5 text-xs font-bold text-neutral-600 hover:bg-neutral-100"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id, item.selectedSize)}
                          className="text-red-500 hover:text-red-700 p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#dad7cd] bg-neutral-50 space-y-4">
                
                {/* Promo code form */}
                <form onSubmit={handleApplyPromo} className="flex space-x-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <input
                      type="text"
                      placeholder="Promo code (e.g. GLOW10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="w-full bg-white border border-neutral-300 rounded-xl pl-9 pr-3 py-2 text-xs uppercase"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#344e41] text-[#fefae0] px-4 py-2 rounded-xl text-xs font-semibold hover:bg-[#283618]"
                  >
                    Apply
                  </button>
                </form>
                {promoMessage && (
                  <p className={`text-xs ${appliedDiscount > 0 ? 'text-emerald-600 font-semibold' : 'text-red-500'}`}>
                    {promoMessage}
                  </p>
                )}

                <div className="space-y-1.5 text-xs text-neutral-600 pt-2 border-t border-neutral-200">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-neutral-800">{formatUgx(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee (Uganda)</span>
                    <span className="font-semibold text-neutral-800">
                      {deliveryFee === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : formatUgx(deliveryFee)}
                    </span>
                  </div>
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-semibold">
                      <span>Discount ({appliedDiscount}%)</span>
                      <span>-{formatUgx(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-[#344e41] pt-2 border-t border-neutral-300">
                    <span>Total</span>
                    <span>{formatUgx(finalTotal)}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                  className="w-full bg-[#344e41] hover:bg-[#283618] text-[#fefae0] py-4 rounded-xl font-semibold text-sm transition-all shadow-xl flex items-center justify-center space-x-2"
                >
                  <span>Proceed to Secure Checkout</span>
                  <ArrowRight className="w-4 h-4 text-[#d4af37]" />
                </button>
              </div>
            )}

          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
