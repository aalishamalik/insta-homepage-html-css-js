import React from 'react';
import { User } from '../types';
import { BarChart2 } from 'lucide-react';

interface SidebarProps {
  currentUser: User;
  onOpenAnalytics: () => void;
}

const SUGGESTIONS = [
  { id: 101, username: 'graphic_master', subtitle: 'Followed by design_daily' },
  { id: 102, username: 'photo_wiz', subtitle: 'New to Instagram' },
  { id: 103, username: 'lifestyle_pro', subtitle: 'Suggested for you' },
  { id: 104, username: 'web_dev_tips', subtitle: 'Followed by tech_guru' },
];

const Sidebar: React.FC<SidebarProps> = ({ currentUser, onOpenAnalytics }) => {
  return (
    <div className="fixed w-[320px] pr-4 hidden lg:block">
      {/* User Profile */}
      <div className="flex items-center justify-between mb-6 p-2">
        <div className="flex items-center cursor-pointer">
          <img 
            src={currentUser.avatarUrl} 
            alt="Profile" 
            className="w-14 h-14 rounded-full border border-neutral-200 object-cover mr-4"
          />
          <div className="flex flex-col">
            <span className="font-semibold text-sm text-neutral-900">{currentUser.username}</span>
            <span className="text-neutral-500 text-sm">{currentUser.fullName}</span>
          </div>
        </div>
        <button className="text-xs font-semibold text-blue-500 hover:text-blue-700">Switch</button>
      </div>

      {/* Analytics Button (Extra Feature) */}
      <button 
        onClick={onOpenAnalytics}
        className="w-full mb-6 flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-lg group hover:border-blue-300 transition-all"
      >
        <div className="flex items-center text-blue-800">
          <BarChart2 className="w-5 h-5 mr-3" />
          <div className="text-left">
            <span className="block text-sm font-bold">Professional Dashboard</span>
            <span className="block text-xs text-blue-600">View insights</span>
          </div>
        </div>
        <span className="text-blue-500 text-lg font-bold group-hover:translate-x-1 transition-transform">→</span>
      </button>

      {/* Suggestions */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-bold text-neutral-500">Suggestions For You</span>
        <button className="text-xs font-bold text-neutral-900 hover:opacity-60">See All</button>
      </div>

      <div className="space-y-4">
        {SUGGESTIONS.map((sug) => (
          <div key={sug.id} className="flex items-center justify-between">
            <div className="flex items-center">
              <img 
                src={`https://picsum.photos/40/40?random=${sug.id}`} 
                alt={sug.username} 
                className="w-8 h-8 rounded-full mr-3"
              />
              <div className="flex flex-col">
                <span className="text-sm font-semibold hover:underline cursor-pointer">{sug.username}</span>
                <span className="text-xs text-neutral-500">{sug.subtitle}</span>
              </div>
            </div>
            <button className="text-xs font-bold text-blue-500 hover:text-blue-700">Follow</button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-8">
        <nav className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-neutral-400 mb-4">
          {['About', 'Help', 'Press', 'API', 'Jobs', 'Privacy', 'Terms', 'Locations', 'Language', 'Meta Verified'].map((item) => (
             <a href="#" key={item} className="hover:underline">{item}</a>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;