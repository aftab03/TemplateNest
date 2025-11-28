
import React, { useState } from 'react';
import { WebTemplate } from '../../types';
import TemplateList from './TemplateList';
import TemplateEditForm from './TemplateEditForm';

interface TemplateManagerProps {
  templates: WebTemplate[];
  categories: string[];
  onUpdate: (template: WebTemplate) => void;
  onDelete: (id: string) => void;
  onAdd: (template: WebTemplate) => void;
}

const TemplateManager: React.FC<TemplateManagerProps> = ({ templates, categories, onUpdate, onDelete, onAdd }) => {
  const [view, setView] = useState<'list' | 'edit' | 'create'>('list');
  const [editingTemplate, setEditingTemplate] = useState<WebTemplate | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // --- Empty Template Factory ---
  const createEmptyTemplate = (): WebTemplate => ({
    id: Date.now().toString(),
    title: '',
    slug: '',
    category: categories[0] || 'Uncategorized',
    shortDescription: '',
    fullDescription: '',
    status: 'Draft',
    featured: false,
    colors: ['#000000', '#ffffff'],
    features: [],
    sales: 0,
    rating: 0,
    createdDate: new Date().toISOString().split('T')[0],
    updatedDate: new Date().toISOString().split('T')[0],
    media: {
      mainPreviewUrl: 'https://via.placeholder.com/800x600',
      screenshots: [],
      liveDemoUrl: '#',
      videoUrl: '',
      fileAttachments: []
    },
    technologies: {
      framework: 'React',
      version: '18',
      compatibility: [],
      dependencies: [],
      requiredPlugins: [],
      fileStructure: ''
    },
    pricing: {
      basePrice: 29,
      devPrice: 59,
      fullServicePrice: 150,
      currency: 'USD',
      packageInclusions: {
        basic: [],
        dev: [],
        full: []
      }
    },
    seo: {
      metaTitle: '',
      metaDescription: '',
      keywords: [],
      ogImage: '',
      canonicalUrl: ''
    },
    advanced: {
      customCss: '',
      customJs: '',
      accessControl: ['USER', 'ADMIN', 'GUEST'],
      relatedTemplates: []
    },
    workflowHistory: [],
    files: []
  });

  const handleEditClick = (template: WebTemplate) => {
    const deepCopy = JSON.parse(JSON.stringify(template));
    // Ensure all nested objects exist
    if (!deepCopy.media.fileAttachments) deepCopy.media.fileAttachments = [];
    if (!deepCopy.technologies.requiredPlugins) deepCopy.technologies.requiredPlugins = [];
    if (!deepCopy.pricing.packageInclusions) deepCopy.pricing.packageInclusions = { basic: [], dev: [], full: [] };
    if (!deepCopy.seo) deepCopy.seo = { metaTitle: '', metaDescription: '', keywords: [] };
    if (!deepCopy.advanced) deepCopy.advanced = { customCss: '', customJs: '', accessControl: ['USER', 'ADMIN', 'GUEST'], relatedTemplates: [] };
    if (!deepCopy.workflowHistory) deepCopy.workflowHistory = [];
    if (!deepCopy.files) deepCopy.files = [];

    setEditingTemplate(deepCopy);
    setView('edit');
  };

  const handleCreateClick = () => {
    setEditingTemplate(createEmptyTemplate());
    setView('create');
  };

  const handleSave = (template: WebTemplate) => {
    if (view === 'create') {
      onAdd(template);
    } else {
      onUpdate(template);
    }
    setView('list');
    setEditingTemplate(null);
  };

  const handleBulkImport = (newTemplates: WebTemplate[]) => {
    // Add each imported template
    newTemplates.forEach(t => onAdd(t));
  };

  return (
    <div>
      {view === 'list' && (
        <TemplateList 
          templates={templates}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onCreateClick={handleCreateClick}
          onEditClick={handleEditClick}
          onDeleteClick={onDelete}
          onImport={handleBulkImport}
        />
      )}
      {(view === 'edit' || view === 'create') && editingTemplate && (
        <TemplateEditForm
          template={editingTemplate}
          categories={categories}
          view={view === 'create' ? 'create' : 'edit'}
          onSave={handleSave}
          onCancel={() => { setView('list'); setEditingTemplate(null); }}
        />
      )}
    </div>
  );
};

export default TemplateManager;