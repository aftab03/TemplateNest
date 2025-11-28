
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { WebTemplate, PricingPlan, Package, Review } from '../types';
import { Check, ShieldCheck, ArrowLeft, Heart, Wand2, Monitor, Star, Plus } from 'lucide-react';
import TemplateCard from '../components/TemplateCard';
import LazyImage from '../components/LazyImage';
import ReviewSection from '../components/ReviewSection';

interface TemplateDetailsProps {
  templates: WebTemplate[];
  packages: Package[];
  addToCart: (template: WebTemplate, plan: PricingPlan) => void;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  reviews: Record<string, Review[]>;
  onAddReview: (templateId: string, review: Omit<Review, 'id' | 'date' | 'verifiedPurchase'>) => void;
}

const TemplateDetails: React.FC<TemplateDetailsProps> = ({ 
  templates, 
  packages, 
  addToCart, 
  wishlist, 
  onToggleWishlist,
  reviews,
  onAddReview
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const template = templates.find(t => t.id === id);
  const [selectedPackageId, setSelectedPackageId] = useState<string>('');

  useEffect(() => {
    if (packages.length > 0 && !selectedPackageId) {
      const recommended = packages.find(p => p.isRecommended);
      setSelectedPackageId(recommended ? recommended.id : packages[0].id);
    }
  }, [packages, selectedPackageId]);

  if (!template) {
    return <div className="p-10 text-center">Template not found.</div>;
  }

  const isWishlisted = wishlist.includes(template.id);
  const templateReviews = reviews[template.id] || [];

  // Calculate dynamic rating
  const avgRating = templateReviews.length > 0 
    ? (templateReviews.reduce((a, b) => a + b.rating, 0) / templateReviews.length).toFixed(1)
    : template.rating.toString();

  // Related & Featured Logic
  const relatedTemplates = templates
    .filter(t => t.category === template.category && t.id !== template.id)
    .slice(0, 3);
  
  const featuredSidebarTemplates = templates
    .filter(t => t.featured && t.id !== template.id)
    .slice(0, 4);

  // Cross-sell Logic (Simplistic: Just pick another highly rated template)
  const bundleTemplate = templates.find(t => t.id !== template.id && t.rating >= 4.8);

  const getPrice = (pkg: Package) => {
    if (pkg.templatePriceKey && template.pricing[pkg.templatePriceKey]) {
      return template.pricing[pkg.templatePriceKey];
    }
    return pkg.basePrice;
  };

  const handleBuy = () => {
    const pkg = packages.find(p => p.id === selectedPackageId);
    if (pkg) {
      const plan: PricingPlan = {
        id: pkg.id,
        name: pkg.name,
        price: getPrice(pkg),
        period: pkg.billingPeriod === 'one-time' ? '' : `/${pkg.billingPeriod}`,
        features: pkg.features.filter(f => f.included).map(f => f.name),
        isRecommended: pkg.isRecommended
      };
      addToCart(template, plan);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-10 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => navigate('/')} 
          className="flex items-center text-slate-500 hover:text-indigo-600 mb-6 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Templates
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-16">
          {/* Left Column: Visuals & Description */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 relative group h-[400px] bg-slate-200">
                <LazyImage src={template.media.mainPreviewUrl} alt={template.title} className="w-full h-full" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 z-20">
                   <button 
                     onClick={() => navigate(`/live-preview/${template.id}`)}
                     className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
                   >
                     <Monitor size={20} /> Live Preview
                   </button>
                   <button 
                     onClick={() => navigate(`/customize/${template.id}`)}
                     className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
                   >
                     <Wand2 size={20} /> Customize
                   </button>
                </div>
              </div>
              
              {/* Screenshots Gallery */}
              {template.media.screenshots.length > 0 && (
                <div className="grid grid-cols-4 gap-2">
                  {template.media.screenshots.map((shot, idx) => (
                    <div key={idx} className="h-24 rounded-lg overflow-hidden border border-slate-200 cursor-pointer hover:opacity-80">
                      <LazyImage src={shot} alt="Screenshot" className="w-full h-full" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-2xl font-bold mb-4">About this Template</h2>
              <div className="prose max-w-none text-slate-600">
                {template.fullDescription}
              </div>
            </div>

            {/* Bundle / Cross Sell */}
            {bundleTemplate && (
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100">
                <h3 className="font-bold text-lg text-slate-900 mb-4">Frequently Bought Together</h3>
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="flex items-center gap-4">
                    <img src={template.media.mainPreviewUrl} className="w-20 h-16 object-cover rounded-lg shadow-sm bg-white" alt="This Item" />
                    <Plus className="text-slate-400" />
                    <img src={bundleTemplate.media.mainPreviewUrl} className="w-20 h-16 object-cover rounded-lg shadow-sm bg-white" alt="Bundle Item" />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <p className="font-bold text-slate-800">Complete Suite Bundle</p>
                    <p className="text-sm text-slate-500">Get {template.title} + {bundleTemplate.title}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-indigo-600">
                      ${(template.pricing.basePrice + bundleTemplate.pricing.basePrice) * 0.9} 
                      <span className="text-xs text-slate-400 font-normal line-through ml-2">
                        ${template.pricing.basePrice + bundleTemplate.pricing.basePrice}
                      </span>
                    </div>
                    <button 
                      onClick={() => {
                        addToCart(template, { id: 'plan-basic', name: 'Basic', price: template.pricing.basePrice, features: [] });
                        addToCart(bundleTemplate, { id: 'plan-basic', name: 'Basic', price: bundleTemplate.pricing.basePrice, features: [] });
                      }}
                      className="text-xs bg-slate-900 text-white px-3 py-1.5 rounded hover:bg-slate-700 mt-1"
                    >
                      Add Both to Cart
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Reviews Section */}
            <ReviewSection 
              reviews={templateReviews} 
              onAddReview={(review) => onAddReview(template.id, review)} 
            />
          </div>

          {/* Right Column: Sticky Sidebar */}
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-24">
              <div className="flex justify-between items-start mb-4">
                 <div>
                   <div className="mb-2 text-indigo-600 font-bold uppercase tracking-wide text-sm">{template.category}</div>
                   <h1 className="text-3xl font-bold text-slate-900 mb-1">{template.title}</h1>
                   <div className="flex items-center text-amber-500 text-sm font-medium">
                      <Star size={16} className="fill-current mr-1" />
                      {avgRating} <span className="text-slate-400 ml-2 font-normal">({template.sales} Sales)</span>
                   </div>
                 </div>
                 <button 
                   onClick={() => onToggleWishlist(template.id)}
                   className={`p-3 rounded-full border ${isWishlisted ? 'bg-red-50 border-red-200 text-red-500' : 'bg-white border-slate-200 text-slate-400 hover:text-red-500'} transition-all`}
                 >
                   <Heart size={20} className={isWishlisted ? 'fill-current' : ''} />
                 </button>
              </div>
              
              <div className="mb-6 space-y-4">
                 <div>
                    <h3 className="font-semibold text-slate-900 mb-2 text-sm">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-medium border border-slate-200">
                          {template.technologies.framework}
                      </span>
                      {template.technologies.dependencies.slice(0, 3).map(tech => (
                        <span key={tech} className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-medium border border-slate-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                 </div>
              </div>

              <h3 className="font-bold text-lg text-slate-900 mb-3">Select Package</h3>
              <div className="space-y-3 mb-6">
                {packages.map((pkg) => (
                  <div 
                    key={pkg.id}
                    onClick={() => setSelectedPackageId(pkg.id)}
                    className={`cursor-pointer rounded-xl p-4 border-2 transition-all duration-200 relative ${
                      selectedPackageId === pkg.id 
                        ? 'border-indigo-600 bg-indigo-50/50 shadow-sm' 
                        : 'border-slate-200 bg-white hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-800 text-sm">{pkg.name}</span>
                      <div className="text-right">
                        <span className="text-lg font-bold text-indigo-600">${getPrice(pkg)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={handleBuy}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all transform active:scale-95"
              >
                Purchase Now
              </button>
              <p className="text-center text-slate-400 text-xs mt-3 flex items-center justify-center gap-1">
                <ShieldCheck size={14} /> Secure Payment • Instant Delivery
              </p>
            </div>

            {/* Sidebar: Editor's Picks */}
            {featuredSidebarTemplates.length > 0 && (
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Star size={18} className="text-amber-500 fill-amber-500" /> Editor's Picks
                </h3>
                <div className="space-y-4">
                  {featuredSidebarTemplates.map(ft => (
                    <div 
                      key={ft.id} 
                      onClick={() => navigate(`/template/${ft.id}`)}
                      className="flex gap-3 items-center group cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-colors -mx-2"
                    >
                      <div className="w-16 h-12 rounded bg-slate-100 overflow-hidden">
                        <LazyImage src={ft.media.mainPreviewUrl} alt={ft.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors line-clamp-1">{ft.title}</h4>
                        <span className="text-xs text-slate-500">${ft.pricing.basePrice}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Section */}
        {relatedTemplates.length > 0 && (
          <div className="border-t border-slate-200 pt-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedTemplates.map(template => (
                <TemplateCard 
                  key={template.id} 
                  template={template} 
                  isWishlisted={wishlist.includes(template.id)}
                  onToggleWishlist={onToggleWishlist}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplateDetails;
