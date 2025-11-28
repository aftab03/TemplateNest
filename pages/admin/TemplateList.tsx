import React, { useRef } from 'react';
import { WebTemplate, TemplateStatus } from '../../types';
import { Search, Plus, Edit, Trash2, Download, Upload } from 'lucide-react';

interface TemplateListProps {
  templates: WebTemplate[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onCreateClick: () => void;
  onEditClick: (template: WebTemplate) => void;
  onDeleteClick: (id: string) => void;
  onImport?: (templates: WebTemplate[]) => void;
}

const TemplateList: React.FC<TemplateListProps> = ({
  templates,
  searchTerm,
  onSearchChange,
  onCreateClick,
  onEditClick,
  onDeleteClick,
  onImport
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredTemplates = templates.filter(t => 
    t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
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

  const escapeCSV = (str: string | undefined | null) => {
    if (str === null || str === undefined) return '';
    const stringValue = String(str);
    if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
      return `"${stringValue.replace(/"/g, '""')}"`;
    }
    return stringValue;
  };

  const handleExport = () => {
    if (templates.length === 0) {
      alert("No templates to export.");
      return;
    }

    const headers = [
      'id', 'title', 'slug', 'category', 'status', 'featured', 
      'basePrice', 'sales', 'rating', 'shortDescription', 'fullDescription',
      'json_colors', 'json_features', 'json_media', 'json_technologies', 'json_pricing', 'json_seo', 'json_advanced', 'json_workflowHistory'
    ];

    const rows = templates.map(t => [
      escapeCSV(t.id),
      escapeCSV(t.title),
      escapeCSV(t.slug),
      escapeCSV(t.category),
      escapeCSV(t.status),
      t.featured ? 'TRUE' : 'FALSE',
      t.pricing.basePrice,
      t.sales,
      t.rating,
      escapeCSV(t.shortDescription),
      escapeCSV(t.fullDescription),
      escapeCSV(JSON.stringify(t.colors)),
      escapeCSV(JSON.stringify(t.features)),
      escapeCSV(JSON.stringify(t.media)),
      escapeCSV(JSON.stringify(t.technologies)),
      escapeCSV(JSON.stringify(t.pricing)),
      escapeCSV(JSON.stringify(t.seo)),
      escapeCSV(JSON.stringify(t.advanced)),
      escapeCSV(JSON.stringify(t.workflowHistory))
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `templates_export_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const parseCSVRow = (row: string): string[] => {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < row.length; i++) {
      const char = row[i];
      if (char === '"') {
        if (inQuotes && row[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        result.push(current);
        current = '';
      } else {
        current += char;
      }
    }
    result.push(current);
    return result;
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onImport) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        if (!text) return;

        const lines = text.split('\n').map(l => l.trim()).filter(l => l);
        if (lines.length < 2) return; 

        const headerRow = lines.shift(); 
        const newTemplates: WebTemplate[] = [];

        lines.forEach(line => {
          const cols = parseCSVRow(line);
          if (cols.length < 5) return; 

          const safeJSON = (str: string) => {
            try { return JSON.parse(str); } catch { return undefined; }
          };

          const newTemplate: WebTemplate = {
            id: cols[0] || Date.now().toString(),
            title: cols[1] || 'Imported Template',
            slug: cols[2] || 'imported-slug',
            category: cols[3] || 'Uncategorized',
            status: (cols[4] as TemplateStatus) || 'Draft',
            featured: cols[5] === 'TRUE',
            sales: parseInt(cols[7]) || 0,
            rating: parseFloat(cols[8]) || 0,
            shortDescription: cols[9] || '',
            fullDescription: cols[10] || '',
            colors: safeJSON(cols[11]) || [],
            features: safeJSON(cols[12]) || [],
            media: safeJSON(cols[13]) || { mainPreviewUrl: '', screenshots: [], liveDemoUrl: '', fileAttachments: [] },
            technologies: safeJSON(cols[14]) || { framework: 'React', dependencies: [], compatibility: [], requiredPlugins: [], fileStructure: '' },
            pricing: safeJSON(cols[15]) || { basePrice: 0, devPrice: 0, fullServicePrice: 0, currency: 'USD', packageInclusions: { basic: [], dev: [], full: [] } },
            seo: safeJSON(cols[16]) || { metaTitle: '', metaDescription: '', keywords: [] },
            advanced: safeJSON(cols[17]) || {},
            workflowHistory: safeJSON(cols[18]) || [],
            createdDate: new Date().toISOString().split('T')[0],
            updatedDate: new Date().toISOString().split('T')[0],
            files: [] // Initialize files as empty array
          };
          
          if (!newTemplate.pricing.basePrice) newTemplate.pricing.basePrice = parseFloat(cols[6]) || 0;

          newTemplates.push(newTemplate);
        });

        if (newTemplates.length > 0) {
          onImport(newTemplates);
          alert(`Successfully imported ${newTemplates.length} templates.`);
        }
      } catch (error) {
        console.error("Import failed:", error);
        alert("Failed to import CSV. Check format.");
      }
      
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search templates..." 
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div className="flex gap-2">
          <button 
             onClick={handleExport}
             className="border border-slate-300 bg-white text-slate-700 px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-slate-50"
          >
             <Download size={18} /> Export
          </button>
          <button 
             onClick={() => fileInputRef.current?.click()}
             className="border border-slate-300 bg-white text-slate-700 px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-slate-50"
          >
             <Upload size={18} /> Import
          </button>
          <input 
             type="file" 
             accept=".csv" 
             className="hidden" 
             ref={fileInputRef} 
             onChange={handleImport}
          />
          <button 
            onClick={onCreateClick}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-indigo-700"
          >
             <Plus size={18} /> Add Template
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-4">Template Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Status</th>
              <th className="p-4">Price</th>
              <th className="p-4">Sales</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredTemplates.map(template => (
              <tr key={template.id} className="hover:bg-slate-50">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={template.media.mainPreviewUrl} alt="" className="w-10 h-10 rounded-lg object-cover bg-slate-200" />
                    <div className="font-bold text-slate-800">{template.title}</div>
                  </div>
                </td>
                <td className="p-4 text-slate-600">{template.category}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold border ${getStatusColor(template.status)}`}>
                    {template.status}
                  </span>
                </td>
                <td className="p-4 font-bold text-slate-700">${template.pricing.basePrice}</td>
                <td className="p-4 text-slate-600">{template.sales}</td>
                <td className="p-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button onClick={() => onEditClick(template)} className="p-2 text-indigo-600 hover:bg-indigo-50 rounded">
                      <Edit size={16} />
                    </button>
                    <button onClick={() => onDeleteClick(template.id)} className="p-2 text-red-500 hover:bg-red-50 rounded">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredTemplates.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-slate-500">
                  No templates found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TemplateList;