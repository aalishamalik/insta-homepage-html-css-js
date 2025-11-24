import React from 'react';
import { Story } from '../types';

const STORIES_DATA: Story[] = [
  { id: 1, username: 'your_story', imageUrl: 'https://picsum.photos/100/100?random=1', hasUnseen: false },
  { id: 2, username: 'travel_bug', imageUrl: 'https://picsum.photos/100/100?random=2', hasUnseen: true },
  { id: 3, username: 'design_daily', imageUrl: 'https://picsum.photos/100/100?random=3', hasUnseen: true },
  { id: 4, username: 'foodie_life', imageUrl: 'https://picsum.photos/100/100?random=4', hasUnseen: true },
  { id: 5, username: 'fitness_jo', imageUrl: 'https://picsum.photos/100/100?random=5', hasUnseen: false },
  { id: 6, username: 'tech_guru', imageUrl: 'https://picsum.photos/100/100?random=6', hasUnseen: true },
  { id: 7, username: 'nature_lvr', imageUrl: 'https://picsum.photos/100/100?random=7', hasUnseen: true },
];

const Stories: React.FC = () => {
  return (
    <div className="bg-white border border-neutral-300 rounded-lg p-4 mb-4 overflow-x-auto no-scrollbar">
      <div className="flex space-x-4">
        {STORIES_DATA.map((story) => (
          <div key={story.id} className="flex flex-col items-center flex-shrink-0 w-[72px] cursor-pointer group">
            <div className={`
              w-[66px] h-[66px] rounded-full p-[2px] 
              ${story.hasUnseen || story.id === 1 ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600' : 'bg-neutral-200'}
            `}>
              <div className="bg-white rounded-full p-[2px] w-full h-full">
                <img 
                  src={story.imageUrl} 
                  alt={story.username} 
                  className="w-full h-full rounded-full object-cover group-hover:opacity-90 transition-opacity"
                />
              </div>
            </div>
            <span className="text-xs text-neutral-700 mt-1 truncate w-full text-center">
              {story.username}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stories;