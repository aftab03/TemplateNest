
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { WebTemplate, Package, PricingPlan, CustomizationOptions } from '../types';
import { Palette, Type, Image as ImageIcon, CheckCircle, ArrowRight, ArrowLeft, RotateCcw, Monitor, Smartphone, Tablet, ShoppingCart } from 'lucide-react';

interface CustomizationWizardProps {
  templates: WebTemplate[];
  packages: Package[];
  addToCart: (template: WebTemplate, plan: PricingPlan, customization: CustomizationOptions) => void;
}

const FONTS = [
  { name: 'Inter', value: 'font-sans' },
  { name: 'Playfair Display', value: 'font-serif' },
  { name: 'Roboto Mono', value: 'font-mono' },
];

const COLORS = [
  { name: 'Indigo', primary: '#4f46e5', secondary: '#e0e7ff' },
  { name: 'Emerald', primary: '#10b981', secondary: '#d1fae5' },
  { name: 'Rose', primary: '#e11d48', secondary: '#ffe4e6' },
  { name: 'Amber', primary: '#d97706', secondary: '#fef3c7' },
  { name: 'Slate', primary: '#475569', secondary: '#f1f5f9' },
];

const CustomizationWizard: React.FC<CustomizationWizardProps> = ({ templates, packages, addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const template = templates.find(t => t.id === id);

  const [step, setStep] = useState(1);
  const [logo, setLogo] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [selectedFont, setSelectedFont] = useState(FONTS[0]);
  const [deviceView, setDeviceView] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  if (!template) return <div className="p-10">Template not found</div>;

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          const MAX_WIDTH = 400; // Logos can be smaller
          const MAX_HEIGHT = 400;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          ctx?.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/png', 0.8)); // Logos usually need transparency, so PNG
        };
        img.onerror = (error) => reject(error);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const compressed = await compressImage(e.target.files[0]);
        setLogo(compressed);
      } catch (err) {
        console.error("Failed to process logo", err);
        alert("Could not process logo image. Try a smaller file.");
      }
    }
  };

  const handlePurchase = () => {
    // Default to the most comprehensive recommended plan for customization
    const recommendedPkg = packages.find(p => p.isRecommended) || packages[0];
    
    // Construct PricingPlan object expected by addToCart
    const plan: PricingPlan = {
      id: recommendedPkg.id,
      name: recommendedPkg.name,
      price: template.pricing[recommendedPkg.templatePriceKey || 'basePrice'] || recommendedPkg.basePrice,
      period: recommendedPkg.billingPeriod === 'one-time' ? '' : `/${recommendedPkg.billingPeriod}`,
      features: recommendedPkg.features.filter(f => f.included).map(f => f.name),
      isRecommended: recommendedPkg.isRecommended
    };

    const customization: CustomizationOptions = {
      logo,
      colors: selectedColor,
      font: selectedFont
    };

    addToCart(template, plan, customization);
    navigate('/cart');
  };

  const steps = [
    { id: 1, title: 'Branding', icon: ImageIcon },
    { id: 2, title: 'Colors', icon: Palette },
    { id: 3, title: 'Typography', icon: Type },
    { id: 4, title: 'Review', icon: CheckCircle },
  ];

  // Dummy Preview Content
  const PreviewContent = () => (
    <div className={`bg-white h-full w-full overflow-y-auto transition-all ${selectedFont.value}`}>
      <div className="border-b" style={{ borderColor: selectedColor.secondary }}>
        <div className="px-6 py-4 flex justify-between items-center">
          {logo ? (
            <img src={logo} alt="Logo" className="h-8 object-contain" />
          ) : (
            <span className="font-bold text-xl" style={{ color: selectedColor.primary }}>BrandLogo</span>
          )}
          <nav className="hidden md:flex gap-4 text-sm font-medium text-slate-600">
            <span className="hover:text-black cursor-pointer">Home</span>
            <span className="hover:text-black cursor-pointer">About</span>
            <span className="hover:text-black cursor-pointer">Services</span>
            <span className="hover:text-black cursor-pointer">Contact</span>
          </nav>
        </div>
      </div>

      <div className="px-6 py-16 text-center" style={{ backgroundColor: selectedColor.secondary }}>
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4 bg-white" style={{ color: selectedColor.primary }}>
          NEW LAUNCH
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 mb-6">
          Build Your Future With <span style={{ color: selectedColor.primary }}>Confidence</span>
        </h1>
        <p className="text-slate-600 max-w-xl mx-auto mb-8 text-lg">
          This is a live preview of how your content will look with the selected styles. 
          {template.title} is fully customizable to match your brand identity.
        </p>
        <div className="flex gap-4 justify-center">
          <button className="px-6 py-3 rounded-lg font-bold text-white shadow-lg" style={{ backgroundColor: selectedColor.primary }}>
            Get Started
          </button>
          <button className="px-6 py-3 rounded-lg font-bold bg-white text-slate-900 shadow-sm border border-slate-200">
            Learn More
          </button>
        </div>
      </div>

      <div className="px-6 py-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-slate-50 p-6 rounded-xl border border-slate-100">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-white" style={{ backgroundColor: selectedColor.primary }}>
              {i}
            </div>
            <h3 className="font-bold text-lg mb-2">Feature {i}</h3>
            <p className="text-sm text-slate-500">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col h-screen overflow-hidden">
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 flex justify-between items-center z-20">
        <div className="flex items-center gap-4">
           <button onClick={() => navigate(`/template/${template.id}`)} className="p-2 hover:bg-slate-100 rounded-full">
             <ArrowLeft size={20} className="text-slate-500" />
           </button>
           <div>
             <h1 className="font-bold text-slate-800">Customization Wizard</h1>
             <p className="text-xs text-slate-500">Editing: {template.title}</p>
           </div>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => { setLogo(null); setSelectedColor(COLORS[0]); setSelectedFont(FONTS[0]); }}
             className="text-slate-500 text-sm hover:text-red-500 flex items-center gap-1 px-3 py-1"
           >
             <RotateCcw size={14} /> Reset
           </button>
           <button 
             onClick={handlePurchase}
             className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-indigo-700 shadow-lg shadow-indigo-200 flex items-center gap-2"
           >
             <ShoppingCart size={16} /> Save & Purchase
           </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Controls */}
        <div className="w-80 bg-white border-r border-slate-200 flex flex-col z-10 overflow-y-auto">
          {/* Progress Steps */}
          <div className="p-6 border-b border-slate-100">
            <div className="flex justify-between mb-2">
              {steps.map((s) => (
                <div key={s.id} className={`flex flex-col items-center gap-1 ${step >= s.id ? 'text-indigo-600' : 'text-slate-300'}`}>
                  <s.icon size={20} />
                </div>
              ))}
            </div>
            <div className="h-1 bg-slate-100 rounded-full mt-2">
              <div 
                className="h-full bg-indigo-600 rounded-full transition-all duration-300" 
                style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="flex-1 p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              {React.createElement(steps[step - 1].icon, { className: 'text-indigo-600' })}
              {steps[step - 1].title}
            </h2>

            {step === 1 && (
              <div className="space-y-6">
                <p className="text-sm text-slate-500">Upload your brand logo to instantly see it on the template header.</p>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-indigo-500 transition-colors cursor-pointer bg-slate-50 relative">
                  <input type="file" onChange={handleLogoUpload} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                  <div className="pointer-events-none">
                     {logo ? (
                       <img src={logo} alt="Uploaded" className="h-16 mx-auto object-contain mb-2" />
                     ) : (
                       <ImageIcon className="mx-auto text-slate-400 mb-2" size={32} />
                     )}
                     <span className="text-sm font-medium text-slate-600">
                       {logo ? 'Click to change' : 'Drop logo here or click to upload'}
                     </span>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <p className="text-sm text-slate-500">Select a primary color palette for your brand.</p>
                <div className="grid grid-cols-1 gap-3">
                  {COLORS.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c)}
                      className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${
                        selectedColor.name === c.name 
                          ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-500' 
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex gap-1">
                        <div className="w-6 h-6 rounded-full" style={{ background: c.primary }}></div>
                        <div className="w-6 h-6 rounded-full" style={{ background: c.secondary }}></div>
                      </div>
                      <span className="font-medium text-slate-700">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <p className="text-sm text-slate-500">Choose a font family that matches your tone.</p>
                <div className="space-y-3">
                  {FONTS.map((font) => (
                    <button
                      key={font.name}
                      onClick={() => setSelectedFont(font)}
                      className={`w-full text-left p-4 rounded-lg border transition-all ${font.value} ${
                        selectedFont.name === font.name
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                          : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-lg">The quick brown fox</span>
                      <div className="text-xs opacity-60 mt-1">{font.name}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex items-start gap-3">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                  <div>
                    <h3 className="font-bold text-green-800">Ready to Launch!</h3>
                    <p className="text-sm text-green-700 mt-1">Your customization looks great. Proceed to checkout to download the source code with these settings applied.</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-slate-600 border-t border-slate-100 pt-4">
                  <div className="flex justify-between">
                    <span>Font:</span> <span className="font-medium">{selectedFont.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Palette:</span> <span className="font-medium">{selectedColor.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Logo:</span> <span className="font-medium">{logo ? 'Uploaded' : 'Default'}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-slate-200 flex justify-between">
             <button 
               onClick={() => setStep(Math.max(1, step - 1))}
               disabled={step === 1}
               className="px-4 py-2 text-slate-600 font-medium disabled:opacity-50"
             >
               Back
             </button>
             <button 
               onClick={() => setStep(Math.min(4, step + 1))}
               disabled={step === 4}
               className="bg-slate-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-800 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
             >
               {step === 3 ? 'Finish' : 'Next'} <ArrowRight size={16} />
             </button>
          </div>
        </div>

        {/* Right - Preview Area */}
        <div className="flex-1 bg-slate-200 flex flex-col p-8 items-center justify-center relative">
          
          {/* Device Toggles */}
          <div className="bg-white/90 backdrop-blur rounded-full shadow-sm p-1 flex gap-1 absolute top-6 mb-4 z-20">
             <button 
               onClick={() => setDeviceView('desktop')}
               className={`p-2 rounded-full transition ${deviceView === 'desktop' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}
             >
               <Monitor size={18} />
             </button>
             <button 
               onClick={() => setDeviceView('tablet')}
               className={`p-2 rounded-full transition ${deviceView === 'tablet' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}
             >
               <Tablet size={18} />
             </button>
             <button 
               onClick={() => setDeviceView('mobile')}
               className={`p-2 rounded-full transition ${deviceView === 'mobile' ? 'bg-indigo-100 text-indigo-600' : 'text-slate-500 hover:bg-slate-100'}`}
             >
               <Smartphone size={18} />
             </button>
          </div>

          {/* Preview Frame */}
          <div 
            className={`bg-white shadow-2xl transition-all duration-500 overflow-hidden relative ${
              deviceView === 'desktop' ? 'w-full h-full rounded-xl' : 
              deviceView === 'tablet' ? 'w-[768px] h-[90%] rounded-[2rem] border-8 border-slate-800' : 
              'w-[375px] h-[80%] rounded-[2.5rem] border-8 border-slate-800'
            }`}
          >
            <PreviewContent />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizationWizard;