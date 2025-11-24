import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile } from 'lucide-react';
import { PostData } from '../types';

interface PostProps {
  post: PostData;
  onLike: (id: number) => void;
  onComment: (id: number, text: string) => void;
}

const Post: React.FC<PostProps> = ({ post, onLike, onComment }) => {
  const [commentText, setCommentText] = useState('');
  const [liked, setLiked] = useState(post.isLiked);
  const [likesCount, setLikesCount] = useState(post.likes);

  const handleLike = () => {
    const newLikedState = !liked;
    setLiked(newLikedState);
    setLikesCount(prev => newLikedState ? prev + 1 : prev - 1);
    onLike(post.id);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <article className="bg-white border border-neutral-300 rounded-lg mb-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-purple-600 p-[1.5px]">
            <img 
              src={post.user.avatarUrl} 
              alt={post.user.username} 
              className="w-full h-full rounded-full object-cover border-2 border-white"
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-neutral-900 leading-none cursor-pointer hover:opacity-70">
              {post.user.username}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">{post.timeAgo}</p>
          </div>
        </div>
        <MoreHorizontal className="w-5 h-5 text-neutral-600 cursor-pointer" />
      </div>

      {/* Image */}
      <div className="aspect-square bg-neutral-100 flex items-center justify-center overflow-hidden">
        <img 
          src={post.imageUrl} 
          alt="Post content" 
          className="w-full h-full object-cover"
          loading="lazy"
          onDoubleClick={handleLike}
        />
      </div>

      {/* Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <button onClick={handleLike} className="focus:outline-none transform active:scale-90 transition-transform">
              <Heart 
                className={`w-7 h-7 ${liked ? 'fill-red-500 text-red-500' : 'text-neutral-800 hover:text-neutral-500'}`} 
              />
            </button>
            <button className="focus:outline-none transform active:scale-90 transition-transform">
              <MessageCircle className="w-7 h-7 text-neutral-800 hover:text-neutral-500" />
            </button>
            <button className="focus:outline-none transform active:scale-90 transition-transform">
              <Send className="w-7 h-7 text-neutral-800 hover:text-neutral-500" />
            </button>
          </div>
          <button className="focus:outline-none transform active:scale-90 transition-transform">
            <Bookmark className="w-7 h-7 text-neutral-800 hover:text-neutral-500" />
          </button>
        </div>

        {/* Likes */}
        <p className="text-sm font-bold mb-2">{likesCount.toLocaleString()} likes</p>

        {/* Caption */}
        <div className="text-sm mb-2">
          <span className="font-semibold mr-2 cursor-pointer hover:underline">{post.user.username}</span>
          <span className="text-neutral-900">{post.caption}</span>
        </div>

        {/* Comments */}
        {post.comments.length > 0 && (
          <div className="space-y-1 mb-2">
            <button className="text-neutral-500 text-sm mb-1">
              View all {post.comments.length + 15} comments
            </button>
            {post.comments.slice(-2).map((comment) => (
              <div key={comment.id} className="text-sm">
                <span className="font-semibold mr-2">{comment.username}</span>
                <span>{comment.text}</span>
              </div>
            ))}
          </div>
        )}

        {/* Add Comment */}
        <form onSubmit={handlePostComment} className="flex items-center border-t border-neutral-100 pt-3 mt-2">
          <Smile className="w-6 h-6 text-neutral-400 mr-3 cursor-pointer" />
          <input 
            type="text" 
            placeholder="Add a comment..." 
            className="flex-1 text-sm outline-none bg-transparent"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button 
            type="submit" 
            disabled={!commentText.trim()}
            className="text-blue-500 font-semibold text-sm disabled:opacity-50 disabled:cursor-default"
          >
            Post
          </button>
        </form>
      </div>
    </article>
  );
};

export default Post;