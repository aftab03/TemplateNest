
import React, { useState } from 'react';
import { Invoice } from '../../types';
import { Search, Download, FileText, Check, Clock, AlertTriangle, Printer, Edit, Save, X } from 'lucide-react';

interface InvoiceManagerProps {
  invoices: Invoice[];
  onUpdate: (invoice: Invoice) => void;
}

const InvoiceManager: React.FC<InvoiceManagerProps> = ({ invoices, onUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Partial<Invoice>>({});

  const filteredInvoices = invoices.filter(inv => 
    inv.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    inv.customerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePrint = () => {
    window.print();
  };

  const handleEditClick = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setEditForm({ ...invoice });
    setIsEditing(true);
  };

  const handleViewClick = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsEditing(false);
  };

  const handleSave = () => {
    if (selectedInvoice && editForm) {
      const updated = { ...selectedInvoice, ...editForm } as Invoice;
      onUpdate(updated);
      setSelectedInvoice(updated);
      setIsEditing(false);
    }
  };

  const toggleStatus = (inv: Invoice) => {
    const newStatus = inv.status === 'Paid' ? 'Unpaid' : 'Paid';
    onUpdate({ ...inv, status: newStatus });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center print:hidden">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search invoices..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-indigo-700">
           <Download size={18} /> Export CSV
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:hidden">
        {filteredInvoices.map(invoice => (
          <div key={invoice.id} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 transform translate-x-12 -translate-y-12 rotate-45 opacity-10 ${
              invoice.status === 'Paid' ? 'bg-green-500' : 'bg-amber-500'
            }`}></div>
            
            <div className="flex justify-between items-start mb-4">
               <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
                  <FileText size={24} />
               </div>
               <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                 invoice.status === 'Paid' ? 'bg-green-100 text-green-700' : 
                 invoice.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
               }`}>
                 {invoice.status === 'Paid' ? <Check size={12} /> : invoice.status === 'Overdue' ? <AlertTriangle size={12} /> : <Clock size={12} />}
                 {invoice.status}
               </span>
            </div>

            <h3 className="text-lg font-bold text-slate-800 mb-1">{invoice.customerName}</h3>
            <p className="text-sm text-slate-400 mb-4">Ref: {invoice.id}</p>

            <div className="space-y-2 mb-6 text-sm">
               <div className="flex justify-between">
                 <span className="text-slate-500">Amount</span>
                 <span className="font-bold text-slate-900">${invoice.amount.toFixed(2)}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-slate-500">Issued</span>
                 <span className="text-slate-700">{invoice.issueDate}</span>
               </div>
               <div className="flex justify-between">
                 <span className="text-slate-500">Due</span>
                 <span className={`font-medium ${invoice.status === 'Overdue' ? 'text-red-500' : 'text-slate-700'}`}>{invoice.dueDate}</span>
               </div>
            </div>

            <div className="flex gap-2">
               <button 
                 onClick={() => handleViewClick(invoice)}
                 className="flex-1 border border-slate-200 text-slate-600 py-2 rounded-lg font-medium hover:bg-slate-50 flex items-center justify-center gap-2"
               >
                 <FileText size={16} /> View
               </button>
               <button 
                 onClick={() => handleEditClick(invoice)}
                 className="p-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50"
                 title="Edit"
               >
                 <Edit size={16} />
               </button>
            </div>
          </div>
        ))}
      </div>

      {/* Invoice Modal (View/Edit) */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-slate-50 px-8 py-4 border-b border-slate-200 flex justify-between items-center print:hidden">
               <div className="flex items-center gap-4">
                 <h3 className="text-xl font-bold text-slate-800">{isEditing ? 'Edit Invoice' : 'Invoice View'}</h3>
                 {!isEditing && (
                   <button onClick={handlePrint} className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                     <Printer size={16} /> Print
                   </button>
                 )}
               </div>
               <button onClick={() => setSelectedInvoice(null)} className="text-slate-400 hover:text-slate-600">
                 <X size={24} />
               </button>
            </div>

            <div className="p-8 overflow-y-auto bg-white" id="invoice-content">
               {/* Invoice Header */}
               <div className="flex justify-between items-start mb-12">
                  <div>
                     <h1 className="text-4xl font-bold text-slate-900 mb-2">INVOICE</h1>
                     <p className="text-slate-500 font-mono">#{selectedInvoice.id}</p>
                  </div>
                  <div className="text-right">
                     <h2 className="text-xl font-bold text-indigo-600 mb-1">TemplateNest</h2>
                     <p className="text-slate-500 text-sm">123 Innovation Drive</p>
                     <p className="text-slate-500 text-sm">Tech City, TC 94043</p>
                  </div>
               </div>

               {/* Dates & Status */}
               <div className="grid grid-cols-3 gap-8 mb-12 p-6 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                     <span className="block text-xs font-bold text-slate-400 uppercase mb-1">Bill To</span>
                     <span className="font-bold text-slate-800 text-lg">{selectedInvoice.customerName}</span>
                  </div>
                  <div>
                     <span className="block text-xs font-bold text-slate-400 uppercase mb-1">Dates</span>
                     {isEditing ? (
                       <div className="space-y-2">
                         <input 
                           type="date" 
                           value={editForm.issueDate}
                           onChange={(e) => setEditForm({...editForm, issueDate: e.target.value})}
                           className="border border-slate-300 rounded px-2 py-1 text-sm bg-white text-black w-full"
                         />
                         <input 
                           type="date" 
                           value={editForm.dueDate}
                           onChange={(e) => setEditForm({...editForm, dueDate: e.target.value})}
                           className="border border-slate-300 rounded px-2 py-1 text-sm bg-white text-black w-full"
                         />
                       </div>
                     ) : (
                       <>
                         <div className="text-sm"><span className="text-slate-500 w-12 inline-block">Issued:</span> {selectedInvoice.issueDate}</div>
                         <div className="text-sm"><span className="text-slate-500 w-12 inline-block">Due:</span> {selectedInvoice.dueDate}</div>
                       </>
                     )}
                  </div>
                  <div className="text-right">
                     <span className="block text-xs font-bold text-slate-400 uppercase mb-1">Status</span>
                     {isEditing ? (
                       <select 
                         value={editForm.status}
                         onChange={(e) => setEditForm({...editForm, status: e.target.value as any})}
                         className="border border-slate-300 rounded px-2 py-1 text-sm bg-white text-black"
                       >
                         <option value="Paid">Paid</option>
                         <option value="Unpaid">Unpaid</option>
                         <option value="Overdue">Overdue</option>
                       </select>
                     ) : (
                       <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                         selectedInvoice.status === 'Paid' ? 'bg-green-100 text-green-700' : 
                         selectedInvoice.status === 'Overdue' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                       }`}>
                         {selectedInvoice.status}
                       </span>
                     )}
                  </div>
               </div>

               {/* Line Items */}
               <table className="w-full mb-12">
                  <thead className="border-b border-slate-200">
                     <tr>
                        <th className="text-left py-3 text-slate-500 font-medium">Description</th>
                        <th className="text-right py-3 text-slate-500 font-medium">Amount</th>
                     </tr>
                  </thead>
                  <tbody>
                     <tr className="border-b border-slate-100">
                        <td className="py-4 font-medium text-slate-800">
                           Web Template Order #{selectedInvoice.orderId}
                        </td>
                        <td className="py-4 text-right font-bold text-slate-800">
                           {isEditing ? (
                             <input 
                               type="number" 
                               value={editForm.amount}
                               onChange={(e) => setEditForm({...editForm, amount: parseFloat(e.target.value)})}
                               className="border border-slate-300 rounded px-2 py-1 text-sm bg-white text-black w-24 text-right"
                             />
                           ) : (
                             `$${selectedInvoice.amount.toFixed(2)}`
                           )}
                        </td>
                     </tr>
                  </tbody>
                  <tfoot>
                     <tr>
                        <td className="pt-4 text-right text-slate-500">Total Due:</td>
                        <td className="pt-4 text-right text-2xl font-bold text-indigo-600">
                           ${(isEditing ? editForm.amount : selectedInvoice.amount)?.toFixed(2)}
                        </td>
                     </tr>
                  </tfoot>
               </table>

               <div className="text-center text-sm text-slate-400">
                  <p>Thank you for your business!</p>
               </div>
            </div>

            {isEditing && (
              <div className="bg-slate-50 px-8 py-4 border-t border-slate-200 flex justify-end gap-3 print:hidden">
                 <button 
                   onClick={() => { setIsEditing(false); setEditForm({}); }}
                   className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-200 rounded-lg"
                 >
                   Cancel
                 </button>
                 <button 
                   onClick={handleSave}
                   className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-indigo-700"
                 >
                   <Save size={18} /> Save Changes
                 </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceManager;