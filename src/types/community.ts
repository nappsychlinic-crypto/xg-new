export type Region = 'Middle East' | 'Asian' | 'American' | 'LATAM' | 'Asia-Pacific';

export interface User {
  id: string;
  name: string;
  avatar: string;
  jobTitle: string;
  region: Region;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  region: Region;
  memberCount: number;
  bannerImage: string;
}

export type PostType = 'text' | 'image' | 'video' | 'poll';

export interface Post {
  id: string;
  authorId: string;
  communityId: string;
  type: PostType;
  title: string;
  content: string;
  mediaUrl?: string; // For image, video, or link preview
  likes: number;
  commentsCount: number;
  createdAt: string; // ISO string
  pollId?: string; // Reference to poll if type === 'poll'
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  parentId: string | null; // null if top-level comment
  content: string;
  likes: number;
  createdAt: string;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  postId: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
}
