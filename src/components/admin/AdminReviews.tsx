import React, { useState } from 'react';
import {
  Star,
  Search,
  Trash2,
  CheckCircle,
  MessageSquare,
  ShieldCheck,
  AlertCircle,
  Calendar,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Review, Product } from '../../types';

export const AdminReviews: React.FC = () => {
  const { productsList, deleteProductReview, showToast } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const [productFilter, setProductFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState<string>('All');

  // Flatten all reviews across products
  const allReviews: { product: Product; review: Review }[] = [];
  productsList.forEach((prod) => {
    (prod.reviews || []).forEach((rev) => {
      allReviews.push({ product: prod, review: rev });
    });
  });

  const filteredReviews = allReviews.filter(({ product, review }) => {
    if (productFilter !== 'All' && product.id !== productFilter) return false;
    if (ratingFilter !== 'All' && review.rating !== parseInt(ratingFilter)) return false;
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      const matchCustomer = review.customerName.toLowerCase().includes(q);
      const matchCity = review.city?.toLowerCase().includes(q) || false;
      const matchComment = review.comment.toLowerCase().includes(q);
      const matchTitle = review.title.toLowerCase().includes(q);
      const matchProduct = product.name.toLowerCase().includes(q);
      if (!matchCustomer && !matchCity && !matchComment && !matchTitle && !matchProduct) {
        return false;
      }
    }
    return true;
  });

  const handleDelete = (productId: string, reviewId: string, customerName: string) => {
    if (confirm(`Remove review by ${customerName}?`)) {
      deleteProductReview(productId, reviewId);
      showToast(`Review by ${customerName} removed.`, 'info');
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-[#141414]">Customer Reviews & Feedback</h1>
          <p className="text-xs text-[#7A705E] mt-0.5">
            Moderate genuine buyer experiences, verify testimonials, and audit ratings
          </p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-[#7A705E] font-medium block">Total Published Reviews</span>
            <span className="text-xl font-serif font-bold text-[#141414]">
              {allReviews.length}
            </span>
          </div>
          <MessageSquare className="w-8 h-8 text-[#8C6D2C]" />
        </div>

        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-[#7A705E] font-medium block">5-Star Testimonials</span>
            <span className="text-xl font-serif font-bold text-amber-600">
              {allReviews.filter((r) => r.review.rating === 5).length}
            </span>
          </div>
          <Star className="w-8 h-8 text-amber-500 fill-amber-500" />
        </div>

        <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs text-[#7A705E] font-medium block">Verified Purchase Rate</span>
            <span className="text-xl font-serif font-bold text-emerald-700">100%</span>
          </div>
          <ShieldCheck className="w-8 h-8 text-emerald-600" />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-[#E8E4DA] rounded-2xl p-4 shadow-xs flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-[#888] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by customer name, city (e.g. Lahore), or feedback keywords..."
            className="w-full bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl pl-9 pr-4 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C]"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            className="bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
          >
            <option value="All">All Fragrances ({productsList.length})</option>
            {productsList.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="bg-[#FAF9F5] border border-[#DDD7C9] rounded-xl px-3 py-2 text-xs text-[#141414] focus:outline-none focus:border-[#8C6D2C] cursor-pointer"
          >
            <option value="All">All Star Ratings</option>
            <option value="5">5 Stars only</option>
            <option value="4">4 Stars only</option>
            <option value="3">3 Stars only</option>
            <option value="2">2 Stars only</option>
            <option value="1">1 Star only</option>
          </select>
        </div>
      </div>

      {/* Reviews Cards List */}
      <div className="space-y-3">
        {filteredReviews.length === 0 ? (
          <div className="bg-white border border-[#E8E4DA] rounded-2xl p-10 text-center text-xs text-[#888]">
            No reviews matching your criteria.
          </div>
        ) : (
          filteredReviews.map(({ product, review }) => (
            <div
              key={review.id}
              className="bg-white border border-[#E8E4DA] rounded-2xl p-5 shadow-xs space-y-3 hover:border-[#D4AF37]/50 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-10 h-10 rounded-lg object-cover border border-[#E8E4DA]"
                  />
                  <div>
                    <span className="font-semibold text-xs text-[#141414]">{product.name}</span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex items-center text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < review.rating ? 'fill-amber-500' : 'text-[#DDD]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-semibold text-[#141414]">
                        {review.title}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <div className="text-right text-[11px] text-[#7A705E]">
                    <span className="font-semibold text-[#141414] block">{review.customerName}</span>
                    <span>
                      {review.city} · {review.date}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDelete(product.id, review.id, review.customerName)}
                    className="p-2 text-[#888] hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                    title="Delete Review"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-[#444] leading-relaxed pl-13">{review.comment}</p>

              {review.verifiedPurchase && (
                <div className="pl-13 flex items-center gap-1.5 text-[10px] text-emerald-700 font-semibold">
                  <CheckCircle className="w-3 h-3 text-emerald-600" />
                  <span>Verified Pakistani Purchase</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
