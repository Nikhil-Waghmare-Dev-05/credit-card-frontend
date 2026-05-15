import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, CreditCard, AlertTriangle,
  ShieldCheck, FileSearch, Settings, LogOut, Activity
} from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard',      path: '/' },
  { icon: CreditCard,      label: 'Transactions',   path: '/transactions' },
  { icon: AlertTriangle,   label: 'Alerts',         path: '/alerts' },
  { icon: FileSearch,      label: 'Investigations', path: '/investigations' },
  { icon: Settings,        label: 'Settings',       path: '/settings' },
];

const Sidebar = () => {
  const { logout, user } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-dark-800 border-r border-white/[0.06] flex flex-col z-30">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-white/[0.06]">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-blue to-brand-cyan flex items-center justify-center shadow-lg">
          <ShieldCheck size={18} className="text-white" />
        </div>
        <div>
          <h1 className="text-white font-bold text-lg leading-none">Guardia</h1>
          <p className="text-zinc-500 text-xs mt-0.5">Fraud Detection</p>
        </div>
      </div>

      {/* Live indicator */}
      <div className="mx-4 mt-4 mb-2 px-3 py-2 rounded-lg bg-brand-green/10 border border-brand-green/20 flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-green"></span>
        </span>
        <span className="text-brand-green text-xs font-medium">Live Monitoring</span>
        <Activity size={12} className="text-brand-green ml-auto" />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={18} className={isActive ? 'text-brand-blue' : 'text-zinc-500'} />
                <span>{label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-blue"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User + Logout */}
      <div className="px-3 py-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-3 px-3 py-2 mb-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center text-white text-xs font-bold">
            {user?.name?.[0]?.toUpperCase() || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">{user?.name || 'Admin'}</p>
            <p className="text-zinc-500 text-xs truncate">{user?.role || 'Administrator'}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="sidebar-link w-full hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20"
        >
          <LogOut size={18} className="text-zinc-500" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
