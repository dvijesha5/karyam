import React, { useState } from 'react';
import { useParams, Link, useNavigate, Navigate } from 'react-router-dom';
import { Layout, CheckSquare, Zap, ArrowRight, ArrowLeft } from 'lucide-react';

const TOOLS_DATA = {
  'sprint-planner': {
    title: 'Sprint Planner',
    icon: '🚀',
    tagline: 'Plan smarter, ship faster.',
    description: 'Transform your scattered backlog into actionable sprint cycles. Our Sprint Planner helps your team estimate effort, allocate resources, and hit deliverable targets with absolute precision.',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1200&auto=format&fit=crop',
    color: 'from-teal-600 to-emerald-700'
  },
  'agile-workflows': {
    title: 'Agile Workflows',
    icon: '🔥',
    tagline: 'Adapt and conquer.',
    description: 'Bust silos and embrace flexibility. Custom agile workflows let your team visualize bottlenecks, seamlessly pivot directions, and keep the product roadmap aligned with reality.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop',
    color: 'from-orange-500 to-red-600'
  },
  'project-charter': {
    title: 'Project Charter',
    icon: '📊',
    tagline: 'Set the absolute standard.',
    description: 'Kickstart every initiative with pristine clarity. The Project Charter tool aligns stakeholders, defines scope, establishes key milestones, and acts as the north star for your entire team.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop',
    color: 'from-emerald-500 to-teal-700'
  },
  'resource-hub': {
    title: 'Resource Hub',
    icon: '💪',
    tagline: 'Single source of truth.',
    description: 'Never lose a file or link again. The Resource Hub perfectly centralizes your team\'s knowledge base, brand assets, and technical documentation so anyone can find what they need in seconds.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    color: 'from-purple-600 to-pink-700'
  },
  'auto-assignment': {
    title: 'Auto-Assignment',
    icon: '✨',
    tagline: 'AI powered allocation.',
    description: 'Stop guessing who has bandwidth. Our intelligent Auto-Assignment engine analyzes team capacity, skillsets, and historical velocity to automatically route incoming tasks to the perfect owner.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop',
    color: 'from-teal-500 to-emerald-700'
  }
};

const ToolLanding = () => {
  const { toolId } = useParams();
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleSignupRedirect = (e) => {
    e.preventDefault();
    navigate('/signup', { state: { email } });
  };

  const tool = TOOLS_DATA[toolId];

  // If URL parameter doesn't match a valid tool, redirect home
  if (!tool) {
    return <Navigate to="/" />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* Dynamic Hero Section */}
      <section className={`bg-gradient-to-br ${tool.color} text-white relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-32`}>
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/40 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-12 transition-colors font-medium">
            <ArrowLeft className="w-5 h-5" /> Back to home
          </Link>

          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 text-center lg:text-left">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 mb-8 text-3xl shadow-xl">
                {tool.icon}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight tracking-tight">
                {tool.title}
              </h1>
              <h2 className="text-2xl font-bold text-white/90 mb-4">{tool.tagline}</h2>
              <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {tool.description}
              </p>
              <form onSubmit={handleSignupRedirect} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start max-w-md mx-auto lg:mx-0">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-6 py-4 rounded-md text-gray-900 w-full sm:w-2/3 focus:outline-none focus:ring-2 focus:ring-white/50 font-medium bg-white"
                  required
                />
                <button 
                  type="submit" 
                  className="bg-slate-900 hover:bg-slate-800 transition-colors text-white px-8 py-4 rounded-md font-bold text-center sm:w-auto whitespace-nowrap shadow-xl"
                >
                  Start free trial
                </button>
              </form>
            </div>
            
            <div className="lg:w-1/2 w-full">
               <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] transform hover:-translate-y-2 transition-transform duration-500 border border-white/10">
                 <img src={tool.image} alt={tool.title} className="absolute inset-0 w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                 <div className="absolute bottom-6 left-6 right-6">
                    <div className="glass backdrop-blur-md bg-white/10 p-6 rounded-xl border border-white/20">
                      <h3 className="text-white font-bold text-lg mb-2">Enhance your productivity</h3>
                      <p className="text-white/80 text-sm">Join thousands of teams successfully using the {tool.title} module to accelerate delivery.</p>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shared Lower Content Area */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8 text-slate-800">Supercharge your entire workflow</h2>
          <p className="text-xl text-slate-600 mb-10">Karyam is more than just {tool.title}. Combine it with our full suite of free project management tools for unbeatable alignment.</p>
          <Link 
            to="/signup" 
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 transition-colors text-white px-8 py-4 rounded-md font-bold text-lg shadow-xl shadow-teal-600/20"
          >
            Create an account today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Shared Footer Area */}
      <footer className="bg-slate-900 mt-auto border-t border-slate-800 text-slate-400 py-12 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Layout className="w-5 h-5 text-teal-400" />
            <span className="font-bold text-white text-lg tracking-tight">Karyam</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <span>© 2024 Karyam</span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default ToolLanding;
