import React from 'react';
import { Button } from './ui/button';
import { Search, Coffee, Plus, MessageSquare } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/50 px-6 py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">
                LinguaConnect
              </div>
              <div className="text-sm text-slate-600">
                Global Language Exchange Platform
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <Button 
            className="bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Room
          </Button>
          
          <Button 
            variant="outline"
            className="border-2 border-orange-200 bg-gradient-to-r from-orange-50 to-yellow-50 hover:from-orange-100 hover:to-yellow-100 text-orange-700 px-5 py-2.5 rounded-xl transition-all duration-300"
          >
            <Coffee className="w-4 h-4 mr-2" />
            Support Us
          </Button>

          <div className="hidden lg:flex items-center space-x-6 text-slate-600 text-sm">
            <a href="#" className="hover:text-teal-600 transition-colors">About</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Community</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Help</a>
          </div>

          <Button className="bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-900 hover:to-black text-white px-6 py-2.5 rounded-xl transition-all duration-300">
            Sign In
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;