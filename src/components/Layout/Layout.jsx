import React from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { BookOpen, Home, LayoutDashboard, BarChart3, Settings, LogOut, FileCode2, Users } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAppContext();
  const location = useLocation();

  const studentLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Courses', path: '/courses', icon: BookOpen },
  ];

  const adminLinks = [
    { name: 'Subject Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Class Analytics', path: '/admin/analytics', icon: BarChart3 },
    { name: 'Rules Engine (DSL)', path: '/admin/rules', icon: Settings },
    { name: 'Event Logs', path: '/admin/logs', icon: FileCode2 },
    { name: 'Project Status', path: '/admin/project', icon: BookOpen },
  ];

  const links = (user?.role === 'Admin' || user?.role === 'Staff') ? adminLinks : studentLinks;

  return (
    <div className="w-64 glass-panel border-r border-white/10 h-screen hidden md:flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 flex items-center gap-2">
          <BookOpen className="text-blue-500" />
          AdaptiveLMS
        </h1>
      </div>
      <nav className="flex-1 px-4 space-y-2 mt-4">
        {links.map(link => {
          const Icon = link.icon;
          const isActive = location.pathname.startsWith(link.path);
          return (
            <Link 
              key={link.path} 
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'}`}
            >
              <Icon size={20} />
              {link.name}
            </Link>
          )
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <div className="text-sm font-medium">{user?.name}</div>
            <div className="text-xs text-slate-400">{user?.role}</div>
          </div>
        </div>
        <button 
          onClick={logout}
          className="w-full flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-sm"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
};

export const Layout = () => {
  const { user } = useAppContext();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto w-full relative">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
};
