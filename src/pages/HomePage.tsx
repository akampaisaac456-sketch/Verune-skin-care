import React from 'react';
import { useShop } from '../context/ShopContext';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { Sparkles, Star, Award, ShieldCheck, Heart, ArrowRight, Instagram, MessageCircle, ShoppingBag } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { products, bundles, addBundleToCart, setCurrentPage, setSelectedCategory, recentlyViewed } = useShop();

  return (
    <div>
      {/* Hero */}
      <Hero />

      {/* Flagship Launch Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-[#588157] font-semibold">Official Launch Collection</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#344e41] mt-1 mb-3">Varuune Flagship Products</h2>
          <p className="text-sm text-neutral-600">Pure, organic formulas manufactured and tested exclusively by Varuune Skincare.co.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Special Bundle Offers */}
      <section className="bg-[#fefae0]/70 py-16 border-y border-[#dad7cd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-[#b8860b] font-semibold">Save 15% on Sets</span>
            <h2 className="text-3xl font-serif font-bold text-[#344e41] mt-1">Exclusive Bundle Offers</h2>
            <p className="text-sm text-neutral-600">Curated combinations designed for complete head-to-toe nourishment.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bundles.map(bundle => (
              <div key={bundle.id} className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-[#dad7cd] flex flex-col sm:flex-row items-center gap-6">
                <img src={bundle.image} alt={bundle.name} className="w-40 h-40 object-cover rounded-2xl shadow-inner flex-shrink-0" />
                <div className="space-y-3 flex-1">
                  <span className="bg-[#d4af37] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Save 15% Bundle
                  </span>
                  <h3 className="text-xl font-serif font-bold text-[#344e41]">{bundle.name}</h3>
                  <p className="text-xs text-neutral-600 leading-relaxed">{bundle.description}</p>
                  <div className="flex items-center space-x-3">
                    <span className="text-lg font-bold text-[#344e41]">UGX {bundle.price.toLocaleString()}</span>
                    <span className="text-xs text-neutral-400 line-through">UGX {bundle.originalPrice.toLocaleString()}</span>
                  </div>
                  <button
                    onClick={() => addBundleToCart(bundle)}
                    className="w-full bg-[#344e41] hover:bg-[#283618] text-[#fefae0] py-2.5 rounded-xl text-xs font-semibold shadow-md flex items-center justify-center space-x-1.5"
                  >
                    <ShoppingBag className="w-4 h-4 text-[#d4af37]" />
                    <span>Add Bundle to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Viewed Products */}
      {recentlyViewed.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h3 className="font-serif font-bold text-xl text-[#344e41] mb-6">Recently Viewed Products</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {recentlyViewed.map(product => (
              <ProductCard key={`recent-${product.id}`} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Brand Intro Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#fefae0] border border-[#dad7cd] rounded-3xl overflow-hidden shadow-xl text-[#344e41] grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 p-8 sm:p-12 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[#d4af37]/20 border border-[#d4af37]/40 px-4 py-1.5 rounded-full text-xs font-semibold text-[#b8860b]">
              <Sparkles className="w-4 h-4" />
              <span>THE VARUUNE PHILOSOPHY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold leading-tight text-[#344e41]">
              NOURISH. GLOW. ELEVATE.
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Every Varuune Skincare.co formulation is meticulously crafted in Uganda using ethically sourced Nile shea butter, cold-pressed plant oils, and potent botanical extracts. We believe in luxurious self-care that celebrates natural radiance and uncompromising skin health.
            </p>
          </div>
          <div className="lg:col-span-6 h-full min-h-[350px]">
            <img
              src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800"
              alt="Varuune Ingredients"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Instagram & TikTok Social Content Gallery */}
      <section className="bg-neutral-100 py-16 border-t border-[#dad7cd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-widest text-[#588157] font-semibold">@varuuneskincare.co</span>
          <h2 className="text-3xl font-serif font-bold text-[#344e41] mt-1 mb-8">Follow Our Glow Journey</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square rounded-2xl overflow-hidden relative group shadow-sm">
              <img src="https://images.unsplash.com/photo-1608248597359-f37b427b5d13?auto=format&fit=crop&q=80&w=600" alt="Instagram" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs">
                <Instagram className="w-6 h-6 mr-1" /> View Post
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden relative group shadow-sm">
              <img src="https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=600" alt="Instagram" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs">
                <Instagram className="w-6 h-6 mr-1" /> View Post
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden relative group shadow-sm">
              <img src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600" alt="TikTok" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs">
                <Sparkles className="w-6 h-6 mr-1" /> TikTok Reel
              </div>
            </div>
            <div className="aspect-square rounded-2xl overflow-hidden relative group shadow-sm">
              <img src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600" alt="Instagram" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-xs">
                <Instagram className="w-6 h-6 mr-1" /> View Post
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-white py-16 border-t border-[#dad7cd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-widest text-[#588157] font-semibold">Customer Love</span>
            <h2 className="text-3xl font-serif font-bold text-[#344e41] mt-1">Loved Across Uganda</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-neutral-50 p-8 rounded-3xl shadow-sm border border-[#dad7cd]/60 space-y-4">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed italic">
                "The whipped shea butter is unmatched! My skin has never looked so nourished and glowing through the dry season. Delivery in Kampala was super fast."
              </p>
              <div className="pt-2 border-t border-neutral-200">
                <span className="block font-bold text-xs text-[#344e41]">Amina Nankya</span>
                <span className="text-[10px] text-neutral-400">Kampala, Uganda</span>
              </div>
            </div>

            <div className="bg-neutral-50 p-8 rounded-3xl shadow-sm border border-[#dad7cd]/60 space-y-4">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed italic">
                "My hairline edges were struggling, but after 3 weeks of using the Varuune Hair Growth Oil, baby hairs are popping up everywhere! Thank you Varuune!"
              </p>
              <div className="pt-2 border-t border-neutral-200">
                <span className="block font-bold text-xs text-[#344e41]">Grace Atuhaire</span>
                <span className="text-[10px] text-neutral-400">Entebbe, Uganda</span>
              </div>
            </div>

            <div className="bg-neutral-50 p-8 rounded-3xl shadow-sm border border-[#dad7cd]/60 space-y-4">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed italic">
                "The Aloe Vera Gel is extremely soothing after a long day in the sun. Pure quality and zero sticky residue."
              </p>
              <div className="pt-2 border-t border-neutral-200">
                <span className="block font-bold text-xs text-[#344e41]">David Mugisha</span>
                <span className="text-[10px] text-neutral-400">Jinja, Uganda</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
