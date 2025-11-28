
import React, { useState, useEffect } from 'react';
import { User, Order } from '../types';
import { Package, ShoppingBag, Download, Settings, Save, User as UserIcon, Mail, Lock, ChevronRight, FileText, CheckCircle } from 'lucide-react';

interface UserDashboardProps {
  user: User;
  orders: Order[];
  onUpdateProfile: (user: User) => void;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ user, orders, onUpdateProfile }) => {
  const [activeTab, setActiveTab] = useState<'templates' | 'orders' | 'settings'>('templates');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  
  // Profile Form State
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    password: ''
  });

  useEffect(() => {
    setFormData({ name: user.name, email: user.email, password: '' });
  }, [user]);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...user,
      name: formData.name,
      email: formData.email
    });
  };

  const myOrders = orders.filter(o => o.customerId === user.id);

  // Derive owned templates from orders
  const myTemplates = myOrders
    .filter(o => o.status === 'Completed' || o.status === 'Processing')
    .flatMap(o => o.items.map(item => ({ 
      name: item.templateName, 
      orderDate: o.date,
      plan: item.planName
    })));

  return (
    <div className="min-h-screen bg-slate-50 pt-10 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row items-start md:items-center gap-6">
           <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-3xl font-bold text-indigo-700">
              {user.name.charAt(0)}
           </div>
           <div>
              <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name}</h1>
              <p className="text-slate-500">{user.email} • Member since {user.registeredDate}</p>
           </div>
        </div>

        <div className="flex gap-6 mb-8 border-b border-slate-200 overflow-x-auto">
           <button 
             onClick={() => { setActiveTab('templates'); setSelectedOrder(null); }}
             className={`pb-4 px-2 font-medium transition-colors whitespace-nowrap ${activeTab === 'templates' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
           >
             My Templates
           </button>
           <button 
             onClick={() => { setActiveTab('orders'); setSelectedOrder(null); }}
             className={`pb-4 px-2 font-medium transition-colors whitespace-nowrap ${activeTab === 'orders' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
           >
             Order History
           </button>
           <button 
             onClick={() => { setActiveTab('settings'); setSelectedOrder(null); }}
             className={`pb-4 px-2 font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === 'settings' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
           >
             <Settings size={16} /> Settings
           </button>
        </div>

        {/* TEMPLATES TAB */}
        {activeTab === 'templates' && (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myTemplates.length > 0 ? myTemplates.map((t, idx) => (
                 <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 mb-4">
                       <Package size={24} />
                    </div>
                    <h3 className="font-bold text-lg mb-2 text-slate-900">{t.name}</h3>
                    <div className="flex justify-between items-center mb-6">
                       <p className="text-sm text-slate-500">{t.plan}</p>
                       <p className="text-xs text-slate-400">{t.orderDate}</p>
                    </div>
                    <button className="w-full border border-slate-200 py-2 rounded-lg font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2 transition-colors">
                       <Download size={18} /> Download Files
                    </button>
                 </div>
              )) : (
                 <div className="col-span-3 text-center py-20 bg-white rounded-xl border border-slate-200">
                    <ShoppingBag className="mx-auto text-slate-300 mb-4" size={48} />
                    <p className="text-slate-500 mb-4">You haven't purchased any templates yet.</p>
                    <a href="/" className="text-indigo-600 font-bold hover:underline">Start Shopping</a>
                 </div>
              )}
           </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && !selectedOrder && (
           <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm">
                 <thead className="bg-slate-50 text-slate-500 font-medium">
                    <tr>
                       <th className="p-4">Order ID</th>
                       <th className="p-4">Date</th>
                       <th className="p-4">Items</th>
                       <th className="p-4">Total</th>
                       <th className="p-4">Status</th>
                       <th className="p-4"></th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                    {myOrders.length > 0 ? myOrders.map(order => (
                       <tr 
                         key={order.id} 
                         onClick={() => setSelectedOrder(order)}
                         className="hover:bg-slate-50 transition-colors cursor-pointer group"
                       >
                          <td className="p-4 font-mono text-indigo-600">#{order.id}</td>
                          <td className="p-4 text-slate-600">{order.date}</td>
                          <td className="p-4 text-slate-800 font-medium">
                            {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                          </td>
                          <td className="p-4 font-bold text-slate-900">${order.totalAmount}</td>
                          <td className="p-4">
                             <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                order.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                                order.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                             }`}>
                                {order.status}
                             </span>
                          </td>
                          <td className="p-4 text-slate-400 group-hover:text-indigo-600 text-right">
                             <ChevronRight size={20} />
                          </td>
                       </tr>
                    )) : (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-500">No orders found.</td>
                      </tr>
                    )}
                 </tbody>
              </table>
           </div>
        )}

        {/* DETAILED ORDER VIEW */}
        {activeTab === 'orders' && selectedOrder && (
          <div className="space-y-6">
             <button onClick={() => setSelectedOrder(null)} className="text-slate-500 hover:text-indigo-600 flex items-center gap-2 mb-4">
               <ChevronRight size={16} className="rotate-180" /> Back to Orders
             </button>

             <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-100 pb-6 mb-6">
                   <div>
                      <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                        Order #{selectedOrder.id}
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                selectedOrder.status === 'Completed' ? 'bg-green-100 text-green-700' : 
                                selectedOrder.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                             }`}>
                                {selectedOrder.status}
                        </span>
                      </h2>
                      <p className="text-slate-500 mt-1">Placed on {selectedOrder.date}</p>
                   </div>
                   <div className="text-right mt-4 md:mt-0">
                      <div className="text-sm text-slate-500">Total Amount</div>
                      <div className="text-3xl font-bold text-indigo-600">${selectedOrder.totalAmount}</div>
                   </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                   <div className="lg:col-span-2 space-y-6">
                      <h3 className="font-bold text-slate-800 text-lg">Items Purchased</h3>
                      <div className="space-y-4">
                         {selectedOrder.items.map((item, idx) => (
                           <div key={idx} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                              <div className="flex justify-between items-center mb-2">
                                 <div>
                                   <h4 className="font-bold text-slate-900">{item.templateName}</h4>
                                   <span className="text-xs bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-600">{item.planName}</span>
                                 </div>
                                 <span className="font-bold">${item.price}</span>
                              </div>
                              {item.customization && (
                                <div className="mt-3 pt-3 border-t border-slate-200 text-sm grid grid-cols-2 gap-4">
                                   <div>
                                      <span className="text-xs text-slate-400 block">Colors</span>
                                      <div className="flex items-center gap-2">
                                         <div className="w-3 h-3 rounded-full" style={{background: item.customization.colors.primary}}></div>
                                         <span>{item.customization.colors.name}</span>
                                      </div>
                                   </div>
                                   <div>
                                      <span className="text-xs text-slate-400 block">Font</span>
                                      <span>{item.customization.font.name}</span>
                                   </div>
                                </div>
                              )}
                           </div>
                         ))}
                      </div>

                      {/* Admin Communications */}
                      {selectedOrder.adminNotes && (
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 mt-6">
                           <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                             <Mail size={16} /> Message from Support
                           </h4>
                           <p className="text-blue-900 text-sm whitespace-pre-wrap">{selectedOrder.adminNotes}</p>
                        </div>
                      )}
                   </div>

                   <div className="space-y-6">
                      <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                         <h3 className="font-bold text-slate-800 mb-4">Downloads</h3>
                         {selectedOrder.status === 'Completed' || selectedOrder.deliverables?.length ? (
                            <div className="space-y-3">
                               {/* Standard Template Files */}
                               {selectedOrder.items.map((item, i) => (
                                 <div key={i} className="flex items-center justify-between text-sm bg-white p-3 rounded border border-slate-200">
                                    <div className="flex items-center gap-2 truncate pr-2">
                                       <Package size={16} className="text-indigo-500 shrink-0" />
                                       <span className="truncate">{item.templateName} Source</span>
                                    </div>
                                    <button className="text-slate-400 hover:text-indigo-600">
                                       <Download size={16} />
                                    </button>
                                 </div>
                               ))}
                               
                               {/* Admin Deliverables */}
                               {selectedOrder.deliverables?.map((file, i) => (
                                 <div key={`del-${i}`} className="flex items-center justify-between text-sm bg-white p-3 rounded border border-slate-200">
                                    <div className="flex items-center gap-2 truncate pr-2">
                                       <FileText size={16} className="text-green-500 shrink-0" />
                                       <span className="truncate">{file.name}</span>
                                    </div>
                                    <a href={file.url} download={file.name} className="text-slate-400 hover:text-indigo-600">
                                       <Download size={16} />
                                    </a>
                                 </div>
                               ))}
                            </div>
                         ) : (
                            <div className="text-center py-6 text-sm text-slate-500">
                               <Lock className="mx-auto mb-2 opacity-50" size={24} />
                               <p>Downloads will be available once the order is completed.</p>
                            </div>
                         )}
                      </div>
                   </div>
                </div>
             </div>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl">
            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Profile Settings</h3>
              <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">New Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="password" 
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="Leave blank to keep current"
                    />
                  </div>
                </div>
                <div className="pt-4 flex justify-end">
                  <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700 flex items-center gap-2 transition-colors">
                    <Save size={18} /> Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
