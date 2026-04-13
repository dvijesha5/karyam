import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../context/AuthContext';
import { Plus, LayoutTemplate, Trash2, Clock, Users, CheckSquare, Search, LayoutDashboard } from 'lucide-react';

const QUICK_TEMPLATES = [
  { icon: '📌', title: 'Project Management' },
  { icon: '📅', title: 'Content Calendar' },
  { icon: '🚀', title: 'Startup Planning' },
  { icon: '🧠', title: 'Brainstorming' },
  { icon: '👥', title: 'Team Tasks' },
];

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [boards, setBoards] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    try {
      const res = await api.get('/boards');
      setBoards(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    
    try {
      const res = await api.post('/boards', { title: newTitle });
      setBoards([res.data, ...boards]);
      setIsCreating(false);
      setNewTitle('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleTemplateClick = (templateTitle) => {
    setNewTitle(templateTitle);
    setIsCreating(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this workspace?')) return;
    
    try {
      await api.delete(`/boards/${id}`);
      setBoards(boards.filter(b => b._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 to-slate-100/30 flex items-center justify-center min-h-[calc(100vh-80px)]">
      <div className="animate-pulse text-teal-600 font-medium">Loading your.</div>
    </div>
  );

  return (
    <div className="flex-1 bg-gradient-to-br from-slate-50 to-slate-100/60 p-8 min-h-[calc(100vh-80px)] font-sans">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Welcome Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">
              Welcome back, {user?.name?.split(' ')[0] || 'Aas'} 👋
            </h1>
            <div className="mt-3 text-slate-500 font-medium">
              <span className="block mb-2">Here's what you can do today:</span>
              <ul className="flex flex-wrap items-center gap-4 text-sm">
                <li className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-teal-500"/> Create a new board</li>
                <li className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500"/> Invite team members</li>
                <li className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-slate-400"/> Start managing tasks</li>
              </ul>
            </div>
          </div>
          
          {!isCreating && (
            <button
              onClick={() => setIsCreating(true)}
              className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-xl shadow-lg shadow-teal-500/30 font-bold transition-all active:scale-95 transform hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5 -ml-1" />
              Create Workspace
            </button>
          )}
        </div>

        {/* Create Input Form Dropdown */}
        {isCreating && (
          <form onSubmit={handleCreate} className="mb-12 p-6 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col sm:flex-row gap-4 items-end animate-in slide-in-from-top-4 fade-in duration-300">
            <div className="flex-1 w-full">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Workspace Name</label>
              <input
                type="text"
                autoFocus
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 focus:bg-white transition-all outline-none text-slate-800 font-medium"
                placeholder="e.g. Q3 Marketing Launch..."
              />
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <button type="submit" className="flex-1 sm:flex-none bg-teal-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-teal-700 transition-colors shadow-md">
                Create
              </button>
              <button type="button" onClick={() => setIsCreating(false)} className="flex-1 sm:flex-none bg-slate-100 text-slate-600 px-6 py-3 rounded-xl font-bold hover:bg-slate-200 transition-colors">
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Stats Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
           <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between group">
             <div>
               <p className="text-slate-500 font-medium text-sm mb-1 uppercase tracking-wider">Boards</p>
               <p className="text-4xl font-black text-slate-800">{boards.length}</p>
             </div>
             <div className="w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 group-hover:scale-110 transition-transform">
                <LayoutDashboard className="w-7 h-7" />
             </div>
           </div>
           
           <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between group">
             <div>
               <p className="text-slate-500 font-medium text-sm mb-1 uppercase tracking-wider">Tasks</p>
               <p className="text-4xl font-black text-slate-800">0</p>
             </div>
             <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                <CheckSquare className="w-7 h-7" />
             </div>
           </div>

           <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between group">
             <div>
               <p className="text-slate-500 font-medium text-sm mb-1 uppercase tracking-wider">Members</p>
               <p className="text-4xl font-black text-slate-800">1</p>
             </div>
             <div className="w-14 h-14 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7" />
             </div>
           </div>
        </div>

        {/* Quick Templates Section */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
             <span className="text-2xl">⚡</span> Quick Templates
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {QUICK_TEMPLATES.map((template, idx) => (
              <button
                 key={idx}
                 onClick={() => handleTemplateClick(template.title)}
                 className="flex flex-col items-center justify-center text-center p-6 bg-white border border-slate-100 rounded-2xl hover:border-teal-200 hover:shadow-xl hover:shadow-teal-500/5 transition-all group active:scale-95"
              >
                 <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">{template.icon}</span>
                 <span className="font-semibold text-slate-700 text-sm group-hover:text-teal-600 transition-colors">{template.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Workspaces Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800">Boards</h2>
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="Filter boards..." className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500" />
            </div>
          </div>

          {boards.length === 0 ? (
            <div className="text-center py-24 px-6 bg-white/70 backdrop-blur-sm border border-slate-200 rounded-[2rem] text-slate-500 shadow-sm">
              <div className="w-24 h-24 mx-auto mb-6 bg-teal-50 rounded-full flex items-center justify-center">
                <Trash2 className="w-12 h-12 text-teal-400" />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-slate-800">No workspaces found</h3>
              <p className="mb-8 text-slate-500 max-w-sm mx-auto">Create your first workspace using a template above, or start fresh and build your ideas.</p>
              <button onClick={() => setIsCreating(true)} className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-xl font-bold transition-colors shadow-md">
                + Create new workspace
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {boards.map(board => (
                <Link
                  key={board._id}
                  to={`/board/${board._id}`}
                  className="group block p-6 bg-white rounded-2xl transition-all hover:shadow-xl hover:shadow-teal-500/5 hover:-translate-y-1 border border-slate-100 hover:border-teal-200 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-teal-500 to-emerald-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-xl font-bold text-slate-800 truncate pr-6 group-hover:text-teal-600 transition-colors">{board.title}</h3>
                    <button
                      onClick={(e) => handleDelete(e, board._id)}
                      className="absolute top-4 right-4 text-slate-400 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all p-2 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center text-xs text-slate-500 font-medium gap-3 mt-auto">
                    <div className="flex items-center gap-1">
                      <CheckSquare className="w-3.5 h-3.5" />
                      <span>0 tasks</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      <span>1 member</span>
                    </div>
                    <div className="flex items-center gap-1 ml-auto">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{new Date(board.updatedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
