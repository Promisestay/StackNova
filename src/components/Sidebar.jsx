import React from 'react';
import { Navigation2, Map as MapIcon, BookmarkIcon, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { logout } = useAuth();

  const navItems = [
    { id: 'planner', label: 'Route Planner', icon: MapIcon },
    { id: 'saved', label: 'Saved Routes', icon: BookmarkIcon },
    { id: 'profile', label: 'My Profile', icon: User },
  ];

  return (
    <div className="w-[80px] min-w-[80px] h-full bg-bg-panel border-r border-border-light flex flex-col items-center py-6 z-20 shadow-[4px_0_24px_rgba(0,0,0,0.2)]">
      {/* Brand Icon */}
      <div className="w-12 h-12 rounded-xl bg-accent-primary/20 text-accent-primary flex items-center justify-center mb-8 shadow-glow">
        <Navigation2 size={24} />
      </div>

      {/* Nav Links */}
      <div className="flex flex-col gap-4 w-full px-3 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative flex items-center justify-center w-full aspect-square rounded-xl transition-all cursor-pointer group ${
                isActive 
                  ? 'bg-accent-primary text-white shadow-glow' 
                  : 'text-slate-400 hover:bg-bg-solid hover:text-white'
              }`}
            >
              <Icon size={22} className={isActive ? 'animate-pulse cursor-default' : ''} />
              
              {/* Tooltip */}
              <div className="absolute left-full ml-4 px-2 py-1 bg-bg-solid border border-border-light text-white text-xs font-medium rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
                {item.label}
              </div>
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <div className="w-full px-3 mt-auto">
        <button
          onClick={logout}
          className="relative flex items-center justify-center w-full aspect-square rounded-xl text-slate-400 hover:bg-accent-danger/20 hover:text-accent-danger transition-all cursor-pointer group border-none"
        >
          <LogOut size={22} />
          {/* Tooltip */}
          <div className="absolute left-full ml-4 px-2 py-1 bg-bg-solid border border-border-light text-white text-xs font-medium rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-50">
            Log Out
          </div>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
