import React from 'react';
import { Camera, Search, PlusCircle, User, MapPin } from 'lucide-react';
import { NavItem } from '../types';

interface NavbarProps {
  currentView: string;
  setView: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems: NavItem[] = [
    { id: 'home', label: '探索', icon: Search },
    { id: 'create', label: '发布悬赏', icon: PlusCircle },
    { id: 'profile', label: '我的空间', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 px-6 z-50 md:top-0 md:bottom-auto md:border-t-0 md:border-b shadow-sm">
      <div className="max-w-5xl mx-auto flex justify-between items-center h-14">
        <div className="hidden md:flex items-center gap-2 font-bold text-xl text-indigo-600 cursor-pointer" onClick={() => setView('home')}>
          <MapPin className="w-6 h-6" />
          <span>MomentHunter</span>
        </div>

        <div className="flex w-full md:w-auto justify-around md:justify-end md:gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex flex-col md:flex-row items-center gap-1 p-2 rounded-lg transition-colors ${
                currentView === item.id
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-gray-500 hover:text-indigo-500'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs md:text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;