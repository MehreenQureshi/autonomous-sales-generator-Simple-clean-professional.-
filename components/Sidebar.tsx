
import React from 'react';
import { View } from '../types';
import { DashboardIcon, LeadsIcon, SettingsIcon, HelpIcon } from './icons';

interface SidebarProps {
  view: View;
  setView: (view: View) => void;
}

const NavItem: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void; }> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-left text-sm font-medium rounded-lg transition-all duration-200 ${
      isActive
        ? 'bg-brand-primary/20 text-brand-primary'
        : 'text-gray-400 hover:bg-gray-700/50 hover:text-gray-200'
    }`}
  >
    {icon}
    <span className="ml-3">{label}</span>
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ view, setView }) => {
  return (
    <nav className="flex flex-col w-64 bg-gray-900 border-r border-gray-800 p-4 space-y-2">
      <div className="flex-1">
        <NavItem 
          icon={<DashboardIcon className="h-5 w-5" />} 
          label="Dashboard" 
          isActive={view === View.Dashboard}
          onClick={() => setView(View.Dashboard)} 
        />
        <NavItem 
          icon={<LeadsIcon className="h-5 w-5" />} 
          label="Leads" 
          isActive={view === View.Leads}
          onClick={() => setView(View.Leads)} 
        />
      </div>
      <div className="space-y-2">
        <NavItem 
          icon={<SettingsIcon className="h-5 w-5" />} 
          label="Settings" 
          isActive={false}
          onClick={() => {}} 
        />
        <NavItem 
          icon={<HelpIcon className="h-5 w-5" />} 
          label="Help & Support" 
          isActive={false}
          onClick={() => {}} 
        />
      </div>
    </nav>
  );
};
