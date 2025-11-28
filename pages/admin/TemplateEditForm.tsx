
import React, { useState } from 'react';
import { WebTemplate, TemplateStatus, WorkflowEvent, TemplateFile } from '../../types';
import { 
  Save, X, Image as ImageIcon, Code, DollarSign, Layout, FileText, 
  Settings, GitPullRequest, CheckCircle, XCircle, AlertTriangle, Send, 
  Clock, Folder, Upload, Trash2
} from 'lucide-react';
import TemplateFileUpload from './TemplateFileUpload';

interface TemplateEditFormProps {
  template: WebTemplate;
  categories: string[];
  view: 'edit' | 'create';
  onSave: (template: WebTemplate) => void;
  onCancel: () => void;
}

const TemplateEditForm: React.FC<TemplateEditFormProps> = ({ 
  template, 
  categories, 
  view, 
  onSave, 
  onCancel 
}) => {
  // Local state to manage the form data to avoid parent re-renders causing focus loss
  const [editingTemplate, setEditingTemplate] = useState<WebTemplate>(template);
  const [activeTab, setActiveTab] = useState<'basic' | 'media' | 'files' | 'tech' | 'pricing' | 'seo' | 'advanced' | 'workflow'>('basic');
  const [comment, setComment] = useState('');

  // UTILITY: Compress Image before saving to state to prevent LocalStorage Quota Exceeded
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
          const MAX_WIDTH = 800; // Resize to max 800px width
          const MAX_HEIGHT = 800;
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
          resolve(canvas.toDataURL('image/jpeg', 0.7)); // Compress to JPEG 70%
        };
        img.onerror = (error) => reject(error);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  // Helper to deep clone and update a nested property without mutation
  const updateField = (path: string, value: any) => {
    setEditingTemplate(prev => {
        // Deep clone the previous state to avoid mutation
        const newData = JSON.parse(JSON.stringify(prev));
        
        // Handle nested paths
        const parts = path.split('.');
        let current: any = newData;
        for (let i = 0; i < parts.length - 1; i++) {
            // Ensure the nested object exists
            if (!current[parts[i]]) current[parts[i]] = {};
            current = current[parts[i]];
        }
        current[parts[parts.length - 1]] = value;
        
        return newData;
    });
  };

  const handleFilesUpdate = (files: TemplateFile[]) => {
    setEditingTemplate(prev => ({ ...prev, files }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'main' | 'screenshots') => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressedBase64 = await compressImage(file);
        if (field === 'main') {
          updateField('media.mainPreviewUrl', compressedBase64);
        } else {
          setEditingTemplate(prev => ({
            ...prev,
            media: {
              ...prev.media,
              screenshots: [...prev.media.screenshots, compressedBase64]
            }
          }));
        }
      } catch (error) {
        console.error("Image processing failed", error);
        alert("Failed to process image. Please try a smaller file.");
      }
    }
  };

  const removeScreenshot = (index: number) => {
    setEditingTemplate(prev => {
      const newScreenshots = [...prev.media.screenshots];
      newScreenshots.splice(index, 1);
      return {
        ...prev,
        media: {
          ...prev.media,
          screenshots: newScreenshots
        }
      };
    });
  };

  const handleWorkflowAction = (action: 'submit' | 'approve' | 'reject' | 'publish' | 'escalate') => {
    let newStatus: TemplateStatus = editingTemplate.status;
    let isEscalation = false;

    switch(action) {
      case 'submit': newStatus = 'Review'; break;
      case 'approve': newStatus = 'Approval'; break;
      case 'reject': newStatus = 'Draft'; break;
      case 'publish': newStatus = 'Published'; break;
      case 'escalate': isEscalation = true; break;
    }

    const newEvent: WorkflowEvent = {
      id: Date.now().toString(),
      stage: isEscalation ? editingTemplate.status : newStatus,
      actor: 'Admin User',
      comment: comment || (isEscalation ? 'Escalated to management' : `Moved to ${newStatus}`),
      timestamp: new Date().toISOString().split('T')[0],
      isEscalation
    };

    setEditingTemplate(prev => ({
      ...prev,
      status: isEscalation ? prev.status : newStatus,
      workflowHistory: [newEvent, ...prev.workflowHistory]
    }));
    
    setComment('');
    if(isEscalation) alert('Notified senior admins about escalation!');
  };

  const TabButton = ({ id, label, icon: Icon }: { id: typeof activeTab, label: string, icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-4 md:px-6 py-3 border-b-2 font-medium transition-colors whitespace-nowrap ${
        activeTab === id 
          ? 'border-indigo-600 text-indigo-600' 
          : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
      }`}
    >
      <Icon size={18} /> {label}
    </button>
  );

  const getStatusColor = (status: TemplateStatus) => {
    switch (status) {
      case 'Published': return 'bg-green-100 text-green-700 border-green-200';
      case 'Draft': return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Review': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Approval': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Archived': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-[calc(100vh-140px)]">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
        <div className="flex items-center gap-3">
           <button onClick={onCancel} className="text-slate-400 hover:text-indigo-600">
             <X size={24} />
           </button>
           <h2 className="text-xl font-bold text-slate-800">
             {view === 'create' ? 'Create New Template' : `Editing: ${editingTemplate.title}`}
           </h2>
           <span className={`px-3 py-1 rounded-full text-xs font-bold border ml-2 ${getStatusColor(editingTemplate.status)}`}>
              {editingTemplate.status}
           </span>
        </div>
        <button 
          onClick={() => onSave(editingTemplate)}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-200"
        >
          <Save size={18} /> Save Changes
        </button>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto border-b border-slate-200">
        <TabButton id="basic" label="Basic Info" icon={Layout} />
        <TabButton id="media" label="Media" icon={ImageIcon} />
        <TabButton id="files" label="Files" icon={Folder} />
        <TabButton id="tech" label="Tech Specs" icon={Code} />
        <TabButton id="pricing" label="Pricing" icon={DollarSign} />
        <TabButton id="seo" label="SEO" icon={FileText} />
        <TabButton id="workflow" label="Workflow" icon={GitPullRequest} />
        <TabButton id="advanced" label="Advanced" icon={Settings} />
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
         <div className="max-w-4xl mx-auto space-y-8">
           
           {/* BASIC INFO TAB */}
           {activeTab === 'basic' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Template Title</label>
                      <input 
                        type="text" 
                        value={editingTemplate.title} 
                        onChange={(e) => updateField('title', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Slug</label>
                      <input 
                        type="text" 
                        value={editingTemplate.slug} 
                        onChange={(e) => updateField('slug', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                      />
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                      <select 
                        value={editingTemplate.category}
                        onChange={(e) => updateField('category', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
                      >
                         {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Manual Status Override</label>
                      <select 
                        value={editingTemplate.status}
                        onChange={(e) => updateField('status', e.target.value)}
                        className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
                      >
                         <option value="Draft">Draft</option>
                         <option value="Review">Review</option>
                         <option value="Approval">Approval</option>
                         <option value="Published">Published</option>
                         <option value="Archived">Archived</option>
                      </select>
                      <p className="text-xs text-slate-500 mt-1">Use the Workflow tab for process management.</p>
                    </div>
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Short Description</label>
                    <textarea 
                      value={editingTemplate.shortDescription}
                      onChange={(e) => updateField('shortDescription', e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-4 py-2 h-24 resize-none bg-white text-black"
                    />
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Full Description</label>
                    <textarea 
                      value={editingTemplate.fullDescription}
                      onChange={(e) => updateField('fullDescription', e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-4 py-2 h-48 font-mono text-sm bg-white text-black"
                      placeholder="Supports HTML/Markdown..."
                    />
                 </div>

                 <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="featured"
                      checked={editingTemplate.featured}
                      onChange={(e) => updateField('featured', e.target.checked)}
                      className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 bg-white"
                    />
                    <label htmlFor="featured" className="text-sm font-medium text-slate-700">Mark as Featured Template</label>
                 </div>
              </div>
           )}

           {/* MEDIA TAB */}
           {activeTab === 'media' && (
             <div className="space-y-6 animate-in fade-in duration-300">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Main Preview Image</label>
                  <div className="flex gap-4 items-start">
                     <div className="flex-1">
                        <div className="flex gap-2 mb-2">
                          <input 
                            type="text" 
                            value={editingTemplate.media.mainPreviewUrl} 
                            onChange={(e) => updateField('media.mainPreviewUrl', e.target.value)}
                            className="flex-1 border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                            placeholder="Image URL or upload..."
                          />
                          <label className="cursor-pointer bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg font-medium hover:bg-indigo-100 flex items-center gap-2">
                            <Upload size={18} /> Upload
                            <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'main')} />
                          </label>
                        </div>
                        <p className="text-xs text-slate-500">Supported formats: JPG, PNG, GIF, WEBP. Images are automatically compressed.</p>
                     </div>
                     <div className="w-32 h-20 bg-slate-100 rounded border border-slate-200 overflow-hidden flex-shrink-0 relative group">
                        <img src={editingTemplate.media.mainPreviewUrl} alt="Preview" className="w-full h-full object-cover" />
                     </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Live Demo URL</label>
                    <input 
                       type="text" 
                       value={editingTemplate.media.liveDemoUrl} 
                       onChange={(e) => updateField('media.liveDemoUrl', e.target.value)}
                       className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Video Walkthrough URL</label>
                    <input 
                       type="text" 
                       value={editingTemplate.media.videoUrl || ''} 
                       onChange={(e) => updateField('media.videoUrl', e.target.value)}
                       className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                       placeholder="https://youtube.com/..."
                    />
                  </div>
                </div>

                <div>
                   <label className="block text-sm font-medium text-slate-700 mb-2">Screenshots</label>
                   <div className="mb-4">
                      <label className="cursor-pointer bg-white border border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center hover:border-indigo-500 hover:bg-slate-50 transition-colors">
                        <ImageIcon className="text-slate-400 mb-2" size={24} />
                        <span className="text-sm text-slate-600">Click to upload screenshots</span>
                        <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, 'screenshots')} />
                      </label>
                   </div>
                   
                   {editingTemplate.media.screenshots.length > 0 && (
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                       {editingTemplate.media.screenshots.map((url, idx) => (
                         <div key={idx} className="relative group rounded-lg overflow-hidden border border-slate-200 h-24">
                           <img src={url} alt={`Screenshot ${idx}`} className="w-full h-full object-cover" />
                           <button 
                             onClick={() => removeScreenshot(idx)}
                             className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                           >
                             <Trash2 size={12} />
                           </button>
                         </div>
                       ))}
                     </div>
                   )}
                </div>
             </div>
           )}

           {/* FILES TAB */}
           {activeTab === 'files' && (
              <TemplateFileUpload template={editingTemplate} onFilesUpdate={handleFilesUpdate} />
           )}

           {/* TECH TAB */}
           {activeTab === 'tech' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Framework</label>
                      <input 
                         type="text" 
                         value={editingTemplate.technologies.framework} 
                         onChange={(e) => updateField('technologies.framework', e.target.value)}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Version</label>
                      <input 
                         type="text" 
                         value={editingTemplate.technologies.version || ''} 
                         onChange={(e) => updateField('technologies.version', e.target.value)}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                      />
                    </div>
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Dependencies (Comma separated)</label>
                    <input 
                       type="text" 
                       value={editingTemplate.technologies.dependencies.join(', ')}
                       onChange={(e) => updateField('technologies.dependencies', e.target.value.split(',').map(s => s.trim()))}
                       className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                    />
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Required Plugins (Comma separated)</label>
                    <input 
                       type="text" 
                       value={editingTemplate.technologies.requiredPlugins?.join(', ') || ''}
                       onChange={(e) => updateField('technologies.requiredPlugins', e.target.value.split(',').map(s => s.trim()))}
                       className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                    />
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">File Structure (Description)</label>
                    <textarea 
                      value={editingTemplate.technologies.fileStructure || ''}
                      onChange={(e) => updateField('technologies.fileStructure', e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-4 py-2 h-32 font-mono text-xs bg-white text-black"
                    />
                 </div>

                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Features List (Comma separated)</label>
                    <textarea 
                       value={editingTemplate.features.join(', ')}
                       onChange={(e) => updateField('features', e.target.value.split(',').map(s => s.trim()))}
                       className="w-full border border-slate-300 rounded-lg px-4 py-2 h-24 bg-white text-black" 
                    />
                 </div>
              </div>
           )}

           {/* PRICING TAB */}
           {activeTab === 'pricing' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                      <label className="block text-sm font-bold text-slate-700 mb-2">Base Price ($)</label>
                      <input 
                         type="number" 
                         value={editingTemplate.pricing.basePrice} 
                         onChange={(e) => updateField('pricing.basePrice', parseFloat(e.target.value))}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                      />
                    </div>
                    <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-200">
                      <label className="block text-sm font-bold text-indigo-900 mb-2">Development Service ($)</label>
                      <input 
                         type="number" 
                         value={editingTemplate.pricing.devPrice} 
                         onChange={(e) => updateField('pricing.devPrice', parseFloat(e.target.value))}
                         className="w-full border border-indigo-300 rounded-lg px-4 py-2 bg-white text-black" 
                      />
                    </div>
                    <div className="bg-purple-50 p-4 rounded-xl border border-purple-200">
                      <label className="block text-sm font-bold text-purple-900 mb-2">Full Service ($)</label>
                      <input 
                         type="number" 
                         value={editingTemplate.pricing.fullServicePrice} 
                         onChange={(e) => updateField('pricing.fullServicePrice', parseFloat(e.target.value))}
                         className="w-full border border-purple-300 rounded-lg px-4 py-2 bg-white text-black" 
                      />
                    </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Template Only Inclusions</label>
                      <textarea
                         value={editingTemplate.pricing.packageInclusions?.basic.join(', ') || ''}
                         onChange={(e) => updateField('pricing.packageInclusions.basic', e.target.value.split(',').map(s => s.trim()))}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 h-32 text-xs bg-white text-black"
                         placeholder="Comma separated list"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Dev Service Inclusions</label>
                      <textarea
                         value={editingTemplate.pricing.packageInclusions?.dev.join(', ') || ''}
                         onChange={(e) => updateField('pricing.packageInclusions.dev', e.target.value.split(',').map(s => s.trim()))}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 h-32 text-xs bg-white text-black"
                         placeholder="Comma separated list"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Full Service Inclusions</label>
                      <textarea
                         value={editingTemplate.pricing.packageInclusions?.full.join(', ') || ''}
                         onChange={(e) => updateField('pricing.packageInclusions.full', e.target.value.split(',').map(s => s.trim()))}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 h-32 text-xs bg-white text-black"
                         placeholder="Comma separated list"
                      />
                    </div>
                 </div>
              </div>
           )}

           {/* SEO TAB */}
           {activeTab === 'seo' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                 <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Meta Title</label>
                      <input 
                         type="text" 
                         value={editingTemplate.seo.metaTitle} 
                         onChange={(e) => updateField('seo.metaTitle', e.target.value)}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                      />
                 </div>
                 <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Meta Description</label>
                      <textarea 
                         value={editingTemplate.seo.metaDescription} 
                         onChange={(e) => updateField('seo.metaDescription', e.target.value)}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 h-24 bg-white text-black" 
                      />
                 </div>
                 <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Keywords (Comma separated)</label>
                      <input 
                         type="text" 
                         value={editingTemplate.seo.keywords.join(', ')} 
                         onChange={(e) => updateField('seo.keywords', e.target.value.split(',').map(s => s.trim()))}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                      />
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Open Graph Image URL</label>
                      <input 
                         type="text" 
                         value={editingTemplate.seo.ogImage || ''} 
                         onChange={(e) => updateField('seo.ogImage', e.target.value)}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Canonical URL</label>
                      <input 
                         type="text" 
                         value={editingTemplate.seo.canonicalUrl || ''} 
                         onChange={(e) => updateField('seo.canonicalUrl', e.target.value)}
                         className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                      />
                    </div>
                 </div>
              </div>
           )}

           {/* WORKFLOW TAB */}
           {activeTab === 'workflow' && (
             <div className="space-y-8 animate-in fade-in duration-300">
               {/* Visual Stepper */}
               <div className="relative flex justify-between items-center px-4 md:px-10 py-6">
                  <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-100 -z-10 transform -translate-y-1/2"></div>
                  {['Draft', 'Review', 'Approval', 'Published'].map((step, idx) => {
                    const stages = ['Draft', 'Review', 'Approval', 'Published'];
                    const currentIdx = stages.indexOf(editingTemplate.status);
                    const isCompleted = idx <= currentIdx;
                    const isCurrent = idx === currentIdx;

                    return (
                      <div key={step} className="flex flex-col items-center gap-2">
                         <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 z-10 transition-all ${
                           isCompleted 
                             ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200' 
                             : 'bg-white border-slate-300 text-slate-400'
                         }`}>
                           {isCompleted ? <CheckCircle size={20} /> : <div className="w-3 h-3 bg-slate-300 rounded-full"></div>}
                         </div>
                         <span className={`text-xs font-bold ${isCurrent ? 'text-indigo-600' : 'text-slate-400'}`}>{step}</span>
                      </div>
                    );
                  })}
               </div>

               {/* Actions Panel */}
               <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                  <h3 className="font-bold text-lg mb-4 text-slate-800">Workflow Actions</h3>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Comment / Reason</label>
                    <textarea 
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-4 py-2 h-24 bg-white text-black"
                      placeholder="Add a note about this status change..."
                    />
                  </div>

                  <div className="flex flex-wrap gap-4">
                     {editingTemplate.status === 'Draft' && (
                       <button onClick={() => handleWorkflowAction('submit')} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 flex items-center gap-2">
                         <Send size={18} /> Submit for Review
                       </button>
                     )}
                     
                     {editingTemplate.status === 'Review' && (
                       <>
                         <button onClick={() => handleWorkflowAction('approve')} className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 flex items-center gap-2">
                           <CheckCircle size={18} /> Approve Review
                         </button>
                         <button onClick={() => handleWorkflowAction('reject')} className="bg-red-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-600 flex items-center gap-2">
                           <XCircle size={18} /> Request Changes
                         </button>
                       </>
                     )}

                     {editingTemplate.status === 'Approval' && (
                       <>
                         <button onClick={() => handleWorkflowAction('publish')} className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-700 flex items-center gap-2">
                           <CheckCircle size={18} /> Final Approval & Publish
                         </button>
                         <button onClick={() => handleWorkflowAction('reject')} className="bg-red-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-600 flex items-center gap-2">
                           <XCircle size={18} /> Reject
                         </button>
                       </>
                     )}

                     {/* Always available escalation */}
                     <button onClick={() => handleWorkflowAction('escalate')} className="bg-amber-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-amber-600 flex items-center gap-2 ml-auto">
                       <AlertTriangle size={18} /> Escalate / Flag
                     </button>
                  </div>
               </div>

               {/* History Log */}
               <div>
                  <h3 className="font-bold text-lg mb-4 text-slate-800">Activity Log</h3>
                  <div className="space-y-4">
                     {editingTemplate.workflowHistory.length === 0 ? (
                       <div className="text-slate-500 italic text-sm">No history recorded yet.</div>
                     ) : (
                       editingTemplate.workflowHistory.map((event) => (
                         <div key={event.id} className={`p-4 rounded-lg border flex gap-4 ${event.isEscalation ? 'bg-amber-50 border-amber-200' : 'bg-white border-slate-100'}`}>
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${event.isEscalation ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'}`}>
                               {event.isEscalation ? <AlertTriangle size={20} /> : <Clock size={20} />}
                            </div>
                            <div>
                               <div className="flex items-center gap-2 mb-1">
                                  <span className="font-bold text-slate-800">{event.actor}</span>
                                  <span className="text-xs text-slate-400">• {event.timestamp}</span>
                                  {event.isEscalation && <span className="text-xs bg-amber-200 text-amber-800 px-2 py-0.5 rounded-full font-bold">Escalated</span>}
                               </div>
                               <div className="text-sm font-medium text-indigo-600 mb-1">{event.stage}</div>
                               <p className="text-sm text-slate-600">{event.comment}</p>
                            </div>
                         </div>
                       ))
                     )}
                  </div>
               </div>
             </div>
           )}

           {/* ADVANCED TAB */}
           {activeTab === 'advanced' && (
              <div className="space-y-6 animate-in fade-in duration-300">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Custom CSS</label>
                    <textarea 
                      value={editingTemplate.advanced?.customCss || ''}
                      onChange={(e) => updateField('advanced.customCss', e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-4 py-4 h-48 font-mono text-xs bg-white text-black"
                      placeholder=".template-header { background: #000; }"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Custom JavaScript</label>
                    <textarea 
                      value={editingTemplate.advanced?.customJs || ''}
                      onChange={(e) => updateField('advanced.customJs', e.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-4 py-4 h-48 font-mono text-xs bg-white text-black"
                      placeholder="console.log('Loaded');"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Access Control (Roles)</label>
                    <input 
                       type="text" 
                       value={editingTemplate.advanced?.accessControl?.join(', ') || ''}
                       onChange={(e) => updateField('advanced.accessControl', e.target.value.split(',').map(s => s.trim()))}
                       className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
                       placeholder="USER, ADMIN, GUEST"
                    />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Related Template IDs</label>
                    <input 
                       type="text" 
                       value={editingTemplate.advanced?.relatedTemplates?.join(', ') || ''}
                       onChange={(e) => updateField('advanced.relatedTemplates', e.target.value.split(',').map(s => s.trim()))}
                       className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
                       placeholder="1, 2, 5"
                    />
                 </div>
              </div>
           )}
         </div>
      </div>
    </div>
  );
};

export default TemplateEditForm;
