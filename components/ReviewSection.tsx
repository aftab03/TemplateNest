
import React, { useState } from 'react';
import { Review } from '../types';
import { Star, ThumbsUp, User } from 'lucide-react';

interface ReviewSectionProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date' | 'verifiedPurchase'>) => void;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ reviews, onAddReview }) => {
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [userName, setUserName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && userName.trim()) {
      onAddReview({
        user: userName,
        rating: newRating,
        comment: newComment
      });
      setNewComment('');
      setUserName('');
      setNewRating(5);
    }
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) 
    : '0.0';

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200" id="reviews">
      <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Customer Reviews</h3>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex text-amber-500">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={18} className={s <= parseFloat(averageRating) ? "fill-current" : "text-slate-300"} />
              ))}
            </div>
            <span className="font-bold text-slate-800">{averageRating}</span>
            <span className="text-slate-500 text-sm">({reviews.length} reviews)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Review List */}
        <div className="space-y-6">
          {reviews.length === 0 ? (
            <p className="text-slate-500 italic">No reviews yet. Be the first!</p>
          ) : (
            reviews.map((review) => (
              <div key={review.id} className="border-b border-slate-50 last:border-0 pb-6 last:pb-0">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-xs">
                      {review.user.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{review.user}</h4>
                      <p className="text-xs text-slate-400">{review.date}</p>
                    </div>
                  </div>
                  {review.verifiedPurchase && (
                    <span className="text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded font-medium">
                      Verified Purchase
                    </span>
                  )}
                </div>
                <div className="flex text-amber-500 mb-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={12} className={s <= review.rating ? "fill-current" : "text-slate-200"} />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{review.comment}</p>
                <button className="flex items-center gap-1 text-xs text-slate-400 mt-2 hover:text-slate-600">
                  <ThumbsUp size={12} /> Helpful
                </button>
              </div>
            ))
          )}
        </div>

        {/* Add Review Form */}
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 h-fit">
          <h4 className="font-bold text-slate-800 mb-4">Write a Review</h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
              <input 
                type="text" 
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-black"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Rating</label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewRating(star)}
                    className={`focus:outline-none transition-transform hover:scale-110 ${star <= newRating ? 'text-amber-500' : 'text-slate-300'}`}
                  >
                    <Star size={24} className={star <= newRating ? "fill-current" : ""} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Review</label>
              <textarea 
                required
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm h-24 focus:ring-2 focus:ring-indigo-500 outline-none resize-none text-black"
                placeholder="Share your experience..."
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-indigo-600 text-white py-2 rounded-lg font-bold text-sm hover:bg-indigo-700 transition"
            >
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReviewSection;
