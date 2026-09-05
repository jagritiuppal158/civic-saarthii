import React from 'react';
import { LayoutDashboard, Menu, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Header = ({ activeView, setActiveView, pendingTasksCount }) => {
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setActiveView('home');
  };

  return (
    <header className="bg-gradient-to-r from-emerald-700 via-green-600 to-teal-700 text-white shadow-2xl sticky top-0 z-50 border-b-4 border-amber-400">
      <div className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <div
            className="flex items-center space-x-4 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => setActiveView('home')}
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl transform hover:scale-110 transition-transform duration-300">
              <span className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                🛤️
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
                civic saarthi
              </h1>
              <p className="text-emerald-100 text-sm" style={{ fontFamily: 'Charter, Georgia, serif' }}>
                सेवा का साथी | Your Service Companion
              </p>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex space-x-6 items-center">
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

            {/* Fix 3: Auth-aware Login/Logout */}
            {isAuthenticated ? (
              <div className="flex items-center gap-3 ml-2">
                <span className="text-emerald-100 font-semibold text-sm bg-white bg-opacity-10 px-3 py-1.5 rounded-full">
                  👋 {user?.name?.split(' ')[0] || 'User'}
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full font-bold transition-all duration-200 text-sm shadow-lg"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setActiveView('login')}
                className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-emerald-900 px-4 py-2 rounded-full font-bold transition-all duration-200 text-sm shadow-lg ml-2"
              >
                <LogIn className="w-4 h-4" />
                Login
              </button>
            )}
          </nav>

          {/* Mobile hamburger */}
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;