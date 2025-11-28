
import React from 'react';
import { SiteSettings as SiteSettingsType } from '../../types';

interface SiteSettingsProps {
  siteSettings: SiteSettingsType;
  setSiteSettings: (settings: SiteSettingsType) => void;
}

const SiteSettings: React.FC<SiteSettingsProps> = ({ siteSettings, setSiteSettings }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold mb-4">Platform Settings</h2>
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
         <h3 className="font-bold text-lg mb-4 text-slate-800">General Information</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-2">Site Name</label>
               <input 
                 value={siteSettings.siteName} 
                 onChange={e => setSiteSettings({...siteSettings, siteName: e.target.value})}
                 className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
               />
            </div>
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-2">Support Email</label>
               <input 
                 value={siteSettings.supportEmail} 
                 onChange={e => setSiteSettings({...siteSettings, supportEmail: e.target.value})}
                 className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
               />
            </div>
         </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
         <h3 className="font-bold text-lg mb-4 text-slate-800">Email Server (SMTP)</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-2">SMTP Host</label>
               <input 
                 value={siteSettings.smtpHost || ''} 
                 onChange={e => setSiteSettings({...siteSettings, smtpHost: e.target.value})}
                 className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
                 placeholder="smtp.example.com"
               />
            </div>
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-2">SMTP Port</label>
               <input 
                 type="number"
                 value={siteSettings.smtpPort || 587} 
                 onChange={e => setSiteSettings({...siteSettings, smtpPort: parseInt(e.target.value)})}
                 className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
               />
            </div>
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-2">Username</label>
               <input 
                 value={siteSettings.smtpUser || ''} 
                 onChange={e => setSiteSettings({...siteSettings, smtpUser: e.target.value})}
                 className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
               />
            </div>
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
               <input 
                 type="password"
                 value={siteSettings.smtpPassword || ''} 
                 onChange={e => setSiteSettings({...siteSettings, smtpPassword: e.target.value})}
                 className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black" 
               />
            </div>
            <div>
               <label className="block text-sm font-medium text-slate-700 mb-2">Encryption</label>
               <select 
                 value={siteSettings.smtpEncryption || 'TLS'}
                 onChange={e => setSiteSettings({...siteSettings, smtpEncryption: e.target.value})}
                 className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
               >
                 <option value="TLS">TLS</option>
                 <option value="SSL">SSL</option>
                 <option value="None">None</option>
               </select>
            </div>
         </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
         <h3 className="font-bold text-lg mb-4 text-slate-800">Payment Gateway</h3>
         <div className="flex gap-4">
            <button 
              onClick={() => setSiteSettings({...siteSettings, paymentGateway: 'Stripe'})}
              className={`flex-1 p-4 border-2 rounded-xl text-center font-bold ${siteSettings.paymentGateway === 'Stripe' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-500'}`}
            >
              Stripe
            </button>
            <button 
              onClick={() => setSiteSettings({...siteSettings, paymentGateway: 'PayPal'})}
              className={`flex-1 p-4 border-2 rounded-xl text-center font-bold ${siteSettings.paymentGateway === 'PayPal' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-500'}`}
            >
              PayPal
            </button>
         </div>
      </div>
    </div>
  );
};

export default SiteSettings;
