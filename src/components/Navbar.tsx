import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Heart, Search, User, Menu, X, Sparkles, ShieldCheck } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    setSelectedCategory,
    cart,
    wishlist,
    setIsCartOpen,
    setIsAuthOpen,
    setIsTrackerOpen,
    setIsAiConsultantOpen,
    searchQuery,
    setSearchQuery,
    user
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleNavClick = (page: string, category?: string) => {
    setCurrentPage(page);
    if (category) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory('All');
    }
    setMobileMenuOpen(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentPage('shop');
      setSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fefae0]/95 backdrop-blur-md border-b border-[#dad7cd]">
      {/* Announcement Bar */}
      <div className="bg-[#344e41] text-[#fefae0] text-xs py-2 px-4 text-center font-medium tracking-wider flex items-center justify-center space-x-2">
        <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
        <span>Free Uganda Delivery on Orders over UGX 150,000 | Use code <strong className="text-[#d4af37]">GLOW10</strong> for 10% off</span>
        <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#344e41] p-2 rounded-lg hover:bg-[#dad7cd]/30"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer text-center lg:text-left" onClick={() => handleNavClick('home')}>
            <h1 className="text-xl sm:text-2xl font-serif font-bold tracking-widest text-[#344e41]">
              VARUUNE <span className="text-[#a3b18a] font-light">SKINCARE</span>
            </h1>
            <p className="text-[10px] sm:text-xs tracking-[0.25em] text-[#588157] font-medium uppercase">
              Nourish. Glow. Elevate.
            </p>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => handleNavClick('home')}
              className={`text-sm font-medium transition-colors hover:text-[#588157] ${
                currentPage === 'home' ? 'text-[#344e41] border-b-2 border-[#344e41] pb-1' : 'text-neutral-600'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('shop', 'All')}
              className={`text-sm font-medium transition-colors hover:text-[#588157] ${
                currentPage === 'shop' ? 'text-[#344e41] border-b-2 border-[#344e41] pb-1' : 'text-neutral-600'
              }`}
            >
              Shop All
            </button>
            <button
              onClick={() => handleNavClick('shop', 'Skincare')}
              className="text-sm font-medium text-neutral-600 hover:text-[#588157] transition-colors"
            >
              Skincare
            </button>
            <button
              onClick={() => handleNavClick('shop', 'Haircare')}
              className="text-sm font-medium text-neutral-600 hover:text-[#588157] transition-colors"
            >
              Haircare
            </button>
            <button
              onClick={() => handleNavClick('shop', 'Body Wellness')}
              className="text-sm font-medium text-neutral-600 hover:text-[#588157] transition-colors"
            >
              Body Wellness
            </button>
            <button
              onClick={() => setIsAiConsultantOpen(true)}
              className="text-sm font-medium text-[#344e41] flex items-center space-x-1.5 bg-[#d4af37]/15 px-3 py-1.5 rounded-full hover:bg-[#d4af37]/25 transition-all shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#b8860b]" />
              <span>AI Routine ✨</span>
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className={`text-sm font-medium transition-colors hover:text-[#588157] ${
                currentPage === 'about' ? 'text-[#344e41] border-b-2 border-[#344e41] pb-1' : 'text-neutral-600'
              }`}
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('admin')}
              className={`text-sm font-medium transition-colors hover:text-[#588157] flex items-center space-x-1 ${
                currentPage === 'admin' ? 'text-[#344e41] border-b-2 border-[#344e41] pb-1' : 'text-neutral-600'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-[#588157]" />
              <span>Admin</span>
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-4">
            
            {/* Search Toggle */}
            <div className="relative">
              {searchOpen ? (
                <form onSubmit={handleSearchSubmit} className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-white border border-[#dad7cd] rounded-full px-3 py-1 shadow-md w-60">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full text-xs outline-none bg-transparent"
                    autoFocus
                  />
                  <button type="submit" className="text-[#344e41] p-1">
                    <Search className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2 text-[#344e41] hover:bg-[#dad7cd]/40 rounded-full transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Track Order */}
            <button
              onClick={() => setIsTrackerOpen(true)}
              className="hidden md:inline-flex text-xs font-medium text-[#344e41] hover:text-[#588157] px-3 py-1.5 rounded-lg border border-[#344e41]/30 transition-colors"
            >
              Track Order
            </button>

            {/* Wishlist */}
            <button
              onClick={() => handleNavClick('shop', 'All')}
              className="p-2 text-[#344e41] hover:bg-[#dad7cd]/40 rounded-full transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-0 right-0 bg-[#d4af37] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Drawer Toggle */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 bg-[#344e41] text-[#fefae0] hover:bg-[#344e41]/90 rounded-full transition-colors relative flex items-center justify-center shadow-md"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#d4af37] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#fefae0]">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* User Account */}
            <button
              onClick={() => setIsAuthOpen(true)}
              className="p-2 text-[#344e41] hover:bg-[#dad7cd]/40 rounded-full transition-colors hidden sm:flex items-center space-x-1"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
              {user && <span className="text-xs font-semibold max-w-[80px] truncate">{user.name.split(' ')[0]}</span>}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#fefae0] border-b border-[#dad7cd] px-6 py-4 space-y-3 shadow-xl">
          <button
            onClick={() => handleNavClick('home')}
            className="block w-full text-left py-2 font-medium text-[#344e41] border-b border-[#dad7cd]/50"
          >
            Home
          </button>
          <button
            onClick={() => handleNavClick('shop', 'All')}
            className="block w-full text-left py-2 font-medium text-[#344e41] border-b border-[#dad7cd]/50"
          >
            Shop All Products
          </button>
          <button
            onClick={() => handleNavClick('shop', 'Skincare')}
            className="block w-full text-left py-2 font-medium text-[#344e41] border-b border-[#dad7cd]/50"
          >
            Skincare Collection
          </button>
          <button
            onClick={() => handleNavClick('shop', 'Haircare')}
            className="block w-full text-left py-2 font-medium text-[#344e41] border-b border-[#dad7cd]/50"
          >
            Haircare Collection
          </button>
          <button
            onClick={() => handleNavClick('shop', 'Body Wellness')}
            className="block w-full text-left py-2 font-medium text-[#344e41] border-b border-[#dad7cd]/50"
          >
            Body Wellness
          </button>
          <button
            onClick={() => { setIsAiConsultantOpen(true); setMobileMenuOpen(false); }}
            className="flex items-center space-x-2 w-full text-left py-2 font-medium text-[#344e41]"
          >
            <Sparkles className="w-4 h-4 text-[#d4af37]" />
            <span>AI Skincare Routine Consultant ✨</span>
          </button>
          <button
            onClick={() => handleNavClick('about')}
            className="block w-full text-left py-2 font-medium text-[#344e41] border-b border-[#dad7cd]/50"
          >
            About Varuune
          </button>
          <button
            onClick={() => { setIsTrackerOpen(true); setMobileMenuOpen(false); }}
            className="block w-full text-left py-2 font-medium text-[#344e41] border-b border-[#dad7cd]/50"
          >
            Track Order
          </button>
          <button
            onClick={() => handleNavClick('admin')}
            className="flex items-center space-x-2 w-full text-left py-2 font-medium text-[#344e41]"
          >
            <ShieldCheck className="w-4 h-4 text-[#588157]" />
            <span>Admin Dashboard</span>
          </button>
        </div>
      )}
    </header>
  );
};
