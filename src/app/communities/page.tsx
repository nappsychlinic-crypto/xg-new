"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { mockStore } from "@/services/mockData";
import { PostCard } from "@/components/community/PostCard";
import { Users, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";

export default function CommunitiesLandingPage() {
  const posts = mockStore.getPosts(); // Gets all posts across communities sorted by latest
  const communities = mockStore.getCommunities();
  const [feedPosts, setFeedPosts] = useState(posts);

  // Take top 10 for global feed
  const displayPosts = feedPosts.slice(0, 10);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header section */}
      <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent p-8 rounded-3xl border border-primary/10">
        <h1 className="text-4xl font-extrabold tracking-tight mb-3">Global Hub</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Discover insights, strategies, and boots-on-the-ground experiences from founders expanding globally.
        </p>
      </div>

      {/* Recommended Communities Horizontal Scroll */}
      <div>
        <h2 className="text-xl font-bold tracking-tight mb-4 flex items-center gap-2">
          Featured Regions
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x hide-scrollbar">
          {communities.map((c) => (
            <Link key={c.id} href={`/communities/${c.id}`} className="snap-start shrink-0 w-[280px]">
              <motion.div whileHover={{ y: -4 }}>
                <Card className="h-full overflow-hidden border-border/40 hover:border-primary/50 transition-colors shadow-sm bg-card/60 backdrop-blur-sm">
                  <div className="h-24 bg-cover bg-center" style={{ backgroundImage: `url(${c.bannerImage})` }} />
                  <CardContent className="p-4 pt-4">
                    <h3 className="font-bold text-lg mb-1 truncate">{c.name}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3 h-10">{c.description}</p>
                    <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                      <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {(c.memberCount / 1000).toFixed(1)}k members</span>
                      <span className="text-primary group-hover:underline flex items-center gap-1">Join <ArrowRight className="h-3 w-3" /></span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>

      {/* Global Feed */}
      <div>
        <h2 className="text-xl font-bold tracking-tight mb-6">Latest Activity</h2>
        <div className="space-y-6 max-w-3xl">
          {displayPosts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              onDelete={() => setFeedPosts(mockStore.getPosts())}
            />
          ))}
          {displayPosts.length === 0 && (
            <div className="text-center py-20 bg-muted/30 rounded-2xl border border-dashed border-border/50">
              <p className="text-lg text-muted-foreground font-medium">No activity in the network yet.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
