import React, { useEffect, useState } from 'react';
import { X, TrendingUp, Users, Heart } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { AnalyticsData } from '../types';
import { analyzeEngagement } from '../services/geminiService';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DATA: AnalyticsData[] = [
  { day: 'Mon', likes: 120, views: 2400 },
  { day: 'Tue', likes: 132, views: 1398 },
  { day: 'Wed', likes: 301, views: 9800 },
  { day: 'Thu', likes: 234, views: 3908 },
  { day: 'Fri', likes: 490, views: 4800 },
  { day: 'Sat', likes: 690, views: 6800 },
  { day: 'Sun', likes: 800, views: 8300 },
];

const AnalyticsModal: React.FC<AnalyticsModalProps> = ({ isOpen, onClose }) => {
  const [insight, setInsight] = useState<string>("Loading AI insights...");

  useEffect(() => {
    if (isOpen) {
      analyzeEngagement().then(setInsight);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl w-full max-w-4xl h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white z-10 border-b border-neutral-200 p-4 flex items-center justify-between">
          <h2 className="font-bold text-xl text-neutral-800">Professional Dashboard</h2>
          <button onClick={onClose} className="p-2 hover:bg-neutral-100 rounded-full">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-100">
               <div className="flex items-center gap-3 mb-2">
                 <div className="p-2 bg-pink-100 rounded-full text-pink-600"><Heart className="w-5 h-5"/></div>
                 <span className="text-sm text-neutral-500 font-medium">Total Likes</span>
               </div>
               <p className="text-2xl font-bold">2,767</p>
               <span className="text-xs text-green-600 font-semibold">+12% vs last week</span>
             </div>
             
             <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-100">
               <div className="flex items-center gap-3 mb-2">
                 <div className="p-2 bg-blue-100 rounded-full text-blue-600"><Users className="w-5 h-5"/></div>
                 <span className="text-sm text-neutral-500 font-medium">Accounts Reached</span>
               </div>
               <p className="text-2xl font-bold">14.2K</p>
               <span className="text-xs text-green-600 font-semibold">+8.4% vs last week</span>
             </div>

             <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
               <div className="flex items-center gap-3 mb-2">
                 <div className="p-2 bg-indigo-200 rounded-full text-indigo-700"><TrendingUp className="w-5 h-5"/></div>
                 <span className="text-sm text-indigo-800 font-medium">AI Insight</span>
               </div>
               <p className="text-sm text-indigo-900 leading-relaxed italic">
                 "{insight}"
               </p>
             </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-4 rounded-xl border border-neutral-100 shadow-sm">
              <h3 className="font-semibold text-lg mb-6">Likes Activity</h3>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                    <Line type="monotone" dataKey="likes" stroke="#ec4899" strokeWidth={3} dot={{r: 4, fill: '#ec4899', strokeWidth: 2, stroke: '#fff'}} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-neutral-100 shadow-sm">
              <h3 className="font-semibold text-lg mb-6">Profile Views</h3>
               <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={DATA}>
                    <defs>
                      <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e5e5" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                    <Area type="monotone" dataKey="views" stroke="#3b82f6" fillOpacity={1} fill="url(#colorViews)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsModal;