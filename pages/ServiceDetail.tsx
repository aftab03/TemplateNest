
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Code, Server, Smartphone, Search, Database, ShieldCheck, Check, ArrowLeft, MessageSquare, Star, HelpCircle } from 'lucide-react';

const ServiceDetail: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const services: any = {
    'custom-development': {
      title: 'Custom Development',
      subtitle: 'Tailored Solutions for Unique Business Needs',
      icon: Code,
      description: 'While our templates are a great starting point, sometimes you need something completely unique. Our expert team of developers can build custom applications from the ground up or heavily modify existing templates to fit your exact specifications.',
      features: [
        'Custom React/Vue Components',
        'Complex API Integrations',
        'Legacy Code Migration',
        'Performance Optimization',
        'Scalable Architecture Design',
        'Real-time Data Processing'
      ],
      benefits: [
        { title: 'Perfect Fit', desc: 'Software that molds to your business processes, not the other way around.' },
        { title: 'Scalability', desc: 'Built to grow with your user base without performance degradation.' },
        { title: 'Ownership', desc: 'You own the code. No vendor lock-in or recurring licensing fees.' }
      ],
      faqs: [
        { q: 'How long does a custom project take?', a: ' timelines vary based on complexity, but typically range from 4 to 12 weeks.' },
        { q: 'Do you offer maintenance?', a: 'Yes, we offer ongoing support and maintenance packages post-launch.' }
      ]
    },
    'managed-hosting': {
      title: 'Managed Hosting',
      subtitle: 'High-Performance Cloud Infrastructure',
      icon: Server,
      description: 'Stop worrying about server uptime, security patches, and scaling issues. Our managed hosting solution provides a rock-solid foundation for your web application, optimized specifically for the technologies we use.',
      features: [
        '99.9% Uptime Guarantee',
        'Automated Daily Backups',
        'Global CDN Integration',
        'Free SSL Certificates',
        'DDoS Protection',
        '24/7 Server Monitoring'
      ],
      benefits: [
        { title: 'Speed', desc: 'Servers tuned specifically for React and Node.js applications.' },
        { title: 'Peace of Mind', desc: 'We handle the technical details so you can focus on your business.' },
        { title: 'Security', desc: 'Enterprise-grade firewalls and regular security scans included.' }
      ],
      faqs: [
        { q: 'Can I upgrade my plan later?', a: 'Absolutely. Scaling resources up or down is seamless.' },
        { q: 'Where are your servers located?', a: 'We use a global network with data centers in US, EU, and Asia.' }
      ]
    },
    'mobile-app-conversion': {
      title: 'Mobile App Conversion',
      subtitle: 'Turn Your Website into a Native App',
      icon: Smartphone,
      description: 'Expand your reach to the App Store and Google Play. We use cross-platform technologies like React Native and Flutter to convert your existing web application into a fully functional mobile app.',
      features: [
        'iOS & Android Support',
        'Push Notifications',
        'Offline Functionality',
        'App Store Submission',
        'Native Device Features (Camera, GPS)',
        'Biometric Authentication'
      ],
      benefits: [
        { title: 'Market Reach', desc: 'Tap into the massive mobile app user base.' },
        { title: 'Cost Effective', desc: 'Share code between web and mobile to reduce development costs.' },
        { title: 'Engagement', desc: 'Push notifications drive higher user retention.' }
      ],
      faqs: [
        { q: 'Will it work on both iPhone and Android?', a: 'Yes, we build cross-platform apps that work on both.' },
        { q: 'Do you handle the App Store approval process?', a: 'Yes, we manage the entire submission and review process.' }
      ]
    },
    'seo-marketing': {
      title: 'SEO & Marketing',
      subtitle: 'Drive Traffic and Convert Leads',
      icon: Search,
      description: 'A great website is useless if no one can find it. Our technical SEO and marketing services ensure your platform ranks high on search engines and converts visitors into customers.',
      features: [
        'Technical SEO Audit',
        'Keyword Strategy',
        'Meta Tag Optimization',
        'Core Web Vitals Improvement',
        'Analytics & Conversion Tracking',
        'Content Strategy'
      ],
      benefits: [
        { title: 'Visibility', desc: 'Rank for keywords that matter to your business.' },
        { title: 'Performance', desc: 'Faster sites rank better. We optimize for speed.' },
        { title: 'Data Driven', desc: 'Decisions based on real user data and analytics.' }
      ],
      faqs: [
        { q: 'How long until I see results?', a: 'SEO is a long-term strategy, but improvements often show within 3-6 months.' },
        { q: 'Do you write content?', a: 'We can provide content outlines and strategy, or partner with copywriters.' }
      ]
    },
    'backend-solutions': {
      title: 'Backend Solutions',
      subtitle: 'Robust Architectures for Complex Data',
      icon: Database,
      description: 'Power your frontend with a secure, scalable backend. We design database schemas, API architectures, and authentication systems that handle complex business logic efficiently.',
      features: [
        'Node.js / Python / Go',
        'Database Design (SQL & NoSQL)',
        'REST & GraphQL APIs',
        'Microservices Architecture',
        'Authentication (OAuth, JWT)',
        'Cloud Functions'
      ],
      benefits: [
        { title: 'Reliability', desc: 'Systems built to handle high concurrency and data integrity.' },
        { title: 'Integration', desc: 'Connect seamlessy with third-party services and legacy systems.' },
        { title: 'Security', desc: 'Best practices for data protection and access control.' }
      ],
      faqs: [
        { q: 'Which database do you recommend?', a: 'It depends on your data structure. We use PostgreSQL, MongoDB, and Redis.' },
        { q: 'Can you fix my existing slow API?', a: 'Yes, we offer performance refactoring services.' }
      ]
    },
    'security-audits': {
      title: 'Security Audits',
      subtitle: 'Protect Your Business and Users',
      icon: ShieldCheck,
      description: 'Security is not an afterthought. We perform comprehensive audits of your web applications to identify vulnerabilities and implement industry-standard protection measures.',
      features: [
        'Vulnerability Scanning',
        'Penetration Testing',
        'Code Security Review',
        'GDPR & CCPA Compliance',
        'Infrastructure Hardening',
        'Incident Response Planning'
      ],
      benefits: [
        { title: 'Risk Reduction', desc: 'Identify and patch holes before attackers find them.' },
        { title: 'Compliance', desc: 'Meet regulatory requirements for data privacy.' },
        { title: 'Trust', desc: 'Show your customers that you take their data safety seriously.' }
      ],
      faqs: [
        { q: 'How often should we audit?', a: 'We recommend at least once a year or after major updates.' },
        { q: 'Do you provide a certification?', a: 'We provide a detailed report and a letter of attestation upon remediation.' }
      ]
    }
  };

  const service = services[slug || ''];

  if (!service) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Service Not Found</h1>
          <Link to="/services" className="text-indigo-600 hover:underline">Back to Services</Link>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-slate-50 pt-10 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <button 
          onClick={() => navigate('/services')} 
          className="flex items-center text-slate-500 hover:text-indigo-600 mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Services
        </button>

        {/* Hero */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-12">
          <div className="bg-indigo-900 text-white p-12 md:p-20 relative overflow-hidden">
            <div className="relative z-10 max-w-3xl">
              <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 text-white">
                <Icon size={32} />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
              <p className="text-xl text-indigo-200">{service.subtitle}</p>
            </div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
          </div>
          
          <div className="p-8 md:p-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Overview</h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">{service.description}</p>
            
            <h3 className="text-xl font-bold text-slate-900 mb-6">Key Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {service.features.map((feature: string, idx: number) => (
                <div key={idx} className="flex items-center gap-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="bg-green-100 p-1.5 rounded-full text-green-600 flex-shrink-0">
                    <Check size={14} />
                  </div>
                  <span className="text-slate-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {service.benefits.map((benefit: any, idx: number) => (
                <div key={idx} className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                  <Star className="text-indigo-600 mb-4" size={24} />
                  <h4 className="font-bold text-slate-900 mb-2">{benefit.title}</h4>
                  <p className="text-sm text-slate-600">{benefit.desc}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-12">
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <HelpCircle className="text-slate-400" /> Frequently Asked Questions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {service.faqs.map((faq: any, idx: number) => (
                  <div key={idx}>
                    <h4 className="font-bold text-slate-800 mb-2">{faq.q}</h4>
                    <p className="text-slate-600 text-sm">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-slate-900 rounded-2xl p-12 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Interested in {service.title}?</h2>
            <p className="text-indigo-200 mb-8 max-w-xl mx-auto">
              Let's discuss how we can help you achieve your goals with our professional services.
            </p>
            <button 
              onClick={() => navigate('/contact')}
              className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-700 transition flex items-center gap-2 mx-auto"
            >
              <MessageSquare size={18} /> Get a Quote
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
