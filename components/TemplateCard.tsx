
import React from 'react';
import { Eye, Star, Code, Heart, Wand2 } from 'lucide-react';
import { WebTemplate } from '../types';
import { useNavigate } from 'react-router-dom';
import LazyImage from './LazyImage';

interface TemplateCardProps {
  template: WebTemplate;
  isWishlisted?: boolean;
  onToggleWishlist?: (id: string) => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, isWishlisted, onToggleWishlist }) => {
  const navigate = useNavigate();

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 overflow-hidden flex flex-col h-full relative">
      {/* Wishlist Button */}
      {onToggleWishlist && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(template.id);
          }}
          className="absolute top-3 right-3 z-10 bg-white/90 p-2 rounded-full shadow-sm hover:bg-white hover:scale-110 transition-all"
        >
          <Heart 
            size={18} 
            className={`transition-colors ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-slate-400 hover:text-red-500'}`} 
          />
        </button>
      )}

      {/* Image Container with Lazy Loading */}
      <div className="relative h-48 bg-slate-200">
        <LazyImage 
          src={template.media.mainPreviewUrl} 
          alt={template.title} 
          className="w-full h-full transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 z-20">
           <button 
             onClick={(e) => { e.stopPropagation(); navigate(`/template/${template.id}`); }}
             className="bg-white text-slate-900 px-4 py-2 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-slate-100"
           >
             <Eye size={16} /> View Details
           </button>
           <button 
             onClick={(e) => { e.stopPropagation(); navigate(`/customize/${template.id}`); }}
             className="bg-indigo-600 text-white px-4 py-2 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-indigo-700"
           >
             <Wand2 size={16} /> Customize
           </button>
        </div>
        <div className="absolute top-2 left-2 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded z-20">
          {template.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-slate-800 line-clamp-1">{template.title}</h3>
          <div className="flex items-center text-amber-500 text-sm font-medium">
            <Star size={14} className="fill-current mr-1" />
            {template.rating}
          </div>
        </div>
        
        <p className="text-slate-500 text-sm mb-4 line-clamp-2 flex-1">
          {template.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {template.technologies.dependencies.slice(0, 3).map((tech) => (
            <span key={tech} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded flex items-center gap-1">
              <Code size={10} /> {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
          <div>
            <span className="text-xs text-slate-400 block">Starting at</span>
            <span className="text-lg font-bold text-slate-900">
              ${template.pricing.basePrice}
            </span>
          </div>
          <button 
            onClick={() => navigate(`/template/${template.id}`)}
            className="text-indigo-600 font-semibold text-sm hover:text-indigo-800 transition-colors"
          >
            Select Plan &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};

export default TemplateCard;
