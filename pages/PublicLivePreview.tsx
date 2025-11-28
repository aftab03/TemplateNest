
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { WebTemplate } from '../types';
import { 
  Monitor, Tablet, Smartphone, X, ShoppingCart, 
  Download, ExternalLink, RotateCcw 
} from 'lucide-react';

interface PublicLivePreviewProps {
  templates: WebTemplate[];
  addToCart: (template: WebTemplate, plan: any) => void; // Using any for simplified plan here
}

const PublicLivePreview: React.FC<PublicLivePreviewProps> = ({ templates, addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [loading, setLoading] = useState(true);
  
  const template = templates.find(t => t.id === id);

  useEffect(() => {
    // Simulate iframe loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [id]);

  if (!template) return <div className="p-10 text-center">Template not found</div>;

  // Mock function to "Buy Now" - redirects to details to pick a plan
  const handleBuyNow = () => {
    navigate(`/template/${template.id}`);
  };

  const getWidth = () => {
    switch(device) {
      case 'mobile': return '375px';
      case 'tablet': return '768px';
      default: return '100%';
    }
  };

  const getHeight = () => {
    switch(device) {
      case 'mobile': return '80%';
      case 'tablet': return '90%';
      default: return '100%';
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-900 overflow-hidden">
      {/* Top Bar */}
      <div className="bg-slate-900 text-white h-16 flex items-center justify-between px-6 border-b border-slate-700 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(`/template/${template.id}`)}
            className="p-2 hover:bg-slate-800 rounded-full transition-colors"
          >
            <X size={20} className="text-slate-400" />
          </button>
          <div>
            <h1 className="font-bold text-sm md:text-base">{template.title}</h1>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded">{template.technologies.framework}</span>
              <span>v{template.technologies.version}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg">
          <button 
            onClick={() => setDevice('desktop')}
            className={`p-2 rounded ${device === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
            title="Desktop View"
          >
            <Monitor size={18} />
          </button>
          <button 
            onClick={() => setDevice('tablet')}
            className={`p-2 rounded ${device === 'tablet' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
            title="Tablet View"
          >
            <Tablet size={18} />
          </button>
          <button 
            onClick={() => setDevice('mobile')}
            className={`p-2 rounded ${device === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
            title="Mobile View"
          >
            <Smartphone size={18} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setLoading(true)}
            className="p-2 text-slate-400 hover:text-white hidden md:block"
            title="Refresh Preview"
          >
            <RotateCcw size={18} />
          </button>
          <button 
            onClick={handleBuyNow}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-all hover:scale-105"
          >
            <ShoppingCart size={16} /> <span className="hidden md:inline">Buy Now</span> ${template.pricing.basePrice}
          </button>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 bg-slate-800 flex items-center justify-center relative p-4 md:p-8">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center z-10 bg-slate-800/50 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              <span className="text-white font-medium">Loading Preview...</span>
            </div>
          </div>
        )}
        
        <div 
          className={`bg-white transition-all duration-500 shadow-2xl overflow-hidden relative ${
            device !== 'desktop' ? 'rounded-[2rem] border-[12px] border-slate-700' : 'rounded-b-lg'
          }`}
          style={{ width: getWidth(), height: getHeight() }}
        >
          {/* Iframe Simulation - In a real app, this would point to the deployed template URL */}
          <iframe
            src={template.media.liveDemoUrl && template.media.liveDemoUrl !== '#' ? template.media.liveDemoUrl : 'about:blank'}
            title="Live Preview"
            className="w-full h-full bg-white"
            onLoad={() => setLoading(false)}
          />
          
          {(template.media.liveDemoUrl === '#' || !template.media.liveDemoUrl) && (
             <div className="absolute inset-0 flex items-center justify-center bg-slate-50 flex-col text-slate-400">
                <ExternalLink size={48} className="mb-4 opacity-20" />
                <p>Preview not available for this template ID.</p>
                <p className="text-xs mt-2">Mock Demo URL is empty.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PublicLivePreview;