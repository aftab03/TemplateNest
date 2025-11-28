
import React from 'react';
import { ArrowLeft, MessageSquare, PenTool, Code, Rocket, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HowItWorks: React.FC = () => {
  const navigate = useNavigate();

  const steps = [
    {
      id: '01',
      title: 'Consultation & Discovery',
      icon: MessageSquare,
      desc: 'We start by listening. Whether you need a simple template customization or a complex custom build, we take the time to understand your business goals, target audience, and technical requirements.',
      details: [
        'Requirement Gathering',
        'Business Goal Analysis',
        'Technical Feasibility Assessment',
        'Budget & Timeline Estimation'
      ]
    },
    {
      id: '02',
      title: 'Strategy & Design',
      icon: PenTool,
      desc: 'Our architects and designers map out the solution. We create wireframes, select the best tech stack, and plan the development roadmap to ensure a smooth execution.',
      details: [
        'Architecture Planning',
        'UI/UX Wireframing',
        'Technology Selection',
        'Project Roadmap Creation'
      ]
    },
    {
      id: '03',
      title: 'Development & Testing',
      icon: Code,
      desc: 'This is where the magic happens. Our developers write clean, efficient code while adhering to best practices. We perform rigorous testing at every stage to ensure bug-free delivery.',
      details: [
        'Agile Development Sprints',
        'Regular Progress Updates',
        'Code Reviews & QA',
        'Security & Performance Testing'
      ]
    },
    {
      id: '04',
      title: 'Launch & Support',
      icon: Rocket,
      desc: 'We handle the deployment process to ensure a smooth launch. But our relationship does not end there—we provide ongoing support and maintenance to keep your site running perfectly.',
      details: [
        'Production Deployment',
        'Post-Launch Monitoring',
        'Training & Documentation',
        'Ongoing Maintenance'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-10 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <button 
          onClick={() => navigate('/services')} 
          className="flex items-center text-slate-500 hover:text-indigo-600 mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Services
        </button>

        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Our Process</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We follow a proven, transparent workflow designed to deliver exceptional results on time and within budget.
          </p>
        </div>

        <div className="space-y-12 relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-indigo-100 hidden md:block"></div>

          {steps.map((step, idx) => (
            <div key={idx} className="relative flex flex-col md:flex-row gap-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white shadow-sm z-10"></div>
              
              <div className="md:w-1/4 flex flex-col items-center md:items-start">
                <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-4">
                  <step.icon size={32} />
                </div>
                <span className="text-6xl font-bold text-slate-100 -mt-4 mb-2 md:mb-0 select-none">{step.id}</span>
              </div>

              <div className="md:w-3/4">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-600 mb-6 text-lg leading-relaxed">
                  {step.desc}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {step.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 px-3 py-2 rounded-lg">
                      <CheckCircle size={14} className="text-green-500 flex-shrink-0" />
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button 
            onClick={() => navigate('/contact')}
            className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:-translate-y-1"
          >
            Start Your Project
          </button>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
