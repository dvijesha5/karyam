import React, { useContext, useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  LayoutTemplate, 
  Users, 
  Activity, 
  Settings, 
  LogOut, 
  CheckCircle2,
  ChevronUp,
  User,
  Briefcase,
  Bell,
  UserPlus,
  HelpCircle,
  Plus
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close dropdown if clicked outside of the relative container
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Boards', path: '/boards', icon: LayoutTemplate },
    { name: 'Teams', path: '/teams', icon: Users },
    { name: 'Activity', path: '/activity', icon: Activity },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-200 h-screen sticky top-0 flex flex-col font-sans shrink-0">
      
      {/* Sidebar Header / Logo */}
      <div className="p-6">
        <NavLink to="/dashboard" className="flex items-center gap-2 text-teal-400 font-bold text-xl tracking-tight">
          <CheckCircle2 className="w-7 h-7 text-teal-400" />
          Karyam
        </NavLink>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-4 space-y-1 mt-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            onClick={() => setIsProfileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium transition-all duration-200 ${
                isActive 
                  ? 'bg-teal-500/10 text-teal-400 shadow-sm' 
                  : 'text-slate-300 hover:bg-slate-700 hover:text-slate-100'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* Footer Actions with Profile Dropdown */}
      <div className="p-4 border-t border-slate-200 relative" ref={dropdownRef}>
        
        {/* The Dropdown Menu (Overlay) */}
        {isProfileOpen && (
          <div className="absolute bottom-full left-4 right-4 mb-2 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden text-sm animate-in fade-in slide-in-from-bottom-2 duration-150 z-50 origin-bottom">
            
            {/* User Info Section Header */}
            <div className="p-4 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-teal-100 border-2 border-white shadow-sm flex items-center justify-center text-teal-700 font-bold text-lg overflow-hidden shrink-0">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user?.name} className="w-full h-full object-cover" />
                  ) : (
                    user?.name?.charAt(0).toUpperCase() || 'U'
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-slate-800 truncate">{user?.name || 'User'}</span>
                  <span className="text-xs text-slate-500 truncate">{user?.email || 'user@example.com'}</span>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-teal-400 mt-0.5">Admin</span>
                </div>
              </div>
            </div>

            {/* Scrollable interior for safety on small screens */}
            <div className="max-h-[55vh] overflow-y-auto hide-scrollbar">
              
              {/* Quick Navigation Options */}
              <div className="p-2 space-y-0.5">
                <p className="px-3 py-1.5 text-[10px] font-bold text-slate-400 tracking-wider">ACCOUNT</p>
                <NavLink to="/settings" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-slate-100 transition-colors font-medium">
                  <User className="w-4 h-4" /> My Profile
                </NavLink>
                <NavLink to="/settings" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-slate-100 transition-colors font-medium">
                  <Briefcase className="w-4 h-4" /> Workspace Settings
                </NavLink>
                <NavLink to="/settings" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-slate-100 transition-colors font-medium">
                  <Bell className="w-4 h-4" /> Notifications
                </NavLink>
              </div>

              <div className="border-t border-slate-100 my-0.5 mx-2"></div>

              {/* Workspace Switcher */}
              <div className="p-2 space-y-0.5">
                <p className="px-3 py-1.5 text-[10px] font-bold text-slate-400 tracking-wider">WORKSPACES</p>
                
                <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-700 hover:text-slate-100 transition-colors font-medium">
                  <div className="flex items-center gap-2.5">
                     <div className="w-5 h-5 rounded bg-teal-100 text-teal-600 flex items-center justify-center text-xs font-bold">P</div>
                     <span className="truncate">Personal Workspace</span>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-teal-600" />
                </button>
                <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors font-medium">
                  <div className="flex items-center gap-2.5">
                     <div className="w-5 h-5 rounded bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">S</div>
                     <span className="truncate">Startup Team</span>
                  </div>
                </button>
                <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors font-medium">
                  <div className="flex items-center gap-2.5">
                     <div className="w-5 h-5 rounded bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">C</div>
                     <span className="truncate">College Project</span>
                  </div>
                </button>
                
                <button className="w-full flex items-center gap-2.5 px-3 py-2 mt-1 rounded-lg text-slate-300 hover:text-teal-300 hover:bg-slate-700 transition-colors font-semibold">
                  <Plus className="w-4 h-4" /> Create Workspace
                </button>
              </div>

              <div className="border-t border-slate-100 my-0.5 mx-2"></div>

              {/* Quick Actions */}
              <div className="p-2 space-y-0.5">
                <p className="px-3 py-1.5 text-[10px] font-bold text-slate-400 tracking-wider">ACTIONS</p>
                <NavLink to="/boards" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-slate-100 transition-colors font-medium">
                  <LayoutTemplate className="w-4 h-4" /> Create Board
                </NavLink>
                <NavLink to="/teams" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-slate-100 transition-colors font-medium">
                  <UserPlus className="w-4 h-4" /> Invite Member
                </NavLink>
                <NavLink to="/activity" onClick={() => setIsProfileOpen(false)} className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-slate-100 transition-colors font-medium">
                  <Activity className="w-4 h-4" /> View Activity
                </NavLink>
                <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-slate-100 transition-colors text-left font-medium">
                  <HelpCircle className="w-4 h-4" /> Help & Support
                </button>
              </div>

              <div className="border-t border-slate-100 my-0.5 mx-2"></div>

              {/* Logout Block */}
              <div className="p-2">
                 <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-red-500 font-bold hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
              </div>

            </div>
          </div>
        )}

        {/* Profile Card Trigger (Collapsed State) */}
        <div 
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          className={`flex items-center justify-between w-full p-2.5 rounded-xl transition-all cursor-pointer border ${
            isProfileOpen 
              ? 'bg-white border-slate-200 shadow-md ring-4 ring-teal-500/10' 
              : 'bg-transparent border-transparent hover:bg-slate-100'
          }`}
        >
           <div className="flex items-center gap-3 min-w-0">
             {/* Dynamic Avatar (Pulls from AuthContext uploaded Base64 string automatically) */}
             <div className="w-8 h-8 rounded-full bg-teal-100 border border-teal-200 flex items-center justify-center text-teal-700 font-bold text-sm overflow-hidden shrink-0">
               {user?.avatar ? (
                 <img src={user.avatar} alt={user?.name} className="w-full h-full object-cover" />
               ) : (
                 user?.name?.charAt(0).toUpperCase() || 'U'
               )}
             </div>
             {/* User Info Preview */}
             <div className="flex flex-col min-w-0">
               <span className="font-semibold text-sm truncate text-slate-800 leading-tight">{user?.name || 'User'}</span>
               <span className="text-[10px] text-slate-500 truncate leading-tight mt-0.5">{user?.email || 'user@email.com'}</span>
             </div>
           </div>
           
           {/* Expand/Collapse Chevron */}
           <ChevronUp className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${isProfileOpen ? 'rotate-180 text-teal-400' : ''}`} />
        </div>

      </div>

    </aside>
  );
};

export default Sidebar;
