import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Sparkles, Phone, Mail, MapPin, Instagram, MessageCircle, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentPage, setSelectedCategory, showToast } = useShop();
  const [emailInput, setEmailInput] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      showToast('Thank you for subscribing! Use code GLOW10 for 10% off.');
      setEmailInput('');
    }
  };

  return (
    <footer className="bg-[#283618] text-[#fefae0] pt-16 pb-12 border-t border-[#344e41]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter section */}
        <div className="bg-[#344e41] rounded-3xl p-8 mb-16 shadow-xl border border-[#d4af37]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-2xl font-serif font-bold text-[#fefae0] mb-2 flex items-center justify-center md:justify-start space-x-2">
              <Sparkles className="w-5 h-5 text-[#d4af37]" />
              <span>Join the Varuune Glow Club</span>
            </h3>
            <p className="text-sm text-[#dad7cd]">
              Subscribe for exclusive skincare tips, new product drops, and receive an instant <strong className="text-[#d4af37]">10% discount code</strong>.
            </p>
          </div>
          <form onSubmit={handleNewsletter} className="w-full md:w-auto flex items-center space-x-2">
            <input
              type="email"
              placeholder="Enter your email address"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              required
              className="bg-[#283618] border border-[#d4af37]/50 px-4 py-3 rounded-xl text-sm text-[#fefae0] placeholder-[#dad7cd]/60 focus:outline-none focus:ring-2 focus:ring-[#d4af37] w-full md:w-72"
            />
            <button
              type="submit"
              className="bg-[#d4af37] hover:bg-[#c5a059] text-[#283618] font-semibold px-6 py-3 rounded-xl text-sm transition-all shadow-md flex items-center space-x-1 whitespace-nowrap"
            >
              <span>Subscribe</span>
              <Send className="w-4 h-4 ml-1" />
            </button>
          </form>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div>
            <h2 className="text-2xl font-serif font-bold tracking-widest text-[#fefae0] mb-2">
              VARUUNE <span className="text-[#d4af37] font-light">SKINCARE</span>
            </h2>
            <p className="text-xs tracking-[0.2em] text-[#d4af37] font-semibold uppercase mb-4">
              Nourish. Glow. Elevate.
            </p>
            <p className="text-sm text-[#dad7cd] leading-relaxed mb-6">
              Crafted in Uganda with pure Nile shea butter, botanical extracts, and luxurious natural oils designed for radiant beauty and body wellness.
            </p>
            <div className="flex items-center space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#344e41] flex items-center justify-center text-[#fefae0] hover:bg-[#d4af37] hover:text-[#283618] transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://whatsapp.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-[#344e41] flex items-center justify-center text-[#fefae0] hover:bg-[#d4af37] hover:text-[#283618] transition-colors" aria-label="WhatsApp">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base font-serif font-semibold text-[#d4af37] mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-[#dad7cd]">
              <li>
                <button onClick={() => { setCurrentPage('home'); window.scrollTo({top:0}); }} className="hover:text-[#fefae0] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('shop'); setSelectedCategory('All'); window.scrollTo({top:0}); }} className="hover:text-[#fefae0] transition-colors">
                  Shop All Products
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('shop'); setSelectedCategory('Skincare'); window.scrollTo({top:0}); }} className="hover:text-[#fefae0] transition-colors">
                  Skincare Collection
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('shop'); setSelectedCategory('Haircare'); window.scrollTo({top:0}); }} className="hover:text-[#fefae0] transition-colors">
                  Haircare Collection
                </button>
              </li>
              <li>
                <button onClick={() => { setCurrentPage('shop'); setSelectedCategory('Body Wellness'); window.scrollTo({top:0}); }} className="hover:text-[#fefae0] transition-colors">
                  Body Wellness
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-base font-serif font-semibold text-[#d4af37] mb-4">Customer Support</h4>
            <ul className="space-y-2.5 text-sm text-[#dad7cd]">
              <li><span className="hover:text-[#fefae0] cursor-pointer">Delivery & Shipping (Kampala & Upcountry)</span></li>
              <li><span className="hover:text-[#fefae0] cursor-pointer">Mobile Money Payments Guide</span></li>
              <li><span className="hover:text-[#fefae0] cursor-pointer">Returns & Exchanges</span></li>
              <li><span className="hover:text-[#fefae0] cursor-pointer">Privacy Policy & Terms</span></li>
              <li><span className="hover:text-[#fefae0] cursor-pointer">FAQ</span></li>
            </ul>
          </div>

          {/* Contact & Uganda Hub */}
          <div>
            <h4 className="text-base font-serif font-semibold text-[#d4af37] mb-4">Visit & Contact</h4>
            <ul className="space-y-3 text-sm text-[#dad7cd]">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#d4af37] flex-shrink-0 mt-0.5" />
                <span>Kampala, Uganda (Deliveries across all districts & East Africa)</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                <span>+256 700 123456 / +256 772 987654</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#d4af37] flex-shrink-0" />
                <span>hello@varuuneskincare.co</span>
              </li>
            </ul>
            <div className="mt-6 pt-4 border-t border-[#344e41] text-xs text-[#dad7cd]/80">
              <p className="font-semibold text-[#d4af37] mb-1">Accepted Payments:</p>
              <p>MTN Mobile Money, Airtel Money, Visa, Mastercard, Cash on Delivery</p>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-[#344e41] text-center text-xs text-[#dad7cd]/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} Varuune Skincare.co. All rights reserved.</p>
          <p className="tracking-widest font-serif text-[#d4af37]">NOURISH. GLOW. ELEVATE.</p>
        </div>

      </div>
    </footer>
  );
};
