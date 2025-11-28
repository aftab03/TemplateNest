
import React from 'react';
import { Users, Globe, Award, Heart } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { label: 'Happy Customers', value: '12,000+', icon: Users },
    { label: 'Templates Created', value: '500+', icon: Globe },
    { label: 'Awards Won', value: '15', icon: Award },
    { label: 'Years Experience', value: '8+', icon: Heart },
  ];

  const team = [
    { name: 'Alex Johnson', role: 'CEO & Founder', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop' },
    { name: 'Sarah Wilson', role: 'Head of Design', image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop' },
    { name: 'Michael Chen', role: 'Lead Developer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
    { name: 'Emily Davis', role: 'Customer Success', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <div className="bg-indigo-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Empowering Creators to Build Better Webs</h1>
          <p className="text-indigo-200 text-xl leading-relaxed">
            At TemplateNest, we believe that great design should be accessible to everyone. 
            We bridge the gap between stunning aesthetics and clean, performant code.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl shadow-lg border border-slate-100 text-center hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
                <stat.icon size={24} />
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
              <div className="text-slate-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
            <div className="space-y-4 text-slate-600 leading-relaxed">
              <p>
                Founded in 2024, TemplateNest started with a simple idea: developers spend too much time reinveting the wheel. 
                Why build a dashboard from scratch when you can start with a polished, production-ready codebase?
              </p>
              <p>
                We curate high-quality templates for React, Vue, and Tailwind CSS that strictly follow best practices. 
                Every template goes through a rigorous code review process to ensure performance, accessibility, and scalability.
              </p>
              <p>
                Whether you are a solo freelancer, a startup founder, or an enterprise team, our tools are designed to accelerate your workflow.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-600 rounded-2xl transform rotate-3 opacity-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80" 
              alt="Team working" 
              className="rounded-2xl shadow-xl relative z-10 w-full"
            />
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white py-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Meet the Team</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              The talented individuals working behind the scenes to bring you the best web resources.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="group text-center">
                <div className="mb-4 relative inline-block">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-slate-100 group-hover:border-indigo-100 transition-colors">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                <p className="text-indigo-600 text-sm font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;