
import React, { useState } from 'react';
import { Page } from '../../types';
import { Search, Plus, Edit, Trash2, Eye, Save, X, Globe, Calendar } from 'lucide-react';

interface CMSManagerProps {
  pages: Page[];
  onUpdate: (page: Page) => void;
  onAdd: (page: Page) => void;
  onDelete: (id: string) => void;
}

const CMSManager: React.FC<CMSManagerProps> = ({ pages, onUpdate, onAdd, onDelete }) => {
  const [view, setView] = useState<'list' | 'edit'>('list');
  const [editingPage, setEditingPage] = useState<Page | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleEdit = (page: Page) => {
    setEditingPage({ ...page });
    setView('edit');
  };

  const handleCreate = () => {
    setEditingPage({
      id: Date.now().toString(),
      title: 'New Page',
      slug: 'new-page',
      status: 'Draft',
      lastUpdated: new Date().toISOString().split('T')[0],
      content: '<h1>New Page Content</h1><p>Start writing here...</p>'
    });
    setView('edit');
  };

  const handleSave = () => {
    if (editingPage) {
      const exists = pages.find(p => p.id === editingPage.id);
      if (exists) {
        onUpdate(editingPage);
      } else {
        onAdd(editingPage);
      }
      setView('list');
      setEditingPage(null);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this page?')) {
      onDelete(id);
    }
  };

  const filteredPages = pages.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-6">
      {view === 'list' ? (
        <>
          <div className="flex justify-between items-center">
            <div className="relative w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search pages..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <button 
              onClick={handleCreate}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-indigo-700"
            >
               <Plus size={18} /> Create Page
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredPages.map(page => (
              <div key={page.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 group hover:shadow-md transition-all">
                <div className="flex justify-between items-start mb-4">
                   <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                      <Globe size={24} />
                   </div>
                   <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                     page.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                   }`}>
                     {page.status}
                   </span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-800 mb-1">{page.title}</h3>
                <div className="text-sm text-slate-500 mb-6 font-mono bg-slate-50 inline-block px-2 py-1 rounded">/{page.slug}</div>
                
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-6">
                   <Calendar size={12} /> Last updated: {page.lastUpdated}
                </div>

                <div className="flex gap-2 border-t border-slate-100 pt-4">
                   <button 
                     onClick={() => handleEdit(page)}
                     className="flex-1 bg-indigo-50 text-indigo-700 py-2 rounded-lg text-sm font-medium hover:bg-indigo-100 flex items-center justify-center gap-2"
                   >
                     <Edit size={16} /> Edit
                   </button>
                   <button 
                     onClick={() => handleDelete(page.id)}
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
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-[calc(100vh-140px)]">
           <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
             <div className="flex items-center gap-3">
                <button onClick={() => setView('list')} className="text-slate-400 hover:text-indigo-600">
                  <X size={24} />
                </button>
                <h2 className="text-xl font-bold text-slate-800">
                  {editingPage?.id ? 'Edit Page' : 'New Page'}
                </h2>
             </div>
             <div className="flex gap-2">
                <button 
                  onClick={() => alert('Previewing...')}
                  className="px-4 py-2 text-slate-600 font-medium hover:text-indigo-600 flex items-center gap-2"
                >
                   <Eye size={18} /> Preview
                </button>
                <button 
                  onClick={handleSave}
                  className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-indigo-700"
                >
                  <Save size={18} /> Save Page
                </button>
             </div>
           </div>
           
           <div className="flex-1 overflow-y-auto p-8">
              {editingPage && (
                <div className="max-w-4xl mx-auto space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Page Title</label>
                        <input 
                          type="text" 
                          value={editingPage.title}
                          onChange={(e) => setEditingPage({...editingPage, title: e.target.value})}
                          className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Slug</label>
                        <input 
                          type="text" 
                          value={editingPage.slug}
                          onChange={(e) => setEditingPage({...editingPage, slug: e.target.value})}
                          className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
                        />
                      </div>
                   </div>

                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Status</label>
                      <select 
                        value={editingPage.status}
                        onChange={(e) => setEditingPage({...editingPage, status: e.target.value as 'Published' | 'Draft'})}
                        className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
                      >
                         <option value="Draft">Draft</option>
                         <option value="Published">Published</option>
                      </select>
                   </div>

                   <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Content (HTML)</label>
                      <textarea 
                        value={editingPage.content}
                        onChange={(e) => setEditingPage({...editingPage, content: e.target.value})}
                        className="w-full border border-slate-300 rounded-lg px-4 py-4 h-96 font-mono text-sm leading-relaxed bg-white text-black"
                        placeholder="<h1>Start typing...</h1>"
                      />
                   </div>
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
};

export default CMSManager;