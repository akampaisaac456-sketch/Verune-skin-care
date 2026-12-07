import React from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkles, ShieldCheck, Leaf, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  const { setCurrentPage, setSelectedCategory, setIsAiConsultantOpen } = useShop();

  return (
    <div className="relative bg-[#fefae0] text-[#344e41] overflow-hidden border-b border-[#dad7cd]/60">
      {/* Decorative background overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="inline-flex items-center space-x-2 bg-[#d4af37]/15 border border-[#d4af37]/40 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider text-[#b8860b]">
              <Sparkles className="w-4 h-4" />
              <span>UGANDA’S PREMIER LUXURY SKIN & BODY WELLNESS BRAND</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight leading-tight text-[#344e41]">
              NOURISH. <span className="text-[#b8860b] font-light">GLOW.</span> ELEVATE.
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 max-w-2xl font-light leading-relaxed mx-auto lg:mx-0">
              Discover the transformative power of pure Ugandan Nile shea butter, botanical extracts, and golden body wellness oils crafted exclusively for radiant, healthy skin and hair.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => { setCurrentPage('shop'); setSelectedCategory('All'); }}
                className="bg-[#344e41] hover:bg-[#283618] text-[#fefae0] font-semibold px-8 py-4 rounded-xl text-sm transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5"
              >
                Shop Luxury Collection
              </button>
              <button
                onClick={() => setIsAiConsultantOpen(true)}
                className="bg-white hover:bg-neutral-100 text-[#344e41] border border-[#344e41]/30 font-semibold px-8 py-4 rounded-xl text-sm transition-all flex items-center space-x-2 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-[#b8860b]" />
                <span>Get AI Routine ✨</span>
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#dad7cd] mt-8">
              <div className="flex flex-col items-center lg:items-start">
                <Leaf className="w-5 h-5 text-[#b8860b] mb-1" />
                <span className="text-xs font-medium text-[#344e41]">100% Natural</span>
                <span className="text-[10px] text-neutral-500">Pure Botanicals</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <ShieldCheck className="w-5 h-5 text-[#b8860b] mb-1" />
                <span className="text-xs font-medium text-[#344e41]">Dermatologist Tested</span>
                <span className="text-[10px] text-neutral-500">Safe & Gentle</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <HeartHandshake className="w-5 h-5 text-[#b8860b] mb-1" />
                <span className="text-xs font-medium text-[#344e41]">Made in Uganda</span>
                <span className="text-[10px] text-neutral-500">Locally Crafted</span>
              </div>
            </div>

          </motion.div>

          {/* Right Image Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#d4af37]/20 to-[#344e41]/15 rounded-3xl blur-2xl"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-[#d4af37]/30 bg-white">
                <img
                  src="https://images.unsplash.com/photo-1608248597359-f37b427b5d13?auto=format&fit=crop&q=80&w=800"
                  alt="Varuune Skincare Luxury Products"
                  className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-8">
                  <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-1">Featured Best Seller</span>
                  <h3 className="text-2xl font-serif font-bold text-white mb-2">Pure Ugandan Whipped Shea Butter</h3>
                  <p className="text-xs text-neutral-200">Enriched with organic jojoba & vitamin E for deep 24hr nourishment.</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};
