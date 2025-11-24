export interface User {
  id: string;
  username: string;
  fullName: string;
  avatarUrl: string;
}

export interface Comment {
  id: string;
  username: string;
  text: string;
}

export interface PostData {
  id: number;
  user: User;
  timeAgo: string;
  imageUrl: string;
  likes: number;
  caption: string;
  comments: Comment[];
  isLiked: boolean;
  isSaved: boolean;
}

export interface Story {
  id: number;
  username: string;
  imageUrl: string;
  hasUnseen: boolean;
}

export interface AnalyticsData {
  day: string;
  likes: number;
  views: number;
}