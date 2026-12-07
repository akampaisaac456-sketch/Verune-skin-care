import React from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Toast: React.FC = () => {
  const { toastMessage } = useShop();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 right-6 z-50 bg-[#344e41] text-[#fefae0] px-6 py-3.5 rounded-2xl shadow-2xl border border-[#d4af37]/40 flex items-center space-x-3 backdrop-blur-md"
        >
          <Sparkles className="w-5 h-5 text-[#d4af37] animate-pulse" />
          <span className="font-medium text-sm tracking-wide">{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
