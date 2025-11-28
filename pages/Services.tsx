
import React from 'react';
import { Code, Server, Smartphone, Search, Database, ShieldCheck, Check, ArrowRight, Layout, Mail, Video } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Services: React.FC = () => {
  const navigate = useNavigate();

  const services = [
    {
      slug: 'custom-development',
      title: 'Custom Development',
      description: 'Need more than just a template? Our team can customize any template to your exact specifications or build a unique solution from scratch.',
      icon: Code,
      features: ['Custom React/Vue Components', 'API Integration', 'Performance Optimization', 'Legacy Code Migration']
    },
    {
      slug: 'managed-hosting',
      title: 'Managed Hosting',
      description: 'Forget about server management. We provide high-performance, secure hosting optimized specifically for our templates.',
      icon: Server,
      features: ['99.9% Uptime Guarantee', 'Automated Daily Backups', 'Global CDN', 'SSL Certificates Included']
    },
    {
      slug: 'mobile-app-conversion',
      title: 'Mobile App Conversion',
      description: 'Turn your web application into a native mobile experience for iOS and Android using cross-platform technologies.',
      icon: Smartphone,
      features: ['React Native / Flutter', 'App Store Submission', 'Push Notifications', 'Offline Functionality']
    },
    {
      slug: 'seo-marketing',
      title: 'SEO & Marketing',
      description: 'Ensure your website gets seen. We implement technical SEO best practices to help you rank higher on search engines.',
      icon: Search,
      features: ['Keyword Analysis', 'Meta Tag Optimization', 'Site Speed Improvement', 'Analytics Setup']
    },
    {
      slug: 'backend-solutions',
      title: 'Backend Solutions',
      description: 'Robust server-side logic and database design to power your applications securely and efficiently.',
      icon: Database,
      features: ['Node.js / Python', 'Database Architecture', 'Authentication Systems', 'Cloud Functions']
    },
    {
      slug: 'security-audits',
      title: 'Security Audits',
      description: 'Protect your data and your users. We perform comprehensive security scans and implement industry-standard protection.',
      icon: ShieldCheck,
      features: ['Vulnerability Scanning', 'Penetration Testing', 'GDPR Compliance', 'Code Review']
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Services & Solutions</h1>
          <p className="text-slate-300 text-xl leading-relaxed">
            Beyond templates, we offer full-cycle web development services to help your business grow.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-lg transition-all group flex flex-col h-full">
              <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-500 mb-6 min-h-[80px]">
                {service.description}
              </p>
              <ul className="space-y-3 mb-8 flex-1">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-2 text-sm text-slate-700">
                    <Check size={16} className="text-green-500 flex-shrink-0" /> {feature}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => navigate(`/services/${service.slug}`)}
                className="w-full py-3 border border-slate-200 rounded-lg text-indigo-600 font-bold hover:bg-indigo-50 transition flex items-center justify-center gap-2"
              >
                Learn More <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How We Work</h2>
            <p className="text-slate-500">Our streamlined process ensures transparency and quality delivery.</p>
          </div>

          <div className="relative cursor-pointer group" onClick={() => navigate('/how-it-works')}>
            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -z-10 hidden md:block"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Consultation', desc: 'We discuss your requirements and business goals.' },
                { step: '02', title: 'Strategy', desc: 'We plan the architecture and design roadmap.' },
                { step: '03', title: 'Development', desc: 'Our experts build your solution with clean code.' },
                { step: '04', title: 'Launch', desc: 'We deploy your site and provide ongoing support.' }
              ].map((item, idx) => (
                <div key={idx} className="text-center bg-slate-50 md:bg-white p-6 rounded-xl border border-transparent md:group-hover:border-indigo-100 transition-all">
                  <div className="w-16 h-16 bg-indigo-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg border-4 border-white transition-transform md:group-hover:scale-110">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
               <span className="text-indigo-600 font-bold hover:underline flex items-center justify-center gap-2">
                 View Detailed Process <ArrowRight size={16} />
               </span>
            </div>
          </div>
        </div>

        {/* Hire Experts Section */}
        <div className="mt-24 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full font-bold text-sm mb-6 w-fit">
                <Code size={16} /> Expert Development Team
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Hire top notch React & UI/UX specialists from ThemeWagon
              </h2>
              <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                Need help with custom development? We can help you with software engineers experienced in Backend and front-end development.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                We have a team of experienced React JS, TypeScript, Next JS, Node JS, MongoDB, MySQL, PostgreSQL, AWS engineers & more. Also, you can hire our expert UI/UX designer.
              </p>
              
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 mb-8">
                <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Mail size={18} className="text-indigo-600" /> Get a Free Quote
                </h4>
                <p className="text-slate-500 text-sm mb-4">Email us your requirements and we'll get back to you within 24 hours.</p>
                <a href="mailto:info@templatehub.com" className="text-indigo-600 font-bold text-lg hover:underline">
                  info@templatehub.com
                </a>
              </div>

              <button 
                onClick={() => navigate('/contact')}
                className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition self-start"
              >
                Contact Sales
              </button>
            </div>
            <div className="bg-slate-100 relative h-full min-h-[400px]">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/6hsZx-rSIBY" 
                title="Inside Technext: Meet Our Office at Dhaka" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin" 
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 bg-indigo-600 rounded-2xl p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-6">Ready to start your project?</h2>
            <p className="text-indigo-100 text-lg mb-8 max-w-2xl mx-auto">
              Whether you need a simple customization or a complex enterprise application, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/contact')}
                className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-bold hover:bg-indigo-50 transition"
              >
                Contact Us
              </button>
              <button 
                onClick={() => navigate('/')}
                className="bg-indigo-700 text-white border border-indigo-500 px-8 py-3 rounded-xl font-bold hover:bg-indigo-800 transition"
              >
                Browse Templates
              </button>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default Services;
