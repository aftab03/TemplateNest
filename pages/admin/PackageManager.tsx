
import React, { useState } from 'react';
import { Package, PackageFeature } from '../../types';
import { Plus, Edit, Trash2, CheckCircle, XCircle, DollarSign, Save, X, List } from 'lucide-react';

interface PackageManagerProps {
  packages: Package[];
  onAdd: (pkg: Package) => void;
  onUpdate: (pkg: Package) => void;
  onDelete: (id: string) => void;
}

const PackageManager: React.FC<PackageManagerProps> = ({ packages, onAdd, onUpdate, onDelete }) => {
  const [view, setView] = useState<'list' | 'edit'>('list');
  const [editingPkg, setEditingPkg] = useState<Package | null>(null);

  const handleEdit = (pkg: Package) => {
    setEditingPkg({ ...pkg });
    setView('edit');
  };

  const handleCreate = () => {
    setEditingPkg({
      id: `pkg-${Date.now()}`,
      name: 'New Package',
      description: '',
      basePrice: 0,
      billingPeriod: 'one-time',
      features: [],
      isRecommended: false
    });
    setView('edit');
  };

  const handleSave = () => {
    if (editingPkg) {
      const exists = packages.find(p => p.id === editingPkg.id);
      if (exists) {
        onUpdate(editingPkg);
      } else {
        onAdd(editingPkg);
      }
      setView('list');
      setEditingPkg(null);
    }
  };

  const addFeature = () => {
    if (editingPkg) {
      setEditingPkg({
        ...editingPkg,
        features: [...editingPkg.features, { name: 'New Feature', included: true }]
      });
    }
  };

  const removeFeature = (index: number) => {
    if (editingPkg) {
      const newFeatures = [...editingPkg.features];
      newFeatures.splice(index, 1);
      setEditingPkg({ ...editingPkg, features: newFeatures });
    }
  };

  const updateFeature = (index: number, field: keyof PackageFeature, value: any) => {
    if (editingPkg) {
      const newFeatures = [...editingPkg.features];
      newFeatures[index] = { ...newFeatures[index], [field]: value };
      setEditingPkg({ ...editingPkg, features: newFeatures });
    }
  };

  return (
    <div className="space-y-6">
      {view === 'list' ? (
        <>
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800">Available Packages</h2>
            <button 
              onClick={handleCreate}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-indigo-700"
            >
               <Plus size={18} /> Add Package
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.map(pkg => (
              <div key={pkg.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-all relative">
                {pkg.isRecommended && (
                  <div className="absolute top-0 right-0 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    Recommended
                  </div>
                )}
                <div className="flex justify-between items-start mb-2">
                   <h3 className="text-xl font-bold text-slate-800">{pkg.name}</h3>
                </div>
                <div className="text-slate-500 text-sm mb-4 h-10">{pkg.description}</div>
                
                <div className="mb-4">
                  <span className="text-2xl font-bold text-slate-900">
                    {pkg.templatePriceKey ? 'Dynamic' : `$${pkg.basePrice}`}
                  </span>
                  <span className="text-xs text-slate-500 ml-1">/{pkg.billingPeriod}</span>
                </div>

                <div className="space-y-1 mb-6">
                   {pkg.features.slice(0, 3).map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                         {f.included ? <CheckCircle size={12} className="text-green-500"/> : <XCircle size={12} className="text-red-300"/>}
                         {f.name}
                      </div>
                   ))}
                   {pkg.features.length > 3 && <div className="text-xs text-slate-400 italic">+{pkg.features.length - 3} more...</div>}
                </div>

                <div className="flex gap-2 pt-4 border-t border-slate-100">
                   <button 
                     onClick={() => handleEdit(pkg)}
                     className="flex-1 bg-indigo-50 text-indigo-700 py-2 rounded-lg text-sm font-medium hover:bg-indigo-100 flex items-center justify-center gap-2"
                   >
                     <Edit size={16} /> Edit
                   </button>
                   <button 
                     onClick={() => onDelete(pkg.id)}
                     className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                   >
                     <Trash2 size={18} />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col">
           <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
             <div className="flex items-center gap-3">
                <button onClick={() => setView('list')} className="text-slate-400 hover:text-indigo-600">
                  <X size={24} />
                </button>
                <h2 className="text-xl font-bold text-slate-800">
                  {editingPkg?.id.startsWith('pkg-') ? 'New Package' : 'Edit Package'}
                </h2>
             </div>
             <button 
               onClick={handleSave}
               className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-indigo-700"
             >
               <Save size={18} /> Save Package
             </button>
           </div>
           
           <div className="p-8 max-w-4xl mx-auto w-full space-y-8">
              {editingPkg && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-2">Package Name</label>
                       <input 
                         type="text" 
                         value={editingPkg.name}
                         onChange={(e) => setEditingPkg({...editingPkg, name: e.target.value})}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-2">Billing Period</label>
                       <select 
                         value={editingPkg.billingPeriod}
                         onChange={(e) => setEditingPkg({...editingPkg, billingPeriod: e.target.value as any})}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
                       >
                         <option value="one-time">One-time</option>
                         <option value="monthly">Monthly</option>
                         <option value="yearly">Yearly</option>
                       </select>
                     </div>
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                     <textarea 
                       value={editingPkg.description}
                       onChange={(e) => setEditingPkg({...editingPkg, description: e.target.value})}
                       className="w-full border border-slate-300 rounded-lg px-4 py-2 h-24 bg-white text-black"
                     />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-2">Template Price Key</label>
                       <select 
                         value={editingPkg.templatePriceKey || ''}
                         onChange={(e) => setEditingPkg({...editingPkg, templatePriceKey: e.target.value ? e.target.value as any : undefined})}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
                       >
                         <option value="">None (Use Base Price)</option>
                         <option value="basePrice">Base Price</option>
                         <option value="devPrice">Dev Price</option>
                         <option value="fullServicePrice">Full Service Price</option>
                       </select>
                       <p className="text-xs text-slate-500 mt-1">If selected, price comes from the template's pricing fields.</p>
                     </div>
                     <div>
                       <label className="block text-sm font-medium text-slate-700 mb-2">Base Price (Fallback)</label>
                       <input 
                         type="number" 
                         value={editingPkg.basePrice}
                         onChange={(e) => setEditingPkg({...editingPkg, basePrice: parseFloat(e.target.value)})}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
                         disabled={!!editingPkg.templatePriceKey}
                       />
                     </div>
                  </div>

                  <div className="flex items-center gap-2">
                     <input 
                       type="checkbox"
                       id="recommended"
                       checked={editingPkg.isRecommended}
                       onChange={(e) => setEditingPkg({...editingPkg, isRecommended: e.target.checked})}
                       className="w-5 h-5 text-indigo-600 rounded bg-white"
                     />
                     <label htmlFor="recommended" className="text-sm font-medium text-slate-700">Mark as Recommended</label>
                  </div>

                  <div>
                     <div className="flex justify-between items-center mb-4">
                        <label className="block text-sm font-medium text-slate-700">Features</label>
                        <button onClick={addFeature} className="text-indigo-600 text-sm font-bold hover:underline">+ Add Feature</button>
                     </div>
                     <div className="space-y-2">
                        {editingPkg.features.map((feature, idx) => (
                           <div key={idx} className="flex items-center gap-2">
                              <input 
                                type="checkbox"
                                checked={feature.included}
                                onChange={(e) => updateFeature(idx, 'included', e.target.checked)}
                                className="w-5 h-5 text-indigo-600 rounded bg-white"
                              />
                              <input 
                                type="text"
                                value={feature.name}
                                onChange={(e) => updateFeature(idx, 'name', e.target.value)}
                                className="flex-1 border border-slate-300 rounded-lg px-3 py-1.5 text-sm bg-white text-black"
                              />
                              <button onClick={() => removeFeature(idx)} className="text-slate-400 hover:text-red-500">
                                <Trash2 size={16} />
                              </button>
                           </div>
                        ))}
                     </div>
                  </div>
                </>
              )}
           </div>
        </div>
      )}
    </div>
  );
};

export default PackageManager;