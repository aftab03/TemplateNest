
import React from 'react';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';

const Blog: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: 'Top 10 React Trends for 2024',
      excerpt: 'Discover the latest features in React 19 and how they will change the way we build web applications.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
      category: 'Development',
      author: 'Michael Chen',
      date: 'Mar 15, 2024',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Optimizing Web Performance with Tailwind CSS',
      excerpt: 'Learn how to use Tailwind JIT compiler to reduce your bundle size and improve load times significantly.',
      image: 'https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80',
      category: 'Design',
      author: 'Sarah Wilson',
      date: 'Mar 10, 2024',
      readTime: '4 min read'
    },
    {
      id: 3,
      title: 'Why You Need a Custom Dashboard for Your SaaS',
      excerpt: 'A deep dive into the benefits of building a bespoke admin panel versus using off-the-shelf solutions.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      category: 'Business',
      author: 'Alex Johnson',
      date: 'Mar 05, 2024',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'The Ultimate Guide to E-Commerce SEO',
      excerpt: 'Strategies to rank higher on Google and drive organic traffic to your online store.',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
      category: 'Marketing',
      author: 'Emily Davis',
      date: 'Feb 28, 2024',
      readTime: '8 min read'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-10 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">The TemplateNest Blog</h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Insights, tutorials, and news from the world of web development and design.
          </p>
        </div>

        {/* Featured Post */}
        <div className="mb-12">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row group cursor-pointer hover:shadow-lg transition-shadow">
            <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80" 
                alt="Featured" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Featured</span>
                <span className="text-slate-400 text-sm">Mar 20, 2024</span>
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">
                Building Scalable Applications with Next.js 14
              </h2>
              <p className="text-slate-600 mb-6 line-clamp-3">
                Next.js 14 introduces Server Actions and Partial Prerendering. In this comprehensive guide, we explore how these features streamline full-stack development and improve user experience.
              </p>
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                  <User size={16} /> Alex Johnson
                </div>
                <span className="flex items-center gap-1 text-indigo-600 font-bold hover:gap-2 transition-all">
                  Read Article <ArrowRight size={16} />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {['All', 'Development', 'Design', 'Business', 'Marketing', 'Tutorials'].map((cat, idx) => (
            <button 
              key={idx}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                idx === 0 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow group flex flex-col">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold text-slate-800">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-3">
                  <Calendar size={12} /> {post.date}
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <User size={14} /> {post.author}
                  </div>
                  <Tag size={14} className="text-slate-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;