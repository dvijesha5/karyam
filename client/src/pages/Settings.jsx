import React, { useState, useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { Settings as SettingsIcon, User, Briefcase, Bell, Shield, Save, Upload, Trash2 } from 'lucide-react';

const Settings = () => {
  const { user, setUser } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [isSaving, setIsSaving] = useState(false);

  // Placeholder form states
  const [profileName, setProfileName] = useState(user?.name || 'Aas');
  const [profileEmail, setProfileEmail] = useState(user?.email || 'aas@karyam.com');
  const [profileImage, setProfileImage] = useState(user?.avatar || null);
  const [profileImageFile, setProfileImageFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImageFile(file);
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const handleRemoveImage = () => {
    setProfileImageFile(null);
    setProfileImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSaveProfile = async () => {
    setIsSaving(true);
    try {
      let avatarBase64 = user?.avatar || ""; 
      
      if (profileImageFile) {
        // Convert to base64
        const reader = new FileReader();
        reader.readAsDataURL(profileImageFile);
        await new Promise((resolve) => {
          reader.onload = () => {
             avatarBase64 = reader.result;
             resolve();
          };
        });
      } else if (profileImage === null) {
        avatarBase64 = ""; // Image was removed
      }

      const res = await api.put('/auth/me', {
        name: profileName,
        avatar: avatarBase64
      });
      
      setUser(res.data);
      alert('Profile updated successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'workspace', label: 'Workspace', icon: Briefcase },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto w-full font-sans">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-10 pb-6 border-b border-slate-200">
        <div className="w-12 h-12 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-600 shadow-sm border border-teal-200">
          <SettingsIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Settings</h1>
          <p className="text-slate-500 mt-1">Manage your personal preferences and workspace configuration.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        
        {/* Vertical Tabs Sidebar */}
        <div className="w-full md:w-64 shrink-0 flex flex-row md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0 hide-scrollbar">
          {tabs.map(tab => (
             <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-left whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'bg-white text-teal-600 shadow-sm border border-slate-100' 
                    : 'text-slate-600 hover:bg-slate-100/50 hover:text-slate-900 border border-transparent'
                }`}
             >
                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? 'text-teal-600' : 'text-slate-400'}`} />
                {tab.label}
             </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm min-h-[400px]">
          
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <div className="animate-in fade-in duration-300">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Profile Information</h2>
              
              <div className="flex items-center gap-6 mb-8 pb-8 border-b border-slate-100">
                <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white shadow-md flex items-center justify-center text-4xl font-bold text-slate-400 overflow-hidden">
                   {profileImage ? (
                     <img src={profileImage} alt={profileName} className="w-full h-full object-cover" />
                   ) : (
                     <>{profileName.charAt(0).toUpperCase()}</>
                   )}
                </div>
                <div className="flex flex-col gap-2 relative">
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    ref={fileInputRef} 
                    onChange={handleImageChange} 
                  />
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-semibold transition-colors"
                  >
                    <Upload className="w-4 h-4" /> Upload new image
                  </button>
                  <button 
                    onClick={handleRemoveImage}
                    className="text-sm font-medium text-red-500 hover:text-red-700 transition-colors text-left px-2"
                  >
                    Remove image
                  </button>
                </div>
              </div>

              <div className="space-y-6 max-w-md">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input type="text" value={profileName} onChange={(e)=>setProfileName(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input type="email" value={profileEmail} onChange={(e)=>setProfileEmail(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all text-slate-500" disabled />
                  <p className="text-xs text-slate-400 mt-2">Email address cannot be changed right now.</p>
                </div>
                <button 
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className={`flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 text-white font-bold rounded-xl shadow-md transition-all mt-4 ${isSaving ? 'bg-teal-300 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-700 active:scale-95'}`}
                >
                  <Save className="w-4 h-4" /> {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          )}

          {/* WORKSPACE TAB */}
          {activeTab === 'workspace' && (
            <div className="animate-in fade-in duration-300">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Workspace Settings</h2>
              
              <div className="space-y-8 max-w-md">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Workspace Name</label>
                  <input type="text" defaultValue="Karyam Inc" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Workspace Logo</label>
                  <div className="w-full h-32 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center bg-slate-50 cursor-pointer hover:bg-slate-100 transition-colors">
                     <span className="text-sm font-medium text-slate-500 flex items-center gap-2"><Upload className="w-4 h-4"/> Click to upload</span>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100">
                  <h3 className="text-lg font-bold text-red-600 mb-2">Danger Zone</h3>
                  <p className="text-sm text-slate-500 mb-4">Deleting this workspace will permanently remove all boards, tasks, and team member associations. This action cannot be undone.</p>
                  <button className="flex items-center justify-center gap-2 px-6 py-3 border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 font-bold rounded-xl transition-all">
                    <Trash2 className="w-4 h-4" /> Delete Workspace
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATIONS TAB */}
          {activeTab === 'notifications' && (
            <div className="animate-in fade-in duration-300">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Notification Preferences</h2>
              
              <div className="space-y-4 max-w-md">
                {[
                  { id: 'n1', label: 'Task Assigned', desc: 'When you are assigned a new task' },
                  { id: 'n2', label: 'Team Activity', desc: 'When members join or leave your workspace' },
                  { id: 'n3', label: 'Board Updates', desc: 'When boards are modified or deleted' },
                ].map((notif) => (
                   <label key={notif.id} className="flex items-start gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
                     <div className="mt-1">
                       <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-teal-600 focus:ring-teal-500" />
                     </div>
                     <div>
                       <div className="font-semibold text-slate-800">{notif.label}</div>
                       <div className="text-sm text-slate-500">{notif.desc}</div>
                     </div>
                   </label>
                ))}
                
                <button className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-md transition-all active:scale-95 mt-4">
                  Update Preferences
                </button>
              </div>
            </div>
          )}

          {/* SECURITY TAB */}
          {activeTab === 'security' && (
            <div className="animate-in fade-in duration-300">
              <h2 className="text-xl font-bold text-slate-800 mb-6">Security & Password</h2>
              
              <div className="space-y-5 max-w-md">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Current Password</label>
                  <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Confirm New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 outline-none transition-all" />
                </div>
                
                <button className="flex items-center justify-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow-md transition-all active:scale-95 mt-2">
                  <Shield className="w-4 h-4" /> Update Password
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;
