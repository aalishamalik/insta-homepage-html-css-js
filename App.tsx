import React, { useState } from 'react';
import { Home, Search, PlusSquare, Heart, User as UserIcon, Menu, Instagram, MessageCircle } from 'lucide-react';
import Stories from './components/Stories';
import Post from './components/Post';
import Sidebar from './components/Sidebar';
import CreatePostModal from './components/CreatePostModal';
import AnalyticsModal from './components/AnalyticsModal';
import { PostData, User } from './types';

// Mock current user
const CURRENT_USER: User = {
  id: 'u1',
  username: 'my_account',
  fullName: 'Creative Soul',
  avatarUrl: 'https://picsum.photos/100/100?random=user'
};

// Initial Data
const INITIAL_POSTS: PostData[] = [
  {
    id: 1,
    user: { id: 'u2', username: 'travel_junkie', fullName: 'Alex T', avatarUrl: 'https://picsum.photos/100/100?random=2' },
    timeAgo: '2h',
    imageUrl: 'https://picsum.photos/800/800?random=10',
    likes: 1243,
    caption: 'Lost in the right direction 🌍✈️ #wanderlust #travel',
    comments: [{ id: 'c1', username: 'jane_doe', text: 'Amazing view!' }],
    isLiked: false,
    isSaved: false
  },
  {
    id: 2,
    user: { id: 'u3', username: 'coffee_lover', fullName: 'Sarah B', avatarUrl: 'https://picsum.photos/100/100?random=3' },
    timeAgo: '5h',
    imageUrl: 'https://picsum.photos/800/800?random=11',
    likes: 856,
    caption: 'But first, coffee ☕️ #morningvibes',
    comments: [],
    isLiked: true,
    isSaved: true
  }
];

// Custom Messenger Icon Component
const MessengerIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className}
    fill="currentColor"
    stroke="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M12 2C6.48 2 2 6.03 2 11C2 13.66 3.53 16.19 6.09 17.93L6.09 22L10.18 19.63C10.78 19.79 11.38 19.87 12 19.87C17.52 19.87 22 15.84 22 11C22 6.03 17.52 2 12 2ZM12.54 14.63L10.35 12.28L6.09 14.63L10.73 7.37L12.91 9.72L17.18 7.37L12.54 14.63Z" />
  </svg>
);

const App: React.FC = () => {
  const [posts, setPosts] = useState<PostData[]>(INITIAL_POSTS);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);

  const handleLike = (id: number) => {
    // In a real app, API call here. 
    // State is handled optimistically inside Post component, 
    // but we update global state here for consistency if we were using a real store.
    setPosts(posts.map(p => p.id === id ? { ...p, likes: p.isLiked ? p.likes - 1 : p.likes + 1, isLiked: !p.isLiked } : p));
  };

  const handleComment = (id: number, text: string) => {
    setPosts(posts.map(p => {
      if (p.id === id) {
        return {
          ...p,
          comments: [...p.comments, { id: Date.now().toString(), username: CURRENT_USER.username, text }]
        };
      }
      return p;
    }));
  };

  const handleCreatePost = (caption: string, imageUrl: string) => {
    const newPost: PostData = {
      id: Date.now(),
      user: CURRENT_USER,
      timeAgo: 'Just now',
      imageUrl: imageUrl,
      likes: 0,
      caption: caption,
      comments: [],
      isLiked: false,
      isSaved: false
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 flex flex-col md:flex-row">
      
      {/* Left Sidebar (Navigation) - Hidden on Mobile, Visible on Tablet+ */}
      <nav className="hidden md:flex flex-col w-[72px] lg:w-[245px] h-screen fixed border-r border-neutral-300 bg-white z-20 px-3 py-6 transition-all duration-300">
        {/* Logo */}
        <div className="mb-8 px-2 lg:px-4">
          <Instagram className="w-8 h-8 lg:hidden" />
          <h1 className="hidden lg:block font-serif text-2xl font-bold tracking-tight">Instagram</h1>
        </div>

        {/* Menu Items */}
        <div className="flex-1 space-y-2">
          <NavItem icon={<Home size={28} strokeWidth={2.5} />} label="Home" active />
          <NavItem icon={<Search size={28} />} label="Search" />
          <NavItem icon={<PlusSquare size={28} />} label="Create" onClick={() => setIsCreateModalOpen(true)} />
          <NavItem icon={<Heart size={28} />} label="Notifications" />
          <NavItem icon={<UserIcon size={28} />} label="Profile" />
        </div>

        {/* Bottom Menu */}
        <div className="mt-auto">
          <NavItem icon={<Menu size={28} />} label="More" />
        </div>
      </nav>

      {/* Top Bar - Mobile Only */}
      <div className="md:hidden fixed top-0 w-full bg-white border-b border-neutral-300 z-20 flex justify-between items-center px-4 h-[60px]">
        <h1 className="font-serif text-xl font-bold">Instagram</h1>
        <div className="flex gap-4 items-center">
          <Heart className="w-6 h-6" />
          <MessengerIcon className="w-6 h-6 text-neutral-900" />
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-[72px] lg:ml-[245px] flex justify-center pt-[70px] md:pt-8 pb-16 md:pb-0">
        <div className="w-full max-w-[630px] px-0 md:px-4">
          <Stories />
          
          <div className="flex flex-col">
            {posts.map(post => (
              <Post 
                key={post.id} 
                post={post} 
                onLike={handleLike} 
                onComment={handleComment} 
              />
            ))}
          </div>
        </div>

        {/* Right Sidebar - Desktop Only */}
        <div className="hidden lg:block w-[380px] pl-8 pt-4">
           <Sidebar currentUser={CURRENT_USER} onOpenAnalytics={() => setIsAnalyticsOpen(true)} />
        </div>
      </main>

      {/* Bottom Bar - Mobile Only */}
      <div className="md:hidden fixed bottom-0 w-full bg-white border-t border-neutral-300 z-20 flex justify-around items-center h-[50px]">
        <Home className="w-6 h-6" strokeWidth={2.5} />
        <Search className="w-6 h-6" />
        <PlusSquare className="w-6 h-6" onClick={() => setIsCreateModalOpen(true)} />
        <Heart className="w-6 h-6" />
        <div className="w-6 h-6 rounded-full bg-gray-200 overflow-hidden">
          <img src={CURRENT_USER.avatarUrl} alt="Me" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Modals */}
      <CreatePostModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        onCreate={handleCreatePost} 
      />
      
      <AnalyticsModal 
        isOpen={isAnalyticsOpen} 
        onClose={() => setIsAnalyticsOpen(false)} 
      />
    </div>
  );
};

// Helper Component for Nav Items
const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex items-center p-3 rounded-lg w-full transition-all duration-200 hover:bg-neutral-100 group ${active ? 'font-bold' : 'font-normal'}`}
  >
    <div className={`transition-transform duration-200 group-active:scale-95 ${active ? 'text-black' : 'text-neutral-800'}`}>
      {icon}
    </div>
    <span className={`hidden lg:block ml-4 text-base ${active ? 'font-bold' : ''}`}>{label}</span>
  </button>
);

export default App;