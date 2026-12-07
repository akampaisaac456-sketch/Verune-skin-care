import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, CheckCircle, ShieldCheck, Smartphone, CreditCard, Banknote, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PaymentMethod, Order } from '../types';

export const CheckoutModal: React.FC = () => {
  const {
    cart,
    isCheckoutOpen,
    setIsCheckoutOpen,
    createOrder,
    user
  } = useShop();

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [district, setDistrict] = useState(user?.district || 'Kampala');
  const [address, setAddress] = useState(user?.address || '');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('MTN Mobile Money');
  const [momoNumber, setMomoNumber] = useState('');
  const [momoPin, setMomoPin] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal >= 150000 ? 0 : 10000;
  const total = subtotal + deliveryFee;

  const ugandanDistricts = [
    'Kampala', 'Entebbe', 'Wakiso', 'Mukono', 'Jinja', 
    'Mbarara', 'Gulu', 'Mbale', 'Fort Portal', 'Masaka', 
    'Lira', 'Arua', 'Kabale', 'Soroti'
  ];

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address) {
      alert('Please fill in all required delivery details.');
      return;
    }

    setIsProcessingPayment(true);

    setTimeout(() => {
      const newOrder = createOrder({
        customerName,
        phone,
        email,
        district,
        address,
        notes,
        items: [...cart],
        subtotal,
        deliveryFee,
        discount: 0,
        total,
        paymentMethod,
        paymentReference: paymentMethod === 'Cash on Delivery' ? undefined : `MOMO-REF-${Math.floor(100000 + Math.random() * 900000)}`
      });

      setIsProcessingPayment(false);
      setConfirmedOrder(newOrder);
    }, 2000);
  };

  const formatUgx = (price: number) => {
    return `UGX ${price.toLocaleString()}`;
  };

  if (!isCheckoutOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-[#dad7cd]"
        >
          {/* Header */}
          <div className="bg-[#344e41] text-[#fefae0] p-6 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-6 h-6 text-[#d4af37]" />
              <h2 className="font-serif font-bold text-xl">Varuune Secure Checkout</h2>
            </div>
            <button
              onClick={() => {
                setIsCheckoutOpen(false);
                setConfirmedOrder(null);
              }}
              className="p-2 rounded-full hover:bg-white/10 text-[#fefae0]"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {confirmedOrder ? (
            /* Success confirmation view */
            <div className="p-8 text-center space-y-6">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-[#588157] font-semibold">Order Placed Successfully</span>
                <h3 className="text-2xl font-serif font-bold text-[#344e41]">Thank you, {confirmedOrder.customerName}!</h3>
                <p className="text-sm text-neutral-600">
                  Your order <strong className="text-[#344e41]">{confirmedOrder.id}</strong> has been received and is being processed for delivery to <strong className="text-[#344e41]">{confirmedOrder.district}</strong>.
                </p>
              </div>

              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 text-left space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Payment Method:</span>
                  <span className="font-semibold text-neutral-800">{confirmedOrder.paymentMethod}</span>
                </div>
                {confirmedOrder.paymentReference && (
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Transaction Reference:</span>
                    <span className="font-semibold font-mono text-[#344e41]">{confirmedOrder.paymentReference}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-neutral-500">Delivery Address:</span>
                  <span className="font-semibold text-neutral-800">{confirmedOrder.address}, {confirmedOrder.district}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-neutral-200">
                  <span className="text-neutral-700 font-bold">Total Paid:</span>
                  <span className="font-bold text-[#344e41]">{formatUgx(confirmedOrder.total)}</span>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setConfirmedOrder(null);
                  }}
                  className="flex-1 bg-[#344e41] text-[#fefae0] py-3 rounded-xl font-semibold text-sm hover:bg-[#283618]"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : isProcessingPayment ? (
            <div className="p-16 text-center space-y-6">
              <Loader2 className="w-16 h-16 animate-spin text-[#344e41] mx-auto" />
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-bold text-[#344e41]">Processing Secure Payment...</h3>
                <p className="text-xs text-neutral-500">
                  Connecting to {paymentMethod} gateway for {formatUgx(total)}. Please authorize the USSD prompt on your phone.
                </p>
              </div>
            </div>
          ) : (
            /* Checkout Form */
            <form onSubmit={handleCheckoutSubmit} className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
              
              {/* Customer Information */}
              <div>
                <h3 className="text-sm font-bold text-[#344e41] mb-3 uppercase tracking-wider">1. Customer & Delivery Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Brenda Namubiru"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-[#344e41]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Phone Number (Uganda) *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0772123456"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-[#344e41]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. brenda@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-[#344e41]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">District / City *</label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-[#344e41]"
                    >
                      {ugandanDistricts.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Detailed Street Address / Location *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Plot 15, Kololo Hill Drive or Bukoto near Kigozi Plaza"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-[#344e41]"
                  />
                </div>

                <div className="mt-4">
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Order Notes (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Please call before arrival, deliver in afternoon"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-xs"
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <h3 className="text-sm font-bold text-[#344e41] mb-3 uppercase tracking-wider">2. Secure Payment Gateway (Uganda)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    onClick={() => setPaymentMethod('MTN Mobile Money')}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === 'MTN Mobile Money' ? 'border-[#344e41] bg-amber-50/40 shadow-sm' : 'border-neutral-200 bg-neutral-50'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-amber-600" />
                    <div>
                      <span className="block font-bold text-xs text-neutral-800">MTN Mobile Money</span>
                      <span className="text-[10px] text-neutral-500">Instant USSD prompt</span>
                    </div>
                  </label>

                  <label
                    onClick={() => setPaymentMethod('Airtel Money')}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === 'Airtel Money' ? 'border-[#344e41] bg-red-50/40 shadow-sm' : 'border-neutral-200 bg-neutral-50'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-red-600" />
                    <div>
                      <span className="block font-bold text-xs text-neutral-800">Airtel Money</span>
                      <span className="text-[10px] text-neutral-500">Instant USSD prompt</span>
                    </div>
                  </label>

                  <label
                    onClick={() => setPaymentMethod('Visa/Mastercard')}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === 'Visa/Mastercard' ? 'border-[#344e41] bg-blue-50/40 shadow-sm' : 'border-neutral-200 bg-neutral-50'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-blue-600" />
                    <div>
                      <span className="block font-bold text-xs text-neutral-800">Visa / Mastercard</span>
                      <span className="text-[10px] text-neutral-500">Secure card gateway</span>
                    </div>
                  </label>

                  <label
                    onClick={() => setPaymentMethod('Cash on Delivery')}
                    className={`flex items-center space-x-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      paymentMethod === 'Cash on Delivery' ? 'border-[#344e41] bg-emerald-50/40 shadow-sm' : 'border-neutral-200 bg-neutral-50'
                    }`}
                  >
                    <Banknote className="w-5 h-5 text-emerald-600" />
                    <div>
                      <span className="block font-bold text-xs text-neutral-800">Cash on Delivery</span>
                      <span className="text-[10px] text-neutral-500">Pay upon delivery</span>
                    </div>
                  </label>
                </div>

                {(paymentMethod === 'MTN Mobile Money' || paymentMethod === 'Airtel Money') && (
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">Mobile Money Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 0772123456"
                        value={momoNumber}
                        onChange={(e) => setMomoNumber(e.target.value)}
                        className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">MoMo PIN (Simulation)</label>
                      <input
                        type="password"
                        required
                        maxLength={4}
                        placeholder="••••"
                        value={momoPin}
                        onChange={(e) => setMomoPin(e.target.value)}
                        className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2 text-xs"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'Visa/Mastercard' && (
                  <div className="mt-3 space-y-2">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1">Card Number *</label>
                      <input
                        type="text"
                        required
                        placeholder="4532 •••• •••• 8920"
                        className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2 text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Order summary block */}
              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Items Subtotal ({cart.reduce((a,c)=>a+c.quantity,0)}):</span>
                  <span className="font-semibold text-neutral-800">{formatUgx(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Delivery ({district}):</span>
                  <span className="font-semibold text-neutral-800">{deliveryFee === 0 ? 'FREE' : formatUgx(deliveryFee)}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-neutral-300 font-bold text-sm text-[#344e41]">
                  <span>Total Amount:</span>
                  <span>{formatUgx(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#344e41] hover:bg-[#283618] text-[#fefae0] py-4 rounded-xl font-semibold text-sm transition-all shadow-xl flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-[#d4af37]" />
                <span>Confirm & Pay securely ({formatUgx(total)})</span>
              </button>

            </form>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
