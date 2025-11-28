
import React from 'react';
import { ChatbotConfig } from '../../types';
import { Bot } from 'lucide-react';

interface ChatbotSettingsProps {
  chatbotConfig: ChatbotConfig;
  setChatbotConfig: (config: ChatbotConfig) => void;
}

const ChatbotSettings: React.FC<ChatbotSettingsProps> = ({ chatbotConfig, setChatbotConfig }) => {
  return (
    <div className="max-w-2xl bg-white p-8 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <Bot className="text-indigo-600"/> AI Assistant Configuration
      </h2>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Google Gemini API Key</label>
          <input 
            type="password" 
            value={chatbotConfig.apiKey} 
            onChange={e => setChatbotConfig({...chatbotConfig, apiKey: e.target.value})}
            className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none" 
            placeholder="AIzaSy..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Model</label>
           <select 
            value={chatbotConfig.model}
            onChange={e => setChatbotConfig({...chatbotConfig, model: e.target.value})}
            className="w-full border border-slate-300 rounded-lg px-4 py-2 bg-white text-black"
           >
             <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
             <option value="gemini-pro">Gemini Pro</option>
           </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">System Instruction Prompt</label>
          <textarea 
            value={chatbotConfig.systemPrompt}
            onChange={e => setChatbotConfig({...chatbotConfig, systemPrompt: e.target.value})}
            className="w-full border border-slate-300 rounded-lg px-4 py-2 h-32 bg-white text-black focus:ring-2 focus:ring-indigo-500 outline-none"
          ></textarea>
        </div>
        <div className="flex items-center gap-2">
           <input 
             type="checkbox" 
             checked={chatbotConfig.isActive}
             onChange={e => setChatbotConfig({...chatbotConfig, isActive: e.target.checked})}
             className="w-5 h-5 text-indigo-600 rounded bg-white"
           />
           <label className="text-sm font-medium text-slate-700">Enable AI Chatbot on Site</label>
        </div>
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700">Save Configuration</button>
        </div>
      </div>
    </div>
  );
};

export default ChatbotSettings;
