import React from 'react';
import { Sparkles, Leaf, ShieldCheck, HeartHandshake } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      
      {/* Hero About */}
      <div className="bg-[#fefae0] text-[#344e41] border border-[#dad7cd] rounded-3xl p-8 sm:p-16 text-center shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#b8860b] font-semibold">Our Heritage & Vision</span>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-[#344e41]">
            NOURISH. GLOW. ELEVATE.
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 font-light leading-relaxed">
            Varuune Skincare.co is Uganda’s premier luxury beauty and body wellness brand. We combine time-honored African botanical traditions with modern scientific formulation to deliver uncompromising skincare and haircare excellence.
          </p>
        </div>
      </div>

      {/* Story grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-widest text-[#588157] font-semibold">Crafted in Uganda</span>
          <h2 className="text-3xl font-serif font-bold text-[#344e41]">
            Pure Ingredients, Ethical Sourcing & Unmatched Quality
          </h2>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Founded with a vision to celebrate natural beauty, Varuune exclusively creates its own branded products spanning luxurious whipped shea butters, revitalizing hair growth oils, and golden shimmer body wellness essentials.
          </p>
          <p className="text-sm text-neutral-600 leading-relaxed">
            We work directly with local cooperatives in Uganda to source raw, unrefined Nile shea butter and botanical extracts, ensuring sustainable livelihoods and the highest grade of purity in every bottle.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="flex items-start space-x-3">
              <Leaf className="w-5 h-5 text-[#588157] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-[#344e41]">100% Natural</h4>
                <p className="text-[11px] text-neutral-500">Free from harsh parabens and sulfates.</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <ShieldCheck className="w-5 h-5 text-[#588157] flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-xs text-[#344e41]">Dermatologist Approved</h4>
                <p className="text-[11px] text-neutral-500">Formulated for sensitive and radiant skin.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-[#d4af37]/20 rounded-3xl blur-xl"></div>
          <img
            src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800"
            alt="Varuune Skincare Lab & Products"
            className="relative rounded-3xl shadow-xl w-full h-[400px] object-cover"
          />
        </div>
      </div>

      {/* Values Banner */}
      <div className="bg-neutral-100 rounded-3xl p-10 border border-[#dad7cd]">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widest text-[#588157] font-semibold">Our Core Promises</span>
          <h2 className="text-3xl font-serif font-bold text-[#344e41] mt-1">Why Choose Varuune?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-[#d4af37] mx-auto" />
            <h3 className="font-serif font-bold text-base text-[#344e41]">Exclusive Formulation</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Every product is branded, formulated, and tested exclusively by Varuune to guarantee premium standards.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200 text-center space-y-3">
            <HeartHandshake className="w-8 h-8 text-[#588157] mx-auto" />
            <h3 className="font-serif font-bold text-base text-[#344e41]">Community Empowered</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Empowering local Ugandan women shea producers with fair trade practices and sustainable economic growth.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200 text-center space-y-3">
            <ShieldCheck className="w-8 h-8 text-[#344e41] mx-auto" />
            <h3 className="font-serif font-bold text-base text-[#344e41]">Reliable Delivery</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Fast, secure delivery across Kampala, Entebbe, Jinja, and all districts in Uganda with flexible mobile money payments.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
