
import React from 'react';

const Header: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-lbbLinen/95 backdrop-blur-sm border-b border-lbbPrimary/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-12">
          <a href="#" className="text-2xl font-semibold text-lbbPrimary tracking-tighter">
            LBB
          </a>
          <div className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-widest text-lbbSlate">
            <a href="#method" className="hover:text-lbbPrimary transition-colors">The Method</a>
            <a href="#solution" className="hover:text-lbbPrimary transition-colors">The System</a>
            <a href="#results" className="hover:text-lbbPrimary transition-colors">Outcomes</a>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <button className="text-sm uppercase tracking-widest font-medium text-lbbPrimary hover:opacity-70 transition-opacity">
            Sign In
          </button>
          <button className="bg-lbbCoral text-white px-6 py-3 text-sm uppercase tracking-widest font-semibold hover:bg-lbbCoral/90 transition-all shadow-sm">
            Try LBB
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
