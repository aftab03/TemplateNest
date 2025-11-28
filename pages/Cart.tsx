
import React from 'react';
import { CartItem, Package, WebTemplate } from '../types';
import { Trash2, ArrowRight, ArrowLeft, Clock, ShoppingBag, Palette } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CartProps {
  cart: CartItem[];
  removeFromCart: (index: number) => void;
  savedItems: CartItem[];
  saveForLater: (index: number) => void;
  moveToCart: (index: number) => void;
  removeFromSaved: (index: number) => void;
  packages: Package[];
  templates: WebTemplate[];
}

const Cart: React.FC<CartProps> = ({ cart, removeFromCart, savedItems, saveForLater, moveToCart, removeFromSaved, packages, templates }) => {
  const navigate = useNavigate();
  
  const getTemplate = (id: string) => {
    return templates.find(t => t.id === id);
  };

  const getPrice = (item: CartItem) => {
    const pkg = packages.find(p => p.id === item.planId);
    const template = getTemplate(item.templateId);
    if (!pkg || !template) return 0;
    
    if (pkg.templatePriceKey && template.pricing[pkg.templatePriceKey]) {
      return template.pricing[pkg.templatePriceKey];
    }
    return pkg.basePrice;
  };

  const getPackageName = (planId: string) => {
    const pkg = packages.find(p => p.id === planId);
    return pkg ? pkg.name : 'Unknown Package';
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + getPrice(item), 0);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-10 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/')} className="flex items-center text-slate-500 mb-6 hover:text-indigo-600">
           <ArrowLeft size={18} className="mr-2" /> Continue Shopping
        </button>
        
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Active Cart Items */}
            {cart.length === 0 ? (
              <div className="bg-white p-12 text-center rounded-xl border border-slate-200">
                <p className="text-slate-500 mb-6">Your cart is empty.</p>
                <button onClick={() => navigate('/')} className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold">Browse Templates</button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item, idx) => {
                  const template = getTemplate(item.templateId);
                  if (!template) return null;
                  
                  return (
                    <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-4 items-start">
                      <img src={template.media.mainPreviewUrl} alt="" className="w-full sm:w-24 h-24 object-cover rounded-lg bg-slate-100" />
                      <div className="flex-1 text-center sm:text-left">
                         <h3 className="font-bold text-slate-800">{template.title}</h3>
                         <div className="flex flex-wrap gap-2 mt-1">
                           <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded">
                              {getPackageName(item.planId)}
                           </span>
                           {item.customization && (
                             <span className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded flex items-center gap-1">
                               <Palette size={10} /> Customized: {item.customization.colors.name} / {item.customization.font.name}
                             </span>
                           )}
                         </div>
                      </div>
                      <div className="text-center sm:text-right w-full sm:w-auto mt-4 sm:mt-0">
                         <div className="font-bold text-lg mb-2">${getPrice(item)}</div>
                         <div className="flex gap-2 justify-center sm:justify-end">
                            <button 
                              onClick={() => saveForLater(idx)} 
                              className="text-slate-400 hover:text-indigo-600 flex items-center gap-1 text-xs font-medium"
                              title="Save for Later"
                            >
                              <Clock size={16} /> Save
                            </button>
                            <button 
                              onClick={() => removeFromCart(idx)} 
                              className="text-slate-400 hover:text-red-500 flex items-center gap-1 text-xs font-medium"
                              title="Remove"
                            >
                              <Trash2 size={16} /> Remove
                            </button>
                         </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Saved for Later Section */}
            {savedItems.length > 0 && (
              <div className="pt-8 border-t border-slate-200">
                <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                   <Clock size={20} /> Saved for Later ({savedItems.length})
                </h2>
                <div className="space-y-4">
                   {savedItems.map((item, idx) => {
                      const template = getTemplate(item.templateId);
                      if (!template) return null;

                      return (
                        <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col sm:flex-row gap-4 items-center opacity-75 hover:opacity-100 transition-opacity">
                           <img src={template.media.mainPreviewUrl} alt="" className="w-full sm:w-20 h-20 object-cover rounded-lg bg-slate-200 grayscale" />
                           <div className="flex-1 text-center sm:text-left">
                              <h3 className="font-bold text-slate-700 text-sm">{template.title}</h3>
                              <span className="text-xs text-slate-500 block">
                                 {getPackageName(item.planId)}
                              </span>
                           </div>
                           <div className="flex gap-3">
                              <button 
                                onClick={() => moveToCart(idx)}
                                className="text-indigo-600 text-xs font-bold hover:underline flex items-center gap-1"
                              >
                                 <ShoppingBag size={14} /> Move to Cart
                              </button>
                              <button 
                                onClick={() => removeFromSaved(idx)}
                                className="text-red-400 text-xs hover:text-red-600"
                              >
                                 <Trash2 size={14} />
                              </button>
                           </div>
                        </div>
                      );
                   })}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 h-fit">
             <h3 className="font-bold text-lg mb-4">Order Summary</h3>
             <div className="flex justify-between mb-2 text-slate-600">
               <span>Subtotal</span>
               <span>${calculateTotal()}</span>
             </div>
             <div className="flex justify-between mb-4 text-slate-600">
               <span>Tax</span>
               <span>$0.00</span>
             </div>
             <div className="border-t border-slate-100 pt-4 flex justify-between font-bold text-xl mb-6">
               <span>Total</span>
               <span>${calculateTotal()}</span>
             </div>
             <button 
               onClick={() => navigate('/checkout')}
               disabled={cart.length === 0}
               className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
             >
               Proceed to Checkout <ArrowRight size={18} />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
