"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { mockStore } from "@/services/mockData";
import { PostCard } from "@/components/community/PostCard";
import { TrendingUp, Flame } from "lucide-react";

export default function TrendingTopicsPage() {
  const posts = mockStore.getPosts(); 
  // Let's sort posts by interactions (likes + comments) to simulate "trending"
  const trendingPosts = [...posts].sort((a, b) => 
    (b.likes + b.commentsCount) - (a.likes + a.commentsCount)
  ).slice(0, 15);

  const [feedPosts, setFeedPosts] = useState(trendingPosts);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header section */}
      <div className="bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent p-8 rounded-3xl border border-orange-500/20">
        <h1 className="text-4xl font-extrabold tracking-tight mb-3 flex items-center gap-3">
          <Flame className="h-10 w-10 text-orange-500" />
          Trending Topics
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          The most discussed and highly rated insights across the entire XareGrowth global network right now.
        </p>
      </div>

      {/* Global Feed */}
      <div>
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold tracking-tight">Top Activity</h2>
        </div>
        
        <div className="space-y-6 max-w-3xl">
          {feedPosts.map((post, index) => (
            <div key={post.id} className="relative">
              {/* Trending Rank Number */}
              <div className="absolute -left-12 top-6 text-2xl font-black text-muted-foreground/30 select-none hidden md:block">
                #{index + 1}
              </div>
              <PostCard 
                post={post} 
                onDelete={() => setFeedPosts(mockStore.getPosts().sort((a,b) => (b.likes+b.commentsCount)-(a.likes+a.commentsCount)).slice(0, 15))}
              />
            </div>
          ))}
          {feedPosts.length === 0 && (
            <div className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed border-border/50">
              <p className="text-lg text-muted-foreground font-medium">Not enough data to determine trends yet.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
