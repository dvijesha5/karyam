import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layout, CheckSquare, Clock, Zap, Users, ArrowRight } from 'lucide-react';
import projectManagementImg from '../assets/project-management.png';

const Landing = () => {
  const [email, setEmail] = useState('');
  const [activeTab, setActiveTab] = useState('inbox');
  const navigate = useNavigate();

  const handleSignupRedirect = (e) => {
    e.preventDefault();
    navigate('/signup', { state: { email } });
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-teal-600 via-slate-900 to-slate-950 text-white relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/40 via-transparent to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 lg:pr-12 text-center lg:text-left mb-12 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight tracking-tight">
              Capture, organize, and tackle your to-dos from anywhere.
            </h1>
            <p className="text-lg md:text-xl text-emerald-100 mb-10 max-w-2xl mx-auto lg:mx-0">
              Karyam makes it easy for your team to get work done. No matter the project, workflow, or type of team, Karyam can help keep things organized.
            </p>
            <form onSubmit={handleSignupRedirect} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start max-w-md mx-auto lg:mx-0">
              <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-6 py-4 rounded-md text-gray-900 w-full sm:w-2/3 focus:outline-none focus:ring-2 focus:ring-teal-400 font-medium"
              />
              <button 
                type="submit" 
                className="bg-teal-600 hover:bg-teal-700 transition-colors text-white px-8 py-4 rounded-md font-bold text-center sm:w-auto whitespace-nowrap shadow-lg shadow-teal-500/30"
              >
                Sign up - it's free!
              </button>
            </form>
          </div>
          <div className="lg:w-1/2 relative transform hover:scale-[1.02] transition-transform duration-500">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20 shadow-2xl">
              <img 
                src={projectManagementImg} 
                alt="Project Management Hexagons" 
                className="rounded-xl w-full h-auto shadow-sm object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Interactive Tabs */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-slate-800">Your productivity powerhouse</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Stay organized and efficient with Inbox, Boards, and Planner. Every to-do, idea, or responsibility—no matter how small—finds its place, keeping you at the top of your game.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left Side: Tabs */}
            <div className="lg:w-1/3 flex flex-col gap-2">
              <div 
                onClick={() => setActiveTab('inbox')}
                className={`p-6 cursor-pointer rounded-r-xl transition-all duration-300 border-l-4 ${activeTab === 'inbox' ? 'bg-white shadow-xl border-cyan-400' : 'border-transparent hover:bg-slate-50'}`}
              >
                <h3 className="text-xl font-bold mb-3 text-slate-800">Inbox</h3>
                <p className="text-slate-600 leading-relaxed">
                  When it's on your mind, it goes in your Inbox. Capture your to-dos from anywhere, anytime.
                </p>
              </div>

              <div 
                onClick={() => setActiveTab('boards')}
                className={`p-6 cursor-pointer rounded-r-xl transition-all duration-300 border-l-4 ${activeTab === 'boards' ? 'bg-white shadow-xl border-cyan-400' : 'border-transparent hover:bg-slate-50'}`}
              >
                <h3 className="text-xl font-bold mb-3 text-slate-800">Boards</h3>
                <p className="text-slate-600 leading-relaxed">
                  Your to-do list may be long, but it can be manageable! Keep tabs on everything from "to-dos to tackle" to "mission accomplished!"
                </p>
              </div>

              <div 
                onClick={() => setActiveTab('planner')}
                className={`p-6 cursor-pointer rounded-r-xl transition-all duration-300 border-l-4 ${activeTab === 'planner' ? 'bg-white shadow-xl border-cyan-400' : 'border-transparent hover:bg-slate-50'}`}
              >
                <h3 className="text-xl font-bold mb-3 text-slate-800">Planner</h3>
                <p className="text-slate-600 leading-relaxed">
                  Drag, drop, get it done. Snap your top tasks into your calendar and make time for what truly matters.
                </p>
              </div>
            </div>

            {/* Right Side: Image Displays */}
            <div className="lg:w-2/3 w-full">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-slate-100 aspect-[4/3] sm:aspect-[16/9]">
                
                {/* Inbox Image */}
                <img 
                  src="https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=1200&auto=format&fit=crop" 
                  alt="Inbox features"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${activeTab === 'inbox' ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                />
                
                {/* Boards Image */}
                <img 
                  src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=1200&auto=format&fit=crop" 
                  alt="Boards features"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${activeTab === 'boards' ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                />

                {/* Planner Image */}
                <img 
                  src="https://images.unsplash.com/photo-1506784951279-d9fc34db5def?q=80&w=1200&auto=format&fit=crop" 
                  alt="Planner features"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${activeTab === 'planner' ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                />

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Free Tools Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Left Content */}
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tight">
                Free project management tools for every team.
              </h2>
              <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-lg">
                Everything you need to organize world-class projects. Easily, quickly and directly in your browser.
              </p>
              <Link 
                to="/signup" 
                className="inline-block bg-teal-600 hover:bg-teal-700 transition-colors text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg shadow-teal-600/30"
              >
                Get started — it's free →
              </Link>
            </div>

            {/* Right Content / Image with Floating Elements */}
            <div className="lg:w-1/2 relative w-full aspect-[4/3] sm:aspect-square md:aspect-[4/3] lg:aspect-[5/4] max-w-2xl mx-auto lg:mx-0 shrink-0">
              {/* Blue backdrop block */}
              <div className="absolute inset-0 bg-teal-500 rounded-[2.5rem] overflow-hidden transform transition-transform hover:scale-[1.01] duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop" 
                  alt="Team Collaborating"
                  className="absolute inset-0 w-full h-full object-cover opacity-90 mix-blend-overlay"
                />
                <img 
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=1000&auto=format&fit=crop" 
                  alt="Smiling Professional"
                  className="absolute bottom-0 right-0 w-[85%] h-[90%] object-cover object-top rounded-tl-3xl shadow-2xl"
                />
              </div>

              {/* Floating Vertical Menu */}
              <div className="absolute top-12 left-0 md:-left-8 bg-white/95 backdrop-blur rounded-2xl shadow-xl p-4 w-56 transform -rotate-2 hover:rotate-0 transition-transform duration-500 border border-slate-100">
                <div className="flex flex-col gap-1">
                  <Link to="/tools/sprint-planner" className="flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors group">
                     <span className="text-xl group-hover:scale-110 transition-transform">🚀</span>
                     <span className="text-slate-700 font-medium text-sm group-hover:text-teal-600 transition-colors">Sprint Planner</span>
                  </Link>
                  <Link to="/tools/agile-workflows" className="flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors group">
                     <span className="text-xl group-hover:scale-110 transition-transform">🔥</span>
                     <span className="text-slate-700 font-medium text-sm group-hover:text-teal-600 transition-colors">Agile Workflows</span>
                  </Link>
                  <Link to="/tools/project-charter" className="flex items-center gap-3 px-3 py-2.5 bg-slate-50 rounded-lg cursor-pointer shadow-sm border border-slate-100 transition-colors group">
                     <span className="text-xl group-hover:scale-110 transition-transform">📊</span>
                     <span className="text-slate-900 font-semibold text-sm group-hover:text-teal-600 transition-colors">Project Charter</span>
                  </Link>
                  <Link to="/tools/resource-hub" className="flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors group">
                     <span className="text-xl group-hover:scale-110 transition-transform">💪</span>
                     <span className="text-slate-700 font-medium text-sm group-hover:text-teal-600 transition-colors">Resource Hub</span>
                  </Link>
                  <Link to="/tools/auto-assignment" className="flex items-center gap-3 px-3 py-2.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors group">
                     <span className="text-xl group-hover:scale-110 transition-transform">✨</span>
                     <span className="text-slate-700 font-medium text-sm group-hover:text-teal-600 transition-colors">Auto-Assignment</span>
                  </Link>
                </div>
              </div>

              {/* Floating Bottom Pills */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 md:px-0 z-20">
                <div className="bg-white rounded-full px-6 py-3 shadow-xl flex items-center gap-2 border border-slate-100 transform hover:-translate-y-1 transition-transform cursor-default whitespace-nowrap">
                   <div className="w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center">
                     <CheckSquare className="w-3 h-3 text-white" />
                   </div>
                   <span className="text-slate-700 font-medium text-sm">Timeline Creator</span>
                </div>
                <div className="bg-white rounded-full px-6 py-3 shadow-xl flex items-center gap-2 border border-slate-100 transform hover:-translate-y-1 transition-transform cursor-default whitespace-nowrap">
                   <div className="w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center">
                     <CheckSquare className="w-3 h-3 text-white" />
                   </div>
                   <span className="text-slate-700 font-medium text-sm">Meeting Minutes</span>
                </div>
              </div>
              
              {/* Floating Icon Top Right */}
              <div className="absolute top-8 right-8 w-12 h-12 bg-white rounded-xl shadow-xl flex items-center justify-center transform rotate-6 hover:scale-110 transition-transform">
                <span className="text-2xl">🎯</span>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Testimonials or Stat Banner */}
      <section className="bg-slate-50 border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-2/3 text-xl md:text-2xl font-medium leading-relaxed text-slate-700 italic">
              "Whether someone is in the office, working from home, or working on-site with a client, everyone can share context and information through Karyam."
            </div>
            <div className="md:w-1/3 flex items-center gap-4 border-l-4 border-teal-300 pl-6">
              <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-xl">
                SM
              </div>
              <div>
                <div className="font-bold text-slate-800">Sumeet Moghe</div>
                <div className="text-slate-500">Product Manager</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8 text-slate-800">Ready to boost your team's productivity?</h2>
          <p className="text-xl text-slate-600 mb-10">Join a community of users who are using Karyam to get more done.</p>
          <Link 
            to="/signup" 
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 transition-colors text-white px-8 py-4 rounded-md font-bold text-lg shadow-xl shadow-teal-600/20"
          >
            Get started for free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">About Karyam</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">What's behind the boards</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Jobs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">Features</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-white transition-colors">Views</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Automation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Power-Ups</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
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

export default Landing;
