import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { X, Sparkles, Loader2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AiConsultantModal: React.FC = () => {
  const { isAiConsultantOpen, setIsAiConsultantOpen, products } = useShop();

  const [skinType, setSkinType] = useState('Dry & Uneven Skin');
  const [concerns, setConcerns] = useState('Dryness, dullness and edge hair breakage');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);

  const handleGenerateAdvice = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAdvice(null);

    try {
      const res = await fetch('/api/skincare-consultant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skinType, concerns, productList: products })
      });
      const data = await res.json();
      if (data.advice) {
        setAdvice(data.advice);
      } else {
        setAdvice('Could not generate advice at this time. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setAdvice('Network error while connecting to Varuune AI Advisor.');
    } finally {
      setLoading(false);
    }
  };

  if (!isAiConsultantOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-[#dad7cd]"
        >
          <div className="bg-[#344e41] text-[#fefae0] p-6 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-[#d4af37]" />
              <h2 className="font-serif font-bold text-lg">Varuune AI Skincare & Wellness Consultant ✨</h2>
            </div>
            <button onClick={() => setIsAiConsultantOpen(false)} className="p-2 rounded-full hover:bg-white/10 text-[#fefae0]">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            <p className="text-xs text-neutral-600 leading-relaxed">
              Let our expert AI aesthetician analyze your beauty profile and recommend the ideal Varuune regimen for your skin and hair goals.
            </p>

            <form onSubmit={handleGenerateAdvice} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">Your Skin or Hair Type</label>
                <select
                  value={skinType}
                  onChange={(e) => setSkinType(e.target.value)}
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2 text-xs"
                >
                  <option value="Dry & Dehydrated Skin">Dry & Dehydrated Skin</option>
                  <option value="Oily & Acne-Prone Skin">Oily & Acne-Prone Skin</option>
                  <option value="Combination Skin">Combination Skin</option>
                  <option value="Natural Hair & Coils (Dry Edges)">Natural Hair & Coils (Dry Edges)</option>
                  <option value="Sensitive Skin">Sensitive Skin</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">Main Beauty & Wellness Concerns</label>
                <input
                  type="text"
                  value={concerns}
                  onChange={(e) => setConcerns(e.target.value)}
                  placeholder="e.g. Dryness, glowing skin, hair thinning, dark spots"
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2 text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#344e41] hover:bg-[#283618] text-[#fefae0] py-3 rounded-xl font-semibold text-xs transition-colors shadow-md flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#d4af37]" />
                    <span>Consulting Varuune Aesthetician...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-[#d4af37]" />
                    <span>Generate Personalized Routine ✨</span>
                  </>
                )}
              </button>
            </form>

            {advice && (
              <div className="bg-[#fefae0]/60 p-6 rounded-2xl border border-[#d4af37]/40 space-y-3">
                <h4 className="font-serif font-bold text-[#344e41] text-sm flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-[#d4af37]" />
                  <span>Your Custom Varuune Regimen</span>
                </h4>
                <div className="text-xs text-neutral-700 leading-relaxed whitespace-pre-line font-medium">
                  {advice}
                </div>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
