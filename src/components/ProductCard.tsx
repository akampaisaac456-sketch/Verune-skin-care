import React from 'react';
import { Product } from '../types';
import { useShop } from '../context/ShopContext';
import { Heart, Star, ShoppingBag, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    setSelectedProductForModal
  } = useShop();

  const isWishlisted = wishlist.includes(product.id);

  const formatUgx = (price: number) => {
    return `UGX ${price.toLocaleString()}`;
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#dad7cd]/60 flex flex-col justify-between">
      
      {/* Image Container */}
      <div className="relative overflow-hidden bg-neutral-100 aspect-square">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.isBestSeller && (
            <span className="bg-[#344e41] text-[#fefae0] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
              Best Seller
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-[#d4af37] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all shadow-md ${
            isWishlisted
              ? 'bg-[#d4af37] text-white'
              : 'bg-white/85 text-neutral-600 hover:bg-white hover:text-[#344e41]'
          }`}
          aria-label="Wishlist"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Overlay Button */}
        <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-4">
          <button
            onClick={() => setSelectedProductForModal(product)}
            className="w-full bg-[#344e41]/90 hover:bg-[#344e41] text-[#fefae0] text-xs font-semibold py-2.5 px-4 rounded-xl shadow-lg backdrop-blur-sm flex items-center justify-center space-x-1.5 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-[#588157] font-medium mb-1">
            <span>{product.subCategory}</span>
            <div className="flex items-center space-x-1 text-amber-500">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="text-neutral-700 font-semibold">{product.rating}</span>
              <span className="text-neutral-400">({product.reviewsCount})</span>
            </div>
          </div>

          <h3
            onClick={() => setSelectedProductForModal(product)}
            className="font-serif font-bold text-neutral-800 text-base mb-2 cursor-pointer hover:text-[#344e41] transition-colors line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-neutral-500 line-clamp-2 mb-4 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div className="pt-3 border-t border-[#dad7cd]/40 flex items-center justify-between">
          <div>
            <span className="text-xs text-neutral-400 block">Price</span>
            <span className="text-base font-bold text-[#344e41]">
              {formatUgx(product.price)}
            </span>
          </div>

          <button
            onClick={() => addToCart(product, product.sizes[0] || 'Standard')}
            className="bg-[#344e41] hover:bg-[#283618] text-[#fefae0] p-2.5 rounded-xl transition-all shadow-md flex items-center space-x-1.5"
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="text-xs font-medium hidden sm:inline">Add</span>
          </button>
        </div>

      </div>

    </div>
  );
};
