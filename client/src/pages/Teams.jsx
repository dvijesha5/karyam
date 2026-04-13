import React, { useState } from 'react';
import { UserPlus, MoreVertical, Search, Shield, Edit2, Eye, X } from 'lucide-react';

const MOCK_MEMBERS = [
  { id: 1, name: 'Aas', email: 'aas@example.com', role: 'Admin', avatarColor: 'bg-teal-100 text-teal-700' },
  { id: 2, name: 'Rahul', email: 'rahul@example.com', role: 'Editor', avatarColor: 'bg-emerald-100 text-emerald-700' },
  { id: 3, name: 'Priya', email: 'priya@example.com', role: 'Viewer', avatarColor: 'bg-slate-100 text-slate-700' },
];

const RoleIcon = ({ role }) => {
  switch (role) {
    case 'Admin': return <Shield className="w-3.5 h-3.5" />;
    case 'Editor': return <Edit2 className="w-3.5 h-3.5" />;
    default: return <Eye className="w-3.5 h-3.5" />;
  }
};

const Teams = () => {
  const [members, setMembers] = useState(MOCK_MEMBERS);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Viewer');

  const handleInvite = (e) => {
    e.preventDefault();
    if (!inviteEmail) return;
    
    const newMember = {
      id: Date.now(),
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      role: inviteRole,
      avatarColor: 'bg-teal-100 text-teal-700'
    };

    setMembers([...members, newMember]);
    setInviteEmail('');
    setInviteRole('Viewer');
  };

  const handleRemove = (id) => {
    if(window.confirm('Are you sure you want to remove this member?')) {
      setMembers(members.filter(m => m.id !== id));
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Teams</h1>
          <p className="text-slate-500 mt-1">Manage your team members and roles.</p>
        </div>
        <button 
          onClick={() => setShowInviteModal(true)}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-500/30 font-bold transition-all active:scale-95"
        >
          <UserPlus className="w-4 h-4" />
          Invite Member
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
         <div className="relative w-full max-w-md">
           <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
           <input 
             type="text" 
             placeholder="Search members..." 
             className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500" 
           />
         </div>
         <div className="text-sm font-medium text-slate-500">
           {members.length} member{members.length !== 1 && 's'}
         </div>
      </div>

      {/* Members List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <th className="px-6 py-4 rounded-tl-2xl">Member</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4 rounded-tr-2xl text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {members.map(member => (
              <tr key={member.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-sm ${member.avatarColor}`}>
                      {member.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-slate-800">{member.name}</div>
                      <div className="text-sm text-slate-500">{member.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                    <RoleIcon role={member.role} />
                    {member.role}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => handleRemove(member.id)}
                    className="text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors opacity-0 group-hover:opacity-100"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Invite Modal Overlay */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
             
             <div className="flex items-center justify-between p-6 border-b border-slate-100">
               <h3 className="text-xl font-bold text-slate-800">Invite Team Member</h3>
               <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-md hover:bg-slate-100">
                 <X className="w-5 h-5" />
               </button>
             </div>

             <form onSubmit={handleInvite} className="p-6">
               <div className="space-y-4">
                 <div>
                   <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                   <input
                     type="email"
                     required
                     value={inviteEmail}
                     onChange={(e) => setInviteEmail(e.target.value)}
                     className="w-full px-4 py-2 border border-slate-200 bg-slate-50 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all"
                     placeholder="colleague@company.com"
                   />
                 </div>
                 <div>
                   <label className="block text-sm font-semibold text-slate-700 mb-2">Role</label>
                   <select
                     value={inviteRole}
                     onChange={(e) => setInviteRole(e.target.value)}
                     className="w-full px-4 py-2 border border-slate-200 bg-slate-50 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all text-slate-700"
                   >
                     <option value="Admin">Admin (Full access)</option>
                     <option value="Editor">Editor (Can edit content)</option>
                     <option value="Viewer">Viewer (Read-only)</option>
                   </select>
                 </div>
               </div>

               <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                 <button 
                   type="button" 
                   onClick={() => setShowInviteModal(false)}
                   className="px-5 py-2 text-sm font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                 >
                   Cancel
                 </button>
                 <button 
                   type="submit"
                   className="px-5 py-2 text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl shadow-md transition-all active:scale-95"
                 >
                   Send Invite
                 </button>
               </div>
             </form>

          </div>
        </div>
      )}

    </div>
  );
};

export default Teams;
