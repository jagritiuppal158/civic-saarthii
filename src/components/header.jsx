import React from 'react';
import { LayoutDashboard, Zap } from 'lucide-react';

const Header = ({ activeView, setActiveView, pendingTasksCount }) => {

  return (
    <header className="bg-gradient-to-r from-emerald-700 via-green-600 to-teal-700 text-white shadow-2xl sticky top-0 z-50 border-b-4 border-amber-400">
      <div className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setActiveView('home')}>
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform duration-300">
              <span className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">🛤️</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>civic saarthi</h1>
              <p className="text-emerald-100 text-sm" style={{ fontFamily: 'Charter, Georgia, serif' }}>सेवा का साथी | Your Service Companion</p>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8 items-center">
            <button 
              onClick={() => setActiveView('home')}
              className="hover:text-amber-300 transition-colors duration-200 font-semibold text-lg"
              style={{ fontFamily: 'Charter, Georgia, serif' }}
            >
              Home
            </button>
            <button 
              onClick={() => setActiveView('civic-issues')}
              className="hover:text-amber-300 transition-colors duration-200 font-semibold text-lg"
              style={{ fontFamily: 'Charter, Georgia, serif' }}
            >
              Report Issue
            </button>
            <button 
              onClick={() => setActiveView('track-complaint')}
              className="hover:text-amber-300 transition-colors duration-200 font-semibold text-lg"
              style={{ fontFamily: 'Charter, Georgia, serif' }}
            >
              Track
            </button>
            <button 
              onClick={() => setActiveView('citizen-dashboard')}
              className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-full transition-all"
            >
              <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </button>
          </nav>
          
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;