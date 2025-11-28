
import React, { useState } from 'react';
import { Edit, Trash2 } from 'lucide-react';

interface CategoryManagerProps {
  categories: string[];
  updateCategory: (categories: string[]) => void;
}

const CategoryManager: React.FC<CategoryManagerProps> = ({ categories, updateCategory }) => {
  const [newCat, setNewCat] = useState('');

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold mb-4">Category Management</h2>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-6 flex gap-4">
         <input 
          type="text" 
          placeholder="New Category Name" 
          className="flex-1 border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
          value={newCat}
          onChange={(e) => setNewCat(e.target.value)}
         />
         <button 
           onClick={() => { if(newCat) { updateCategory([...categories, newCat]); setNewCat(''); }}}
           className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700"
         >
           Add Category
         </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
         {categories.map((cat, idx) => (
           <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center group">
              <span className="font-medium text-slate-800">{cat}</span>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button className="text-slate-400 hover:text-indigo-600"><Edit size={16}/></button>
                 <button 
                  onClick={() => updateCategory(categories.filter(c => c !== cat))}
                  className="text-slate-400 hover:text-red-600"
                 >
                   <Trash2 size={16}/>
                 </button>
              </div>
           </div>
         ))}
      </div>
    </div>
  );
};

export default CategoryManager;
