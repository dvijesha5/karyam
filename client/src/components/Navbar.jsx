import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, LogOut, CheckCircle2, LogIn, Send, RefreshCcw, Search, LineChart, Sparkles, Users, MessageSquare, Bot, Megaphone, LayoutTemplate, Code2, PenTool, Rocket, Globe, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 glass px-6 py-4 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-10">
        <Link to="/" className="flex items-center gap-2 text-teal-600 font-bold text-2xl tracking-tight mr-4">
          <CheckCircle2 className="w-8 h-8 text-teal-600" />
          Karyam
        </Link>
        {user ? (
          <div className="hidden lg:flex items-center gap-2 text-slate-600 font-medium font-sans">
            <Link to="/dashboard" className="px-4 py-2 hover:bg-slate-50 hover:text-teal-600 rounded-lg transition-colors bg-teal-50/50 text-teal-600">Dashboard</Link>
            <Link to="/dashboard" className="px-4 py-2 hover:bg-slate-50 hover:text-teal-600 rounded-lg transition-colors">Boards</Link>
            <div className="px-4 py-2 hover:bg-slate-50 hover:text-teal-600 rounded-lg transition-colors cursor-pointer">Teams</div>
            <div className="px-4 py-2 hover:bg-slate-50 hover:text-teal-600 rounded-lg transition-colors cursor-pointer">Activity</div>
            <div className="px-4 py-2 hover:bg-slate-50 hover:text-teal-600 rounded-lg transition-colors cursor-pointer">Settings</div>
          </div>
        ) : (
          <div className="hidden lg:flex items-center gap-8 text-slate-800 font-medium font-sans">
          
          {/* Product Dropdown */}
          <div className="group relative py-4">
            <div className="flex items-center gap-1 cursor-pointer hover:text-teal-600 transition-colors">
              Product <span className="text-xs transition-transform group-hover:rotate-180">▼</span>
            </div>
            
            {/* Mega Menu */}
            <div className="absolute top-full left-0 w-[700px] bg-white rounded-xl shadow-2xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border border-slate-100 grid grid-cols-2 gap-x-8 gap-y-6">
              
              <div className="flex items-start gap-4 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                <Send className="w-6 h-6 text-slate-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Publish</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Schedule, preview & recycle posts, social calendar, bulk schedule</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                <RefreshCcw className="w-6 h-6 text-slate-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Automate</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">True automation, auto post from RSS, auto replies, handle reviews</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                <Search className="w-6 h-6 text-slate-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Curate</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Discover & share content, advanced filtering, write with AI</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                <LineChart className="w-6 h-6 text-slate-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Analyze</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Top posts, post insights, follower insights</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                <Sparkles className="w-6 h-6 text-slate-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Generate</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">X posts, LinkedIn posts, Instagram captions, Short posts</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                <Users className="w-6 h-6 text-slate-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Collaborate</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Manage teams & multiple brands, post approvals & conversations</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                <MessageSquare className="w-6 h-6 text-slate-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Respond</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Messages, comments, reviews, and mentions</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                <Bot className="w-6 h-6 text-slate-600 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">AI Assistant</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">AI assistant to simplify social media tasks</p>
                </div>
              </div>

            </div>
          </div>
          
          <div className="cursor-pointer hover:text-teal-600 transition-colors">
            Pricing
          </div>
          {/* Solutions Dropdown */}
          <div className="group relative py-4">
            <div className="flex items-center gap-1 cursor-pointer hover:text-teal-600 transition-colors">
              Solutions <span className="text-xs transition-transform group-hover:rotate-180">▼</span>
            </div>
            
            {/* Solutions Mega Menu */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 w-[900px] bg-white rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 border border-slate-100 flex overflow-hidden">
              
              {/* Left Side: Teams */}
              <div className="w-2/3 p-8">
                <h3 className="text-slate-800 font-bold mb-6 text-sm uppercase tracking-wide">Take a page out of these pre-built playbooks designed for all teams</h3>
                
                <div className="grid grid-cols-2 gap-x-8 gap-y-6 mb-6">
                  <div className="group/item flex items-start flex-col gap-2 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-200">
                    <div className="flex items-center gap-2">
                       <Megaphone className="w-5 h-5 text-slate-500" />
                       <h4 className="font-semibold text-slate-800">Marketing teams</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">Whether launching a new product, campaign, or creating content, Karyam helps marketing teams succeed.</p>
                  </div>

                  <div className="group/item flex items-start flex-col gap-2 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-200">
                    <div className="flex items-center gap-2">
                       <LayoutTemplate className="w-5 h-5 text-slate-500" />
                       <h4 className="font-semibold text-slate-800">Product management</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">Use Karyam's management boards and roadmap features to simplify complex projects and processes.</p>
                  </div>

                  <div className="group/item flex items-start flex-col gap-2 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-200">
                    <div className="flex items-center gap-2">
                       <Code2 className="w-5 h-5 text-slate-500" />
                       <h4 className="font-semibold text-slate-800">Engineering teams</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">Ship more code, faster, and give your developers the freedom to be more agile with Karyam.</p>
                  </div>

                  <div className="group/item flex items-start flex-col gap-2 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-200">
                    <div className="flex items-center gap-2">
                       <PenTool className="w-5 h-5 text-slate-500" />
                       <h4 className="font-semibold text-slate-800">Design teams</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">Empower your design teams by using Karyam to streamline creative requests and promote fluid collaboration.</p>
                  </div>

                  <div className="group/item flex items-start flex-col gap-2 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-200">
                    <div className="flex items-center gap-2">
                       <Rocket className="w-5 h-5 text-slate-500" />
                       <h4 className="font-semibold text-slate-800">Startups</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">From hitting revenue goals to managing workflows, small businesses thrive with Karyam.</p>
                  </div>

                  <div className="group/item flex items-start flex-col gap-2 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer border border-transparent hover:border-slate-200">
                    <div className="flex items-center gap-2">
                       <Globe className="w-5 h-5 text-slate-500" />
                       <h4 className="font-semibold text-slate-800">Remote teams</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">Keep your remote team connected and motivated, no matter where they're located around the world.</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-teal-600 font-medium cursor-pointer hover:underline text-sm px-3">
                  See all teams <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* Right Side: Use Cases */}
              <div className="w-1/3 bg-slate-50 p-8 border-l border-slate-100 flex flex-col h-full">
                <h3 className="text-slate-800 font-bold mb-6 text-sm uppercase tracking-wide">Our product in action</h3>
                
                <div className="flex flex-col gap-6 mb-8 flex-1">
                  <div className="cursor-pointer group/action">
                    <h4 className="font-semibold text-slate-800 mb-1 group-hover/action:text-teal-600 transition-colors">Use case: Task management</h4>
                    <p className="text-xs text-slate-500 font-normal leading-relaxed">Track progress of tasks in one convenient place with a visual layout that adds 'ta-da' to your to-do's.</p>
                  </div>

                  <div className="cursor-pointer group/action">
                    <h4 className="font-semibold text-slate-800 mb-1 group-hover/action:text-teal-600 transition-colors">Use case: Resource hub</h4>
                    <p className="text-xs text-slate-500 font-normal leading-relaxed">Save hours when you give teams a well-designed hub to find information easily and quickly.</p>
                  </div>

                  <div className="cursor-pointer group/action">
                    <h4 className="font-semibold text-slate-800 mb-1 group-hover/action:text-teal-600 transition-colors">Use case: Project management</h4>
                    <p className="text-xs text-slate-500 font-normal leading-relaxed">Keep projects organized, deadlines on track, and teammates aligned with Karyam.</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-teal-600 font-medium cursor-pointer hover:underline text-sm mt-auto">
                  See all use cases <ArrowRight className="w-4 h-4" />
                </div>
              </div>

            </div>
          </div>
          <div className="cursor-pointer hover:text-teal-600 transition-colors">
            Free Tools
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-teal-600 transition-colors">
            Resources <span className="text-xs">▼</span>
          </div>
        </div>
        )}
      </div>

      {user ? (
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 font-medium">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <span className="hidden sm:inline">{user.name}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-slate-600 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-6">
          <Link to="/login" className="flex items-center gap-2 text-slate-800 hover:text-teal-600 font-medium transition-colors">
            <LogIn className="w-4 h-4" /> Login
          </Link>
          <Link to="/signup" className="border border-teal-600 text-teal-600 hover:bg-teal-50 px-5 py-2 rounded font-medium transition-colors">
            Sign Up
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
