"use client";

import { use, useState } from "react";
import { notFound } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { PlusCircle, Link as LinkIcon, Users, Hash } from "lucide-react";
import { mockStore } from "@/services/mockData";
import { PostCard } from "@/components/community/PostCard";
import { CreatePostForm } from "@/components/community/CreatePostForm";
import { Button } from "@/components/ui/Button";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";

export default function CommunityPage({ params }: { params: Promise<{ communityId: string }> }) {
  const resolvedParams = use(params);
  const communityId = resolvedParams.communityId;
  const [posts, setPosts] = useState(() => mockStore.getPosts(communityId));
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  
  // Use effect to handle mock store refresh if needed
  const refreshPosts = () => {
    setPosts(mockStore.getPosts(communityId));
  };

  const community = mockStore.getCommunityById(communityId);

  if (!community) {
    return notFound();
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl">
      
      {/* Community Banner & Info */}
      <div className="rounded-3xl overflow-hidden border border-border/40 shadow-sm bg-card mb-8">
        <div 
          className="h-48 md:h-64 w-full bg-cover bg-center relative"
          style={{ backgroundImage: `url(${community.bannerImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white text-shadow-sm">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-2 flex items-center gap-2">
              <Hash className="h-8 w-8 opacity-80" /> {community.name}
            </h1>
            <p className="text-white/80 max-w-2xl font-medium">{community.description}</p>
          </div>
        </div>
        <div className="px-6 py-4 bg-card flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
          <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground w-full sm:w-auto">
            <span className="flex items-center gap-2"><Users className="h-4 w-4" /> {community.memberCount.toLocaleString()} Members</span>
            <span className="flex items-center gap-2"><LinkIcon className="h-4 w-4" /> {community.region}</span>
          </div>

          {/* Create Post Dialog Trigger */}
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button size="lg" className="w-full sm:w-auto rounded-xl gap-2 shadow-lg shadow-primary/20">
                <PlusCircle className="h-5 w-5" />
                Create Post
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[700px] p-0 border-0 bg-transparent shadow-none">
              <DialogTitle className="sr-only">Create a new post</DialogTitle>
              <CreatePostForm 
                communityId={communityId} 
                onSuccess={() => {
                  setIsCreateOpen(false);
                  refreshPosts();
                }}
                onCancel={() => setIsCreateOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Feed */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold tracking-tight">Community Feed</h2>
        <AnimatePresence initial={false}>
          {posts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              onDelete={refreshPosts}
            />
          ))}
        </AnimatePresence>

        {posts.length === 0 && (
          <div className="text-center py-24 bg-card/50 rounded-3xl border border-dashed border-border flex flex-col items-center justify-center space-y-4">
            <div className="bg-muted p-4 rounded-full">
              <PlusCircle className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">No discussions yet</h3>
              <p className="text-muted-foreground">Be the first to start a conversation in {community.name}.</p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
