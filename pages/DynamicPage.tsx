
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Page } from '../types';
import { Calendar, ArrowLeft } from 'lucide-react';

interface DynamicPageProps {
  pages: Page[];
}

const DynamicPage: React.FC<DynamicPageProps> = ({ pages }) => {
  const { slug } = useParams();
  const page = pages.find(p => p.slug === slug && p.status === 'Published');

  if (!page) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">404</h1>
          <p className="text-slate-500 mb-6">Page not found.</p>
          <Link to="/" className="text-indigo-600 hover:underline">Return Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-10 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link to="/" className="flex items-center text-slate-500 hover:text-indigo-600 mb-8 transition-colors w-fit">
          <ArrowLeft size={20} className="mr-2" /> Back to Home
        </Link>

        <div className="bg-white p-10 md:p-14 rounded-2xl shadow-sm border border-slate-200">
          <header className="mb-8 border-b border-slate-100 pb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{page.title}</h1>
            <div className="flex items-center text-sm text-slate-400">
              <Calendar size={14} className="mr-2" /> Last updated: {page.lastUpdated}
            </div>
          </header>

          <div 
            className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-indigo-600 prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: page.content }}
          />
        </div>
      </div>
    </div>
  );
};

export default DynamicPage;
