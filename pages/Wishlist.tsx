
import React from 'react';
import { WebTemplate } from '../types';
import TemplateCard from '../components/TemplateCard';
import { Heart, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface WishlistProps {
  templates: WebTemplate[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
}

const Wishlist: React.FC<WishlistProps> = ({ templates, wishlist, onToggleWishlist }) => {
  const navigate = useNavigate();
  const wishlistedTemplates = templates.filter(t => wishlist.includes(t.id));

  return (
    <div className="min-h-screen bg-slate-50 pt-12 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => navigate('/')} 
          className="flex items-center text-slate-500 hover:text-indigo-600 mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Continue Shopping
        </button>

        <header className="mb-10 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="text-red-500 fill-red-500" size={32} />
            <h1 className="text-3xl font-bold text-slate-900">My Wishlist</h1>
          </div>
          <p className="text-slate-500">
            {wishlistedTemplates.length} {wishlistedTemplates.length === 1 ? 'item' : 'items'} saved for later
          </p>
        </header>

        {wishlistedTemplates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {wishlistedTemplates.map(template => (
              <TemplateCard 
                key={template.id} 
                template={template} 
                isWishlisted={true} 
                onToggleWishlist={onToggleWishlist} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="text-slate-300" size={32} />
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Your wishlist is empty</h2>
            <p className="text-slate-500 mb-6">Start exploring our templates and save your favorites here.</p>
            <button 
              onClick={() => navigate('/')}
              className="bg-indigo-600 text-white px-6 py-3 rounded-full font-medium hover:bg-indigo-700 transition"
            >
              Browse Templates
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;