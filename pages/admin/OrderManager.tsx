
import React, { useState } from 'react';
import { Order, FileAttachment } from '../../types';
import { Search, Eye, Filter, CheckCircle, Clock, AlertCircle, FileText, Download, Upload, Image, Palette, Send } from 'lucide-react';

interface OrderManagerProps {
  orders: Order[];
  onUpdate: (order: Order) => void;
}

const OrderManager: React.FC<OrderManagerProps> = ({ orders, onUpdate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [adminNote, setAdminNote] = useState('');

  const filteredOrders = orders.filter(o => 
    (o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.customerName.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (statusFilter === 'All' || o.status === statusFilter)
  );

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'Processing': return 'bg-blue-100 text-blue-700';
      case 'Pending': return 'bg-amber-100 text-amber-700';
      case 'Refunded': return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && selectedOrder) {
      const file = e.target.files[0];
      // Simulate file upload
      const newAttachment: FileAttachment = {
        name: file.name,
        url: URL.createObjectURL(file), // In real app, this would be cloud URL
        type: 'Source',
        uploadedAt: new Date().toISOString()
      };
      
      const updatedOrder = {
        ...selectedOrder,
        deliverables: [...(selectedOrder.deliverables || []), newAttachment]
      };
      
      setSelectedOrder(updatedOrder);
      onUpdate(updatedOrder);
    }
  };

  const updateStatus = (status: any) => {
    if(selectedOrder) {
      const updated = { ...selectedOrder, status };
      setSelectedOrder(updated);
      onUpdate(updated);
    }
  };

  const saveNotes = () => {
    if(selectedOrder) {
      const updated = { ...selectedOrder, adminNotes: adminNote };
      setSelectedOrder(updated);
      onUpdate(updated);
      alert('Notes saved and sent to client.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search orders..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto">
          {['All', 'Pending', 'Processing', 'Completed', 'Refunded'].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                statusFilter === status 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Items</th>
              <th className="p-4">Total</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredOrders.map(order => (
              <tr key={order.id} className="hover:bg-slate-50">
                <td className="p-4 font-mono font-medium text-indigo-600">#{order.id}</td>
                <td className="p-4 font-medium">
                  <div>{order.customerName}</div>
                  <div className="text-xs text-slate-400">{order.customerEmail}</div>
                </td>
                <td className="p-4 text-slate-500 max-w-[200px] truncate">
                  {order.items.map(i => i.templateName).join(', ')}
                </td>
                <td className="p-4 font-bold">${order.totalAmount}</td>
                <td className="p-4 text-slate-500">{order.date}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button 
                    onClick={() => { setSelectedOrder(order); setAdminNote(order.adminNotes || ''); }}
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition"
                  >
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center sticky top-0 z-10">
               <div>
                 <h3 className="text-lg font-bold text-slate-800">Order #{selectedOrder.id}</h3>
                 <p className="text-xs text-slate-500">Placed on {selectedOrder.date}</p>
               </div>
               <button onClick={() => setSelectedOrder(null)} className="text-slate-400 hover:text-slate-600">
                 <AlertCircle size={24} className="transform rotate-45" />
               </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
               {/* Left Column: Order Info & Client Assets */}
               <div className="lg:col-span-2 space-y-8">
                  {/* Items List */}
                  <section>
                    <h4 className="text-sm font-bold text-slate-400 uppercase mb-3">Purchased Items</h4>
                    <div className="space-y-4">
                      {selectedOrder.items.map((item, idx) => (
                        <div key={idx} className="bg-white border border-slate-200 rounded-lg p-4">
                           <div className="flex justify-between items-start mb-2">
                              <div>
                                <h5 className="font-bold text-slate-800">{item.templateName}</h5>
                                <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">{item.planName}</span>
                              </div>
                              <span className="font-bold">${item.price}</span>
                           </div>
                           
                           {item.customization && (
                             <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <span className="text-xs text-slate-400 block mb-1">Colors</span>
                                  <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full" style={{background: item.customization.colors.primary}}></div>
                                    <span>{item.customization.colors.name}</span>
                                  </div>
                                </div>
                                <div>
                                  <span className="text-xs text-slate-400 block mb-1">Font</span>
                                  <span>{item.customization.font.name}</span>
                                </div>
                                {item.customization.logo && (
                                  <div className="col-span-2">
                                    <span className="text-xs text-slate-400 block mb-1">Client Logo</span>
                                    <img src={item.customization.logo} alt="Client Logo" className="h-12 object-contain bg-slate-50 border rounded p-1" />
                                    <a href={item.customization.logo} download="client_logo.png" className="text-indigo-600 text-xs hover:underline ml-2">Download</a>
                                  </div>
                                )}
                             </div>
                           )}
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Communication */}
                  <section>
                    <h4 className="text-sm font-bold text-slate-400 uppercase mb-3">Communication & Notes</h4>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                       <label className="block text-sm font-medium text-slate-700 mb-2">Message to Client (Included in notification email)</label>
                       <textarea 
                         value={adminNote}
                         onChange={(e) => setAdminNote(e.target.value)}
                         className="w-full border border-slate-300 rounded-lg p-3 text-sm h-32 bg-white text-black"
                         placeholder="e.g., Your site is ready! Please find the files attached..."
                       />
                       <div className="mt-3 flex justify-end">
                         <button onClick={saveNotes} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-indigo-700">
                           <Send size={14} /> Send Update
                         </button>
                       </div>
                    </div>
                  </section>
               </div>

               {/* Right Column: Status & Deliverables */}
               <div className="space-y-8">
                  {/* Customer Info */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                     <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Customer</h4>
                     <div className="font-bold text-slate-800">{selectedOrder.customerName}</div>
                     <div className="text-sm text-slate-500">{selectedOrder.customerEmail}</div>
                     <div className="text-sm text-slate-500 mt-1">ID: {selectedOrder.customerId}</div>
                  </div>

                  {/* Status Control */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                     <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Order Status</h4>
                     <div className="flex flex-col gap-2">
                        {['Pending', 'Processing', 'Completed', 'Refunded'].map(status => (
                          <button
                            key={status}
                            onClick={() => updateStatus(status)}
                            className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                              selectedOrder.status === status 
                                ? 'bg-indigo-600 text-white' 
                                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                     </div>
                  </div>

                  {/* Deliverables */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                     <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Deliverables</h4>
                     <div className="space-y-2 mb-4">
                        {(selectedOrder.deliverables || []).length === 0 && (
                          <div className="text-xs text-slate-400 italic text-center py-2">No files uploaded yet.</div>
                        )}
                        {selectedOrder.deliverables?.map((file, idx) => (
                          <div key={idx} className="flex items-center justify-between bg-slate-50 p-2 rounded border border-slate-100 text-sm">
                             <div className="flex items-center gap-2 overflow-hidden">
                               <FileText size={14} className="text-indigo-500 shrink-0" />
                               <span className="truncate">{file.name}</span>
                             </div>
                             <a href={file.url} download={file.name} className="text-slate-400 hover:text-indigo-600">
                               <Download size={14} />
                             </a>
                          </div>
                        ))}
                     </div>
                     
                     <label className="block w-full cursor-pointer bg-indigo-50 text-indigo-700 border border-dashed border-indigo-200 rounded-lg p-3 text-center text-sm font-medium hover:bg-indigo-100 transition">
                        <Upload size={16} className="inline mr-2" /> Upload File
                        <input type="file" className="hidden" onChange={handleFileUpload} />
                     </label>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManager;