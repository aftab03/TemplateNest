
import React, { useState } from 'react';
import { WebTemplate, TemplateFile } from '../../types';
import { UploadCloud, FileCode, Folder, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

interface TemplateFileUploadProps {
  template: WebTemplate;
  onFilesUpdate: (files: TemplateFile[]) => void;
}

const TemplateFileUpload: React.FC<TemplateFileUploadProps> = ({ template, onFilesUpdate }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFiles = (files: FileList) => {
    setUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      const newFiles: TemplateFile[] = Array.from(files).map(f => ({
        name: f.name,
        size: f.size,
        type: f.name.split('.').pop() || 'unknown',
        path: `/uploads/${template.id}/${f.name}`,
        uploadedAt: new Date().toISOString().split('T')[0]
      }));

      const updatedFileList = [...(template.files || []), ...newFiles];
      onFilesUpdate(updatedFileList);
      setUploading(false);
      setIsDragging(false);
    }, 1500);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    processFiles(e.dataTransfer.files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files);
    }
  };

  const removeFile = (fileName: string) => {
    const updated = (template.files || []).filter(f => f.name !== fileName);
    onFilesUpdate(updated);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div 
        className={`border-2 border-dashed rounded-xl p-10 text-center transition-all ${
          isDragging 
            ? 'border-indigo-500 bg-indigo-50' 
            : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center gap-4">
          <div className={`p-4 rounded-full ${uploading ? 'bg-indigo-100 animate-pulse' : 'bg-slate-100'}`}>
            <UploadCloud size={32} className={uploading ? 'text-indigo-600' : 'text-slate-400'} />
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-800">
              {uploading ? 'Uploading Files...' : 'Upload Template Files'}
            </h3>
            <p className="text-slate-500 text-sm mt-1">
              Drag & drop your ZIP, HTML, CSS, JS files here
            </p>
          </div>
          <label className="cursor-pointer">
            <span className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-indigo-700 transition">
              Browse Files
            </span>
            <input type="file" className="hidden" multiple onChange={handleFileInput} />
          </label>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <h4 className="font-bold text-slate-700 flex items-center gap-2">
            <Folder size={18} /> File Manager
          </h4>
          <span className="text-xs text-slate-500">{(template.files || []).length} files uploaded</span>
        </div>
        
        <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
          {(!template.files || template.files.length === 0) ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              No files uploaded yet.
            </div>
          ) : (
            template.files.map((file, idx) => (
              <div key={idx} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded">
                    <FileCode size={18} />
                  </div>
                  <div>
                    <div className="font-medium text-slate-800 text-sm">{file.name}</div>
                    <div className="text-xs text-slate-400">
                      {(file.size / 1024).toFixed(1)} KB • {file.type.toUpperCase()} • {file.uploadedAt}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => removeFile(file.name)}
                  className="p-2 text-slate-400 hover:text-red-500 transition"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
        <AlertCircle className="text-blue-600 mt-0.5" size={20} />
        <div>
          <h4 className="font-bold text-blue-800 text-sm">Live Preview Configuration</h4>
          <p className="text-blue-600 text-xs mt-1">
            Ensure your <code>index.html</code> is in the root directory for the Live Preview to work correctly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TemplateFileUpload;