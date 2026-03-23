"use client";

import { use } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { mockStore } from "@/services/mockData";
import { PostCard } from "@/components/community/PostCard";
import { CommentSection } from "@/components/community/CommentSection";
import { Button } from "@/components/ui/Button";

export default function PostPage({ params }: { params: Promise<{ communityId: string, postId: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  
  const postId = resolvedParams.postId;
  const communityId = resolvedParams.communityId;
  
  const post = mockStore.getPostById(postId);
  
  if (!post || post.communityId !== communityId) {
    return notFound();
  }

  const handleDelete = () => {
    // If the post is deleted while viewing it, return to the community page
    router.push(`/communities/${communityId}`);
  };

  return (
    <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      
      {/* Back navigation */}
      <div className="mb-6">
        <Link href={`/communities/${communityId}`}>
          <Button variant="ghost" className="gap-2 -ml-3 text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            Back to {mockStore.getCommunityById(communityId)?.name || 'Community'}
          </Button>
        </Link>
      </div>

      {/* Main Post - Full View */}
      <div className="mb-8">
        <PostCard post={post} fullView={true} onDelete={handleDelete} />
      </div>

      {/* Comment Section wrapper */}
      <div className="bg-card/50 backdrop-blur-md border border-border/40 rounded-3xl p-6 sm:p-8 shadow-sm">
        <CommentSection postId={post.id} />
      </div>

    </div>
  );
}
