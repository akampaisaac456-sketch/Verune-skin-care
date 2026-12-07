import React, { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { X, Star, ShoppingBag, Check, ShieldCheck, Leaf, Heart, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductModal: React.FC = () => {
  const {
    selectedProductForModal,
    setSelectedProductForModal,
    addToCart,
    reviews,
    addReview,
    wishlist,
    toggleWishlist,
    products,
    trackViewedProduct
  } = useShop();

  useEffect(() => {
    if (selectedProductForModal) {
      trackViewedProduct(selectedProductForModal);
    }
  }, [selectedProductForModal]);

  if (!selectedProductForModal) return null;

  const product = selectedProductForModal;
  const isWishlisted = wishlist.includes(product.id);

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'Standard');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Review form state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [activeTab, setActiveTab] = useState<'details' | 'ingredients' | 'reviews'>('details');

  const productReviews = reviews.filter(r => r.productId === product.id);

  // Frequently bought together (suggest other products)
  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 2);

  const handleAddReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewAuthor.trim() && reviewComment.trim()) {
      addReview({
        productId: product.id,
        author: reviewAuthor,
        rating: Number(reviewRating),
        comment: reviewComment
      });
      setReviewAuthor('');
      setReviewComment('');
    }
  };

  const formatUgx = (price: number) => {
    return `UGX ${price.toLocaleString()}`;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden relative border border-[#dad7cd]"
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedProductForModal(null)}
            className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white text-neutral-700 p-2 rounded-full shadow-md transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Left: Images */}
            <div className="bg-neutral-100 p-6 flex flex-col justify-between">
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-inner mb-4">
                <img
                  src={product.images[activeImageIndex] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                />
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`absolute top-4 left-4 p-2.5 rounded-full shadow-md transition-all ${
                    isWishlisted ? 'bg-[#d4af37] text-white' : 'bg-white text-neutral-600 hover:text-[#344e41]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Thumbnail selector */}
              {product.images.length > 1 && (
                <div className="flex space-x-3 justify-center">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                        activeImageIndex === idx ? 'border-[#344e41] shadow-md scale-105' : 'border-transparent opacity-70'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Trust Badge footer */}
              <div className="mt-6 pt-4 border-t border-[#dad7cd]/60 grid grid-cols-2 gap-2 text-xs text-[#344e41]">
                <div className="flex items-center space-x-1.5">
                  <Leaf className="w-4 h-4 text-[#588157]" />
                  <span>100% Organic Extracts</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#588157]" />
                  <span>Secure Uganda Delivery</span>
                </div>
              </div>
            </div>

            {/* Right: Product Details */}
            <div className="p-6 sm:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase font-semibold text-[#588157] tracking-wider bg-[#588157]/10 px-3 py-1 rounded-full">
                    {product.category} • {product.subCategory}
                  </span>
                  <div className="flex items-center space-x-1 text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-bold text-neutral-800">{product.rating}</span>
                    <span className="text-xs text-neutral-400">({product.reviewsCount} reviews)</span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#344e41] mb-2">
                  {product.name}
                </h2>

                <div className="text-2xl font-bold text-[#344e41] mb-4">
                  {formatUgx(product.price)}
                </div>

                {/* Tabs selection */}
                <div className="flex border-b border-[#dad7cd] mb-4 text-sm">
                  <button
                    onClick={() => setActiveTab('details')}
                    className={`pb-2 mr-6 font-medium transition-colors ${
                      activeTab === 'details' ? 'border-b-2 border-[#344e41] text-[#344e41]' : 'text-neutral-400 hover:text-neutral-700'
                    }`}
                  >
                    Details & Benefits
                  </button>
                  <button
                    onClick={() => setActiveTab('ingredients')}
                    className={`pb-2 mr-6 font-medium transition-colors ${
                      activeTab === 'ingredients' ? 'border-b-2 border-[#344e41] text-[#344e41]' : 'text-neutral-400 hover:text-neutral-700'
                    }`}
                  >
                    Ingredients & Use
                  </button>
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`pb-2 font-medium transition-colors ${
                      activeTab === 'reviews' ? 'border-b-2 border-[#344e41] text-[#344e41]' : 'text-neutral-400 hover:text-neutral-700'
                    }`}
                  >
                    Reviews ({productReviews.length})
                  </button>
                </div>

                {/* Tab content */}
                <div className="text-sm text-neutral-600 mb-6 space-y-4">
                  {activeTab === 'details' && (
                    <>
                      <p className="leading-relaxed">{product.description}</p>
                      <div>
                        <h4 className="font-semibold text-[#344e41] mb-2">Key Benefits:</h4>
                        <ul className="space-y-1.5">
                          {product.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <Check className="w-4 h-4 text-[#588157] flex-shrink-0" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Frequently bought together suggestion */}
                      {relatedProducts.length > 0 && (
                        <div className="pt-4 border-t border-neutral-200">
                          <h4 className="text-xs font-bold text-[#344e41] mb-2 uppercase tracking-wider">Frequently Bought Together</h4>
                          <div className="space-y-2">
                            {relatedProducts.map(rel => (
                              <div key={rel.id} className="flex items-center justify-between bg-neutral-50 p-2.5 rounded-xl border border-neutral-200">
                                <div className="flex items-center space-x-2">
                                  <img src={rel.images[0]} alt="" className="w-10 h-10 object-cover rounded-lg" />
                                  <div>
                                    <span className="font-bold text-xs text-neutral-800 block truncate max-w-[180px]">{rel.name}</span>
                                    <span className="text-[10px] text-[#344e41] font-semibold">{formatUgx(rel.price)}</span>
                                  </div>
                                </div>
                                <button
                                  onClick={() => addToCart(rel, rel.sizes[0] || 'Standard', 1)}
                                  className="bg-[#344e41] text-white px-3 py-1.5 rounded-lg text-[10px] font-semibold flex items-center space-x-1"
                                >
                                  <Plus className="w-3 h-3" />
                                  <span>Add</span>
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {activeTab === 'ingredients' && (
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold text-[#344e41] mb-1">Full Ingredients:</h4>
                        <p className="text-xs bg-neutral-50 p-3 rounded-xl border border-neutral-200 leading-relaxed text-neutral-700">
                          {product.ingredients}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-[#344e41] mb-1">Directions for Use:</h4>
                        <p className="text-xs bg-neutral-50 p-3 rounded-xl border border-neutral-200 leading-relaxed text-neutral-700">
                          {product.directions}
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === 'reviews' && (
                    <div className="space-y-4">
                      <div className="max-h-48 overflow-y-auto space-y-3 pr-2">
                        {productReviews.length === 0 ? (
                          <p className="text-xs text-neutral-400 italic">No reviews yet for this product. Be the first to share your experience!</p>
                        ) : (
                          productReviews.map(rev => (
                            <div key={rev.id} className="bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-semibold text-neutral-800 text-xs">{rev.author}</span>
                                <div className="flex text-amber-500">
                                  {[...Array(rev.rating)].map((_, i) => (
                                    <Star key={i} className="w-3 h-3 fill-current" />
                                  ))}
                                </div>
                              </div>
                              <p className="text-xs text-neutral-600 mb-1">{rev.comment}</p>
                              <span className="text-[10px] text-neutral-400">{rev.date}</span>
                            </div>
                          ))
                        )}
                      </div>

                      {/* Add Review Form */}
                      <form onSubmit={handleAddReviewSubmit} className="pt-3 border-t border-neutral-200 space-y-2">
                        <h5 className="text-xs font-bold text-[#344e41]">Write a Review</h5>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            placeholder="Your Name (e.g., Brenda, Kampala)"
                            value={reviewAuthor}
                            onChange={(e) => setReviewAuthor(e.target.value)}
                            required
                            className="bg-neutral-50 border border-neutral-300 rounded-lg px-3 py-1.5 text-xs"
                          />
                          <select
                            value={reviewRating}
                            onChange={(e) => setReviewRating(Number(e.target.value))}
                            className="bg-neutral-50 border border-neutral-300 rounded-lg px-3 py-1.5 text-xs"
                          >
                            <option value={5}>5 Stars - Exceptional</option>
                            <option value={4}>4 Stars - Great</option>
                            <option value={3}>3 Stars - Good</option>
                          </select>
                        </div>
                        <textarea
                          placeholder="Share your experience with this product..."
                          value={reviewComment}
                          onChange={(e) => setReviewComment(e.target.value)}
                          required
                          rows={2}
                          className="w-full bg-neutral-50 border border-neutral-300 rounded-lg p-2 text-xs"
                        />
                        <button
                          type="submit"
                          className="w-full bg-[#344e41] hover:bg-[#283618] text-white py-2 rounded-lg text-xs font-semibold transition-colors"
                        >
                          Submit Review
                        </button>
                      </form>
                    </div>
                  )}
                </div>

              </div>

              {/* Size & Quantity & Add to Cart */}
              <div className="pt-4 border-t border-[#dad7cd]/60 space-y-4">
                
                {/* Size selector */}
                {product.sizes && product.sizes.length > 0 && (
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1.5">Select Size / Variation:</label>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 rounded-xl text-xs font-medium border transition-all ${
                            selectedSize === size
                              ? 'bg-[#344e41] text-[#fefae0] border-[#344e41] shadow-md'
                              : 'bg-white text-neutral-700 border-[#dad7cd] hover:border-[#344e41]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quantity & Add to Cart button */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border border-[#dad7cd] rounded-xl overflow-hidden bg-neutral-50">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2.5 text-neutral-600 hover:bg-neutral-200 transition-colors text-sm font-bold"
                    >
                      -
                    </button>
                    <span className="px-4 py-2.5 text-sm font-semibold text-neutral-800">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2.5 text-neutral-600 hover:bg-neutral-200 transition-colors text-sm font-bold"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(product, selectedSize, quantity);
                      setSelectedProductForModal(null);
                    }}
                    className="flex-grow bg-[#344e41] hover:bg-[#283618] text-[#fefae0] py-3.5 px-6 rounded-xl font-semibold text-sm transition-all shadow-xl flex items-center justify-center space-x-2"
                  >
                    <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
                    <span>Add to Cart • {formatUgx(product.price * quantity)}</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
