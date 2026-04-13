import React from 'react';
import { LayoutTemplate, PlusCircle, ArrowRight, UserPlus, RefreshCw, Activity as ActivityIcon } from 'lucide-react';

const MOCK_ACTIVITY = [
  {
    group: 'Today',
    items: [
      { id: 1, type: 'create', icon: PlusCircle, iconColor: 'text-emerald-500 bg-emerald-100', text: 'Rahul created task "UI Design"', time: '2 hours ago' },
      { id: 2, type: 'board', icon: LayoutTemplate, iconColor: 'text-teal-500 bg-teal-100', text: 'You created board "Startup Planning"', time: '4 hours ago' },
      { id: 3, type: 'move', icon: ArrowRight, iconColor: 'text-slate-500 bg-slate-100', text: 'Priya moved task "Homepage Copy" to Done', time: '5 hours ago' }
    ]
  },
  {
    group: 'Yesterday',
    items: [
      { id: 4, type: 'invite', icon: UserPlus, iconColor: 'text-teal-500 bg-teal-100', text: 'You invited Aas to "Marketing Plan"', time: 'Yesterday at 2:30 PM' },
      { id: 5, type: 'update', icon: RefreshCw, iconColor: 'text-emerald-500 bg-emerald-100', text: 'Aas updated the Board settings', time: 'Yesterday at 10:15 AM' }
    ]
  },
  {
    group: 'Earlier',
    items: [
      { id: 6, type: 'move', icon: ArrowRight, iconColor: 'text-slate-500 bg-slate-100', text: 'Rahul moved task "DB Schema" to In Review', time: 'Oct 12' },
      { id: 7, type: 'create', icon: PlusCircle, iconColor: 'text-emerald-500 bg-emerald-100', text: 'You created task "Setup Auth"', time: 'Oct 11' },
      { id: 8, type: 'board', icon: LayoutTemplate, iconColor: 'text-teal-500 bg-teal-100', text: 'You created board "Project Alpha"', time: 'Oct 10' }
    ]
  }
];

const Activity = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto w-full font-sans">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-10 pb-6 border-b border-slate-200">
        <div className="w-12 h-12 rounded-2xl bg-teal-100 flex items-center justify-center text-teal-600 shadow-sm border border-teal-200">
          <ActivityIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Activity Log</h1>
          <p className="text-slate-500 mt-1">Track everything happening across your workspaces.</p>
        </div>
      </div>

      {/* Timeline */}
      <div className="space-y-12 pl-4">
        {MOCK_ACTIVITY.map((group, idx) => (
          <div key={idx} className="relative">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 bg-slate-50 inline-block px-2 transform -translate-x-2 relative z-10">
              {group.group}
            </h3>
            
            <div className="space-y-8 border-l-2 border-slate-100 pl-8 ml-3 relative">
              {group.items.map(item => {
                const IconComponent = item.icon;
                return (
                  <div key={item.id} className="relative group">
                    {/* Floating timeline dot/icon */}
                    <div className={`absolute -left-[45px] w-9 h-9 rounded-full flex items-center justify-center border-4 border-slate-50 shadow-sm ${item.iconColor} transform group-hover:scale-110 transition-transform`}>
                       <IconComponent className="w-3.5 h-3.5" />
                    </div>
                    
                    {/* Content Card */}
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all cursor-default">
                      <p className="text-slate-800 font-medium mb-1">
                        {/* We use basic string manipulation to bold the names loosely for visual hierarchy */}
                        {item.text.split('"').map((part, i) => 
                           i % 2 !== 0 ? <span key={i} className="font-bold text-teal-600">"{part}"</span> : part
                        )}
                      </p>
                      <p className="text-xs text-slate-400 font-medium tracking-wide">
                        {item.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Activity;
