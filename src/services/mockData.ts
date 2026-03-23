import { User, Community, Post, Comment, Poll, Region } from '@/types/community';

// Helpers for mock data generation
const generateId = () => Math.random().toString(36).substring(2, 9);
const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// Seed data constants
const REGIONS: Region[] = ['Middle East', 'Asian', 'American', 'LATAM', 'Asia-Pacific'];
const JOB_TITLES = [
  'Expansion Director', 'Global Growth Lead', 'Market Analyst', 
  'International Strategy Manager', 'VP of Global Operations', 
  'Regional Consultant', 'SVP of Expansion', 'Cross-Border Strategist',
  'Managing Director', 'Head of Business Development'
];
const FIRST_NAMES = ['Liam', 'Emma', 'Noah', 'Olivia', 'William', 'Ava', 'James', 'Isabella', 'Oliver', 'Sophia', 'Ahmed', 'Fatima', 'Yuki', 'Mei', 'Carlos', 'Maria', 'Aarav', 'Priya', 'Elena', 'Lucas'];
const LAST_NAMES = ['Smith', 'Johnson', 'Brown', 'Taylor', 'Anderson', 'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Ali', 'Khan', 'Sato', 'Chen', 'Garcia', 'Martinez', 'Sharma', 'Patel', 'Silva', 'Santos'];

export const mockUsers: User[] = Array.from({ length: 100 }).map((_, i) => {
  const firstName = randomItem(FIRST_NAMES);
  const lastName = randomItem(LAST_NAMES);
  return {
    id: `u_${i + 1}`,
    name: `${firstName} ${lastName}`,
    avatar: `https://i.pravatar.cc/150?u=user${i + 1}`,
    jobTitle: randomItem(JOB_TITLES),
    region: randomItem(REGIONS),
  };
});

// Set current user specifically for our UI representation
export const currentUser = mockUsers[0];

export const mockCommunities: Community[] = [
  { 
    id: 'c_me', 
    name: 'Middle East Tech & Energy', 
    description: 'Discussions on expanding into UAE, Saudi Arabia, and the broader MENA region. From sovereign wealth funds to local incorporations.', 
    region: 'Middle East', 
    memberCount: randomInt(1500, 5000), 
    bannerImage: 'https://picsum.photos/seed/menatech/1500/500' 
  },
  { 
    id: 'c_as', 
    name: 'Asian Markets Gateway', 
    description: 'Insights and strategies for East and South Asian markets. Discuss joint ventures, localization, and rapid scaling.', 
    region: 'Asian', 
    memberCount: randomInt(2000, 8000), 
    bannerImage: 'https://picsum.photos/seed/asianmarkets/1500/500' 
  },
  { 
    id: 'c_am', 
    name: 'American Expansion', 
    description: 'Navigating growth in North America. Tackle Delaware C-Corps, VCs, and crossing the chasm in the US market.', 
    region: 'American', 
    memberCount: randomInt(5000, 12000), 
    bannerImage: 'https://picsum.photos/seed/americanexp/1500/500' 
  },
  { 
    id: 'c_la', 
    name: 'LATAM Opportunities', 
    description: 'Emerging tech, fintech, and business landscapes in Latin America. Navigating diverse regulations and high-growth hubs.', 
    region: 'LATAM', 
    memberCount: randomInt(1000, 4000), 
    bannerImage: 'https://picsum.photos/seed/latamopp/1500/500' 
  },
  { 
    id: 'c_ap', 
    name: 'APAC Innovators', 
    description: 'Connecting Pacific and Australasian ventures. Remote work expansion, green energy, and cross-continental supply chains.', 
    region: 'Asia-Pacific', 
    memberCount: randomInt(3000, 7000), 
    bannerImage: 'https://picsum.photos/seed/apacinnovators/1500/500' 
  },
];

let initialPolls: Poll[] = [
  {
    id: 'poll_1',
    postId: 'p_3', // Matches post below
    question: 'Which LATAM country shows the most promise for fintech in 2026?',
    options: [
      { id: 'opt_1', text: 'Brazil (PIX momentum)', votes: 154 },
      { id: 'opt_2', text: 'Mexico (Proximity to US)', votes: 98 },
      { id: 'opt_3', text: 'Colombia (Rising tech ecosystem)', votes: 45 },
      { id: 'opt_4', text: 'Argentina (Crypto adoption)', votes: 20 },
    ],
    totalVotes: 317,
  }
];

let initialPosts: Post[] = [
  {
    id: 'p_1',
    authorId: mockUsers[1].id,
    communityId: 'c_me',
    type: 'text',
    title: 'Top challenges setting up tech entities in Dubai',
    content: 'Has anyone recently gone through the process of setting up in DIFC vs a Free Zone like DMCC? What were the hidden costs you encountered and would you do it differently if moving your HQ there today?',
    likes: 42,
    commentsCount: 3,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
  {
    id: 'p_2',
    authorId: mockUsers[2].id,
    communityId: 'c_as',
    type: 'image',
    title: 'Market Entry Strategy in Singapore',
    content: 'Here is an insightful breakdown of the best paths for B2B SaaS entry in Singapore. Look at how grants like EDG drastically decrease costs for mid-stage enterprises.',
    mediaUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1500',
    likes: 105,
    commentsCount: 1,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: 'p_3',
    authorId: mockUsers[3].id,
    communityId: 'c_la',
    type: 'poll',
    title: 'Fintech Expansion in LATAM',
    content: 'We are evaluating where to launch our cross-border payments gateway next year. Given the rapid shifts in regulation, where does this community think the safest and highest-growth market is?',
    likes: 88,
    commentsCount: 5,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    pollId: 'poll_1',
  },
  {
    id: 'p_4',
    authorId: mockUsers[4].id,
    communityId: 'c_am',
    type: 'video',
    title: 'Navigating US Immigration for Founders - O1 vs L1 Visas',
    content: 'Check out this quick summary of the difference between an L1 transfer and applying for an O1 extraordinary ability visa for your key talent.',
    mediaUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', 
    likes: 230,
    commentsCount: 0,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  }
];

let initialComments: Comment[] = [
  { id: 'cmt_1', postId: 'p_1', authorId: mockUsers[5].id, parentId: null, content: 'DIFC has higher setup costs and ongoing compliance than most Free Zones, but you get Common Law jurisdiction which VCs deeply prefer.', likes: 12, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString() },
  { id: 'cmt_2', postId: 'p_1', authorId: mockUsers[6].id, parentId: 'cmt_1', content: 'Agreed 100%. If you are raising a Series A soon, stick to DIFC or ADGM. DMCC is fine for trading or services.', likes: 2, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString() },
  { id: 'cmt_3', postId: 'p_1', authorId: mockUsers[7].id, parentId: null, content: 'Compliance costs are brutal. Don\'t forget accounting audits require local certified firms which adds $5k+ annually just for maintenance.', likes: 5, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString() },
  { id: 'cmt_4', postId: 'p_2', authorId: mockUsers[8].id, parentId: null, content: 'Great chart! Could you share the source deck if available? We are building a similar ROI model for our board.', likes: 1, createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
];

class MockCommunityStore {
  
  getUsers() { return mockUsers; }
  getUserById(id: string) { return mockUsers.find(u => u.id === id); }
  
  getCommunities() { return mockCommunities; }
  getCommunityById(id: string) { return mockCommunities.find(c => c.id === id); }
  
  getPosts(communityId?: string) {
    let res = [...initialPosts].sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (communityId) {
      res = res.filter(p => p.communityId === communityId);
    }
    return res;
  }
  
  getPostById(id: string) { return initialPosts.find(p => p.id === id); }
  
  createPost(post: Omit<Post, 'id' | 'likes' | 'commentsCount' | 'createdAt'>, initialPoll?: Omit<Poll, 'id' | 'postId' | 'totalVotes'>) {
    const postId = `p_${generateId()}`;
    let pollId: string | undefined = undefined;

    if (post.type === 'poll' && initialPoll) {
      pollId = `poll_${generateId()}`;
      initialPolls = [
        ...initialPolls,
        {
          ...initialPoll,
          id: pollId,
          postId,
          totalVotes: initialPoll.options.reduce((sum, opt) => sum + opt.votes, 0)
        }
      ];
    }

    const newPost: Post = {
      ...post,
      id: postId,
      likes: 0,
      commentsCount: 0,
      createdAt: new Date().toISOString(),
      pollId
    };
    
    initialPosts = [newPost, ...initialPosts];
    return newPost;
  }
  
  deletePost(id: string) {
    initialPosts = initialPosts.filter(p => p.id !== id);
    // Cleanup comments & polls attached (simplified cascade)
    initialComments = initialComments.filter(c => c.postId !== id);
    initialPolls = initialPolls.filter(p => p.postId !== id);
    return true;
  }
  
  toggleLikePost(id: string) {
    // Basic mock toggle
    const post = initialPosts.find(p => p.id === id);
    if (post) {
      // In a real app we'd track who liked it. Here we just toggle +1 or -1 randomly for testing UI
      post.likes += 1;
    }
  }
  
  getComments(postId: string) {
    return initialComments.filter(c => c.postId === postId).sort((a,b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }
  
  addComment(comment: Omit<Comment, 'id' | 'likes' | 'createdAt'>) {
    const newComment: Comment = {
      ...comment,
      id: `cmt_${generateId()}`,
      likes: 0,
      createdAt: new Date().toISOString()
    };
    initialComments = [...initialComments, newComment];
    
    // Update count
    const post = initialPosts.find(p => p.id === comment.postId);
    if (post) {
       post.commentsCount = initialComments.filter(c => c.postId === comment.postId).length;
    }
    
    return newComment;
  }
  
  deleteComment(id: string) {
    const comment = initialComments.find(c => c.id === id);
    if(comment) {
      initialComments = initialComments.filter(c => c.id !== id && c.parentId !== id); // primitive nested delete
      const post = initialPosts.find(p => p.id === comment.postId);
      if (post) {
         post.commentsCount = initialComments.filter(c => c.postId === comment.postId).length;
      }
    }
    return true;
  }
  
  getPollById(id: string) { return initialPolls.find(p => p.id === id); }
  
  votePoll(pollId: string, optionId: string) {
    const pollIndex = initialPolls.findIndex(p => p.id === pollId);
    if (pollIndex === -1) return false;
    
    const poll = { ...initialPolls[pollIndex] };
    const options = [...poll.options];
    
    const optionIndex = options.findIndex(o => o.id === optionId);
    if (optionIndex === -1) return false;
    
    options[optionIndex] = { ...options[optionIndex], votes: options[optionIndex].votes + 1 };
    
    poll.options = options;
    poll.totalVotes += 1;
    
    initialPolls[pollIndex] = poll;
    return true;
  }
}

// Export singleton instance
export const mockStore = new MockCommunityStore();
