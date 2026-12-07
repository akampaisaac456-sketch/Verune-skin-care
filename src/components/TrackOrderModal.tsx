import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, Search, Truck, CheckCircle2, Clock, PackageCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from '../types';

export const TrackOrderModal: React.FC = () => {
  const { isTrackerOpen, setIsTrackerOpen, orders } = useShop();

  const [searchId, setSearchId] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const found = orders.find(o => o.id.toLowerCase() === searchId.trim().toLowerCase());
    setSearchedOrder(found || null);
    setHasSearched(true);
  };

  const statusSteps = ['Pending payment', 'Payment confirmed', 'Processing', 'Dispatched', 'Delivered'];

  const getStepIndex = (status: string) => {
    return statusSteps.indexOf(status);
  };

  if (!isTrackerOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-[#dad7cd]"
        >
          <div className="bg-[#344e41] text-[#fefae0] p-6 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Truck className="w-5 h-5 text-[#d4af37]" />
              <h2 className="font-serif font-bold text-lg">Track Your Varuune Order</h2>
            </div>
            <button onClick={() => setIsTrackerOpen(false)} className="p-2 rounded-full hover:bg-white/10 text-[#fefae0]">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            <form onSubmit={handleSearch} className="flex space-x-2">
              <input
                type="text"
                required
                placeholder="Enter Order ID (e.g. VAR-1084)"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="flex-1 bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-xs uppercase"
              />
              <button
                type="submit"
                className="bg-[#344e41] hover:bg-[#283618] text-[#fefae0] px-5 py-2.5 rounded-xl text-xs font-semibold shadow-md flex items-center space-x-1"
              >
                <Search className="w-4 h-4" />
                <span>Track</span>
              </button>
            </form>

            {hasSearched && (
              <div>
                {searchedOrder ? (
                  <div className="bg-neutral-50 p-5 rounded-2xl border border-neutral-200 space-y-4">
                    <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
                      <div>
                        <span className="text-xs text-neutral-400">Order ID</span>
                        <h4 className="font-bold text-[#344e41] text-sm">{searchedOrder.id}</h4>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-neutral-400">Status</span>
                        <span className="block text-xs font-bold text-[#d4af37] bg-[#d4af37]/10 px-2.5 py-1 rounded-full">
                          {searchedOrder.status}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-neutral-500">Customer Name:</span>
                        <span className="font-semibold text-neutral-800">{searchedOrder.customerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500">Delivery Location:</span>
                        <span className="font-semibold text-neutral-800">{searchedOrder.district}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500">Payment Method:</span>
                        <span className="font-semibold text-neutral-800">{searchedOrder.paymentMethod}</span>
                      </div>
                    </div>

                    {/* Progress indicator */}
                    <div className="pt-3 border-t border-neutral-200">
                      <span className="text-xs font-semibold text-neutral-700 block mb-2">Order Progress:</span>
                      <div className="flex items-center justify-between">
                        {statusSteps.map((step, idx) => {
                          const currentIndex = getStepIndex(searchedOrder.status);
                          const isCompleted = idx <= currentIndex;
                          return (
                            <div key={step} className="flex flex-col items-center flex-1">
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                                isCompleted ? 'bg-[#344e41] text-[#fefae0]' : 'bg-neutral-200 text-neutral-400'
                              }`}>
                                {isCompleted ? <CheckCircle2 className="w-4 h-4 text-[#d4af37]" /> : idx + 1}
                              </div>
                              <span className="text-[9px] text-neutral-500 mt-1 text-center truncate w-16">{step}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="text-center py-8 text-neutral-500 text-xs">
                    <Clock className="w-10 h-10 text-neutral-300 mx-auto mb-2" />
                    <p>No order found with ID "{searchId}". Please check your order confirmation SMS or email.</p>
                  </div>
                )}
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
