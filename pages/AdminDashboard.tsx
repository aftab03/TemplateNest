
import React, { useState } from 'react';
import { WebTemplate, Inquiry, User, Order, Invoice, Page, ChatbotConfig, SiteSettings as SiteSettingsType, Package } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { 
  LayoutDashboard, Package as PackageIcon, Users, Edit, Trash2, 
  Settings, ShoppingBag, FileText, Layers, Bot, DollarSign, Plus, Check, X,
  Search, Download, ExternalLink, Menu, Box
} from 'lucide-react';
import TemplateManager from './admin/TemplateManager';
import UserManager from './admin/UserManager';
import OrderManager from './admin/OrderManager';
import InvoiceManager from './admin/InvoiceManager';
import CMSManager from './admin/CMSManager';
import PackageManager from './admin/PackageManager';
import CategoryManager from './admin/CategoryManager';
import ChatbotSettings from './admin/ChatbotSettings';
import SiteSettings from './admin/SiteSettings';

interface AdminDashboardProps {
  templates: WebTemplate[];
  categories: string[];
  users: User[];
  orders: Order[];
  invoices: Invoice[];
  inquiries: Inquiry[];
  pages: Page[];
  packages: Package[];
  chatbotConfig: ChatbotConfig;
  siteSettings: SiteSettingsType;
  updateTemplate: (updated: WebTemplate) => void;
  addTemplate: (template: WebTemplate) => void;
  deleteTemplate: (id: string) => void;
  updateCategory: (categories: string[]) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
  addUser: (user: User) => void;
  updateOrder: (order: Order) => void;
  updateInvoice: (invoice: Invoice) => void;
  updatePage: (page: Page) => void;
  addPage: (page: Page) => void;
  deletePage: (id: string) => void;
  addPackage: (pkg: Package) => void;
  updatePackage: (pkg: Package) => void;
  deletePackage: (id: string) => void;
  setChatbotConfig: (config: ChatbotConfig) => void;
  setSiteSettings: (settings: SiteSettingsType) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  templates, categories, users, orders, invoices, inquiries, pages, packages, chatbotConfig, siteSettings,
  updateTemplate, addTemplate, deleteTemplate, updateCategory, updateUser, deleteUser, addUser, updateOrder, updateInvoice, updatePage, addPage, deletePage, 
  addPackage, updatePackage, deletePackage,
  setChatbotConfig, setSiteSettings 
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'templates' | 'packages' | 'categories' | 'users' | 'orders' | 'invoices' | 'cms' | 'chatbot' | 'settings'>('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const SidebarItem = ({ id, label, icon: Icon }: { id: typeof activeTab, label: string, icon: any }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors mb-1 ${activeTab === id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
    >
      <Icon size={20} /> <span className={!isSidebarOpen ? 'hidden md:hidden lg:inline' : ''}>{label}</span>
    </button>
  );

  const DashboardView = () => {
    const revenueData = [
      { name: 'Jan', value: 4000 }, { name: 'Feb', value: 3000 },
      { name: 'Mar', value: 5000 }, { name: 'Apr', value: 7800 },
      { name: 'May', value: 6500 }, { name: 'Jun', value: 9000 },
    ];
    const categoryData = categories.map(cat => ({
      name: cat,
      value: templates.filter(t => t.category === cat).length
    })).filter(d => d.value > 0);
    const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Revenue', value: '$34,250', icon: DollarSign, color: 'text-green-500', bg: 'bg-green-100' },
            { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'text-indigo-500', bg: 'bg-indigo-100' },
            { label: 'Active Users', value: users.length, icon: Users, color: 'text-amber-500', bg: 'bg-amber-100' },
            { label: 'Total Templates', value: templates.length, icon: PackageIcon, color: 'text-purple-500', bg: 'bg-purple-100' },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-slate-500 text-sm font-medium">{stat.label}</h3>
                <div className={`p-2 rounded-full ${stat.bg}`}>
                  <stat.icon className={stat.color} size={20} />
                </div>
              </div>
              <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold mb-6">Revenue Growth</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `$${val}`} />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold mb-6">Templates by Category</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className={`fixed lg:relative z-30 w-64 bg-slate-900 text-white h-screen transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-64'} lg:translate-x-0`}>
        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
          <h2 className="text-xl font-bold tracking-tight">Admin Console</h2>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-400"><X size={20} /></button>
        </div>
        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100vh-80px)] custom-scrollbar">
          <div className="text-xs font-bold text-slate-500 uppercase px-4 mb-2 mt-2">Overview</div>
          <SidebarItem id="dashboard" label="Dashboard" icon={LayoutDashboard} />
          
          <div className="text-xs font-bold text-slate-500 uppercase px-4 mb-2 mt-4">Management</div>
          <SidebarItem id="templates" label="Templates" icon={PackageIcon} />
          <SidebarItem id="packages" label="Packages" icon={Box} />
          <SidebarItem id="categories" label="Categories" icon={Layers} />
          <SidebarItem id="users" label="Users" icon={Users} />
          <SidebarItem id="orders" label="Orders" icon={ShoppingBag} />
          <SidebarItem id="invoices" label="Invoices" icon={FileText} />
          
          <div className="text-xs font-bold text-slate-500 uppercase px-4 mb-2 mt-4">Content & AI</div>
          <SidebarItem id="cms" label="CMS Pages" icon={Edit} />
          <SidebarItem id="chatbot" label="AI Assistant" icon={Bot} />
          
          <div className="text-xs font-bold text-slate-500 uppercase px-4 mb-2 mt-4">System</div>
          <SidebarItem id="settings" label="Settings" icon={Settings} />
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 z-20">
          <div className="flex items-center gap-4">
             <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-slate-100 rounded"><Menu size={20}/></button>
             <h1 className="text-xl font-bold text-slate-800 capitalize hidden sm:block">
               {activeTab.replace(/([A-Z])/g, ' $1').trim()}
             </h1>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center">
              <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span> System Live
            </div>
            <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
              AD
            </div>
          </div>
        </header>

        {/* View Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-100">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'templates' && (
              <TemplateManager 
                templates={templates}
                categories={categories}
                onUpdate={updateTemplate}
                onAdd={addTemplate}
                onDelete={deleteTemplate}
              />
            )}
            {activeTab === 'packages' && (
              <PackageManager
                packages={packages}
                onAdd={addPackage}
                onUpdate={updatePackage}
                onDelete={deletePackage}
              />
            )}
            {activeTab === 'categories' && (
              <CategoryManager 
                categories={categories} 
                updateCategory={updateCategory} 
              />
            )}
            {activeTab === 'users' && <UserManager users={users} onUpdate={updateUser} onDelete={deleteUser} onAdd={addUser} />}
            {activeTab === 'orders' && <OrderManager orders={orders} onUpdate={updateOrder} />}
            {activeTab === 'invoices' && <InvoiceManager invoices={invoices} onUpdate={updateInvoice} />}
            {activeTab === 'cms' && <CMSManager pages={pages} onUpdate={updatePage} onAdd={addPage} onDelete={deletePage} />}
            {activeTab === 'chatbot' && (
              <ChatbotSettings 
                chatbotConfig={chatbotConfig} 
                setChatbotConfig={setChatbotConfig} 
              />
            )}
            {activeTab === 'settings' && (
              <SiteSettings 
                siteSettings={siteSettings} 
                setSiteSettings={setSiteSettings} 
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;