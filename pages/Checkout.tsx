
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem, Package, WebTemplate, CheckoutDetails } from '../types';
import { ShieldCheck, CreditCard, ArrowRight, ArrowLeft, CheckCircle, User, FileText } from 'lucide-react';

interface CheckoutProps {
  cart: CartItem[];
  packages: Package[];
  templates: WebTemplate[];
  onPlaceOrder: (details: CheckoutDetails) => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, packages, templates, onPlaceOrder }) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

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

  const total = cart.reduce((acc, item) => acc + getPrice(item), 0);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPlaceOrder({
       customerName: formData.name,
       email: formData.email,
       amount: total,
       items: cart
    });
    navigate('/dashboard');
  };

  if (cart.length === 0) {
    return <div className="p-10 text-center">Your cart is empty. <button onClick={() => navigate('/')} className="text-indigo-600 underline">Go back</button></div>;
  }

  const steps = [
    { id: 1, name: 'Information', icon: User },
    { id: 2, name: 'Payment', icon: CreditCard },
    { id: 3, name: 'Review', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-10 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Progress Indicator */}
        <div className="mb-10">
          <div className="flex justify-between items-center relative">
             <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -z-10"></div>
             <div 
               className="absolute top-1/2 left-0 h-1 bg-indigo-600 -z-10 transition-all duration-300" 
               style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
             ></div>
             
             {steps.map((step) => (
                <div key={step.id} className="flex flex-col items-center gap-2 bg-slate-50 px-2">
                   <div 
                     className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                       currentStep >= step.id 
                         ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200' 
                         : 'bg-white border-slate-300 text-slate-400'
                     }`}
                   >
                      {currentStep > step.id ? <CheckCircle size={20} /> : <step.icon size={18} />}
                   </div>
                   <span className={`text-sm font-bold ${currentStep >= step.id ? 'text-indigo-700' : 'text-slate-400'}`}>
                      {step.name}
                   </span>
                </div>
             ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="md:col-span-2">
             <form onSubmit={currentStep === 3 ? handleSubmit : handleNext}>
                
                {/* STEP 1: INFORMATION */}
                {currentStep === 1 && (
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-right-4 duration-300">
                     <h2 className="font-bold text-xl mb-6 flex items-center gap-2">
                        <User className="text-indigo-600" /> Contact Information
                     </h2>
                     <div className="space-y-6">
                        <div>
                           <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                           <input 
                             required
                             type="text" 
                             value={formData.name}
                             onChange={e => setFormData({...formData, name: e.target.value})}
                             className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                             placeholder="John Doe"
                           />
                        </div>
                        <div>
                           <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                           <input 
                             required
                             type="email" 
                             value={formData.email}
                             onChange={e => setFormData({...formData, email: e.target.value})}
                             className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                             placeholder="you@example.com"
                           />
                        </div>
                     </div>
                  </div>
                )}

                {/* STEP 2: PAYMENT */}
                {currentStep === 2 && (
                  <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-right-4 duration-300">
                     <h2 className="font-bold text-xl mb-6 flex items-center gap-2">
                        <CreditCard className="text-indigo-600" /> Payment Details
                     </h2>
                     <div className="space-y-6">
                        <div>
                           <label className="block text-sm font-medium text-slate-700 mb-2">Card Number</label>
                           <input 
                             required
                             type="text" 
                             placeholder="0000 0000 0000 0000"
                             value={formData.cardNumber}
                             onChange={e => setFormData({...formData, cardNumber: e.target.value})}
                             className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                           />
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                           <div>
                              <label className="block text-sm font-medium text-slate-700 mb-2">Expiry</label>
                              <input 
                                required
                                type="text" 
                                placeholder="MM/YY"
                                value={formData.expiry}
                                onChange={e => setFormData({...formData, expiry: e.target.value})}
                                className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                              />
                           </div>
                           <div>
                              <label className="block text-sm font-medium text-slate-700 mb-2">CVC</label>
                              <input 
                                required
                                type="text" 
                                placeholder="123"
                                value={formData.cvc}
                                onChange={e => setFormData({...formData, cvc: e.target.value})}
                                className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none transition-all" 
                              />
                           </div>
                        </div>
                     </div>
                  </div>
                )}

                {/* STEP 3: REVIEW */}
                {currentStep === 3 && (
                   <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-right-4 duration-300">
                      <h2 className="font-bold text-xl mb-6 flex items-center gap-2">
                         <FileText className="text-indigo-600" /> Review Order
                      </h2>
                      
                      <div className="space-y-6">
                         <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <h3 className="font-bold text-sm text-slate-500 uppercase mb-3">Contact Info</h3>
                            <div className="flex justify-between text-sm">
                               <span className="text-slate-600">Name:</span>
                               <span className="font-medium text-slate-900">{formData.name}</span>
                            </div>
                            <div className="flex justify-between text-sm mt-1">
                               <span className="text-slate-600">Email:</span>
                               <span className="font-medium text-slate-900">{formData.email}</span>
                            </div>
                         </div>

                         <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                            <h3 className="font-bold text-sm text-slate-500 uppercase mb-3">Payment Method</h3>
                            <div className="flex items-center gap-2 text-sm text-slate-900">
                               <CreditCard size={16} className="text-slate-500" />
                               Ending in <span className="font-mono font-medium">•••• {formData.cardNumber.slice(-4) || '0000'}</span>
                            </div>
                         </div>
                      </div>
                   </div>
                )}

                {/* Navigation Buttons */}
                <div className="mt-8 flex justify-between">
                   {currentStep > 1 ? (
                      <button 
                        type="button" 
                        onClick={handleBack}
                        className="flex items-center gap-2 text-slate-500 font-medium hover:text-slate-800 px-4 py-2"
                      >
                         <ArrowLeft size={18} /> Back
                      </button>
                   ) : <div></div>}
                   
                   <button 
                     type="submit" 
                     className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 flex items-center gap-2 shadow-lg shadow-indigo-200 transition-transform active:scale-95"
                   >
                      {currentStep === 3 ? (
                        <>Complete Order <ShieldCheck size={20} /></>
                      ) : (
                        <>Next Step <ArrowRight size={20} /></>
                      )}
                   </button>
                </div>
             </form>
           </div>

           {/* Sidebar Summary */}
           <div>
              <div className="bg-slate-100 p-6 rounded-2xl border border-slate-200 sticky top-6">
                 <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                 <div className="space-y-4 mb-6">
                    {cart.map((item, idx) => {
                       const template = getTemplate(item.templateId);
                       return (
                         <div key={idx} className="flex justify-between text-sm items-start gap-4">
                            <span className="text-slate-600 flex-1">{template ? template.title : 'Unknown Item'}</span>
                            <span className="font-medium">
                              ${getPrice(item)}
                            </span>
                         </div>
                       );
                    })}
                 </div>
                 <div className="border-t border-slate-200 pt-4 flex justify-between font-bold text-xl text-slate-900">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                 </div>
                 <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-500">
                    <ShieldCheck size={14} /> Secure SSL Encrypted Payment
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
