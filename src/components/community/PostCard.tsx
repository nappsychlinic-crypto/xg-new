"use client";

import { useState } from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { motion } from "framer-motion";
import { MessageSquare, ThumbsUp, Trash2, Share2 } from "lucide-react";
import { Post, Poll } from "@/types/community";
import { mockStore, currentUser } from "@/services/mockData";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/Card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/Button";
import { ConfirmDeleteDialog } from "./ConfirmDeleteDialog";

interface PostCardProps {
  post: Post;
  fullView?: boolean;
  onDelete?: () => void;
}

// Fallback date formatter if date-fns is not heavily relied upon, but we'll try date-fns first.
const formatTime = (dateStr: string) => {
  try {
    return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
  } catch {
    return new Date(dateStr).toLocaleDateString();
  }
};

export function PostCard({ post, fullView = false, onDelete }: PostCardProps) {
  const author = mockStore.getUserById(post.authorId);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  
  // If we have a poll
  const poll: Poll | undefined = post.pollId ? mockStore.getPollById(post.pollId) : undefined;
  const [hasVoted, setHasVoted] = useState(false);
  const [pollData, setPollData] = useState(poll);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1));
    mockStore.toggleLikePost(post.id);
  };

  const handleDelete = () => {
    mockStore.deletePost(post.id);
    if (onDelete) onDelete();
    setIsDeleteDialogOpen(false);
  };

  const handleVote = (optionId: string) => {
    if (hasVoted || !pollData) return;
    const success = mockStore.votePoll(pollData.id, optionId);
    if (success) {
      setHasVoted(true);
      setPollData(mockStore.getPollById(pollData.id)); // refresh local state
    }
  };

  if (!author) return null;

  const isOwner = currentUser.id === author.id;

  const renderMedia = () => {
    if (post.type === "image" && post.mediaUrl) {
      return (
        <div className="mt-4 relative rounded-xl overflow-hidden border border-border/50 bg-muted/30">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.mediaUrl} alt="Post media" className="w-full max-h-[500px] object-cover hover:scale-[1.02] transition-transform duration-500" />
        </div>
      );
    }
    if (post.type === "video" && post.mediaUrl) {
      return (
        <div className="mt-4 rounded-xl overflow-hidden border border-border/50 bg-black shadow-lg">
          <video src={post.mediaUrl} controls className="w-full max-h-[500px]" />
        </div>
      );
    }
    if (post.type === "poll" && pollData) {
      return (
        <div className="mt-4 space-y-3 p-5 rounded-xl border border-border bg-gradient-to-br from-card to-muted/20">
          <h4 className="font-semibold text-lg mb-4">{post.content}</h4>
          {pollData.options.map((opt) => {
            const percentage = pollData.totalVotes > 0 ? Math.round((opt.votes / pollData.totalVotes) * 100) : 0;
            return (
              <div key={opt.id} className="relative">
                <button
                  onClick={() => handleVote(opt.id)}
                  disabled={hasVoted}
                  className={`w-full text-left p-3 rounded-lg border transition-all duration-300 relative z-10 overflow-hidden ${
                    hasVoted ? "border-primary/20 bg-background/50 cursor-default" : "border-border hover:border-primary/50 hover:bg-muted font-medium"
                  }`}
                >
                  <div className="flex justify-between relative z-10">
                    <span>{opt.text}</span>
                    {hasVoted && <span className="text-muted-foreground font-medium">{percentage}%</span>}
                  </div>
                  {hasVoted && (
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      className="absolute inset-y-0 left-0 bg-primary/10 -z-10"
                    />
                  )}
                </button>
              </div>
            );
          })}
          <div className="text-xs text-muted-foreground mt-2 text-right">
            {pollData.totalVotes} total votes {hasVoted ? "· Thank you for voting!" : ""}
          </div>
        </div>
      );
    }
    return null;
  };

  const ContentWrapper = fullView ? "div" : Link;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        whileHover={!fullView ? { y: -2 } : {}}
      >
        <Card className="rounded-2xl border-border/40 shadow-sm bg-card/60 backdrop-blur-xl overflow-hidden hover:shadow-md transition-all duration-300">
          <CardHeader className="py-4 px-5 flex flex-row items-center justify-between space-y-0">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10 ring-2 ring-primary/10">
                <AvatarImage src={author.avatar} alt={author.name} />
                <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold tracking-tight">{author.name}</h4>
                  <span className="text-xs text-muted-foreground hidden sm:inline-block">· {author.jobTitle}</span>
                </div>
                <div className="text-xs text-muted-foreground">
                  {formatTime(post.createdAt)} in{" "}
                  <Link href={`/communities/${post.communityId}`} className="hover:text-primary transition-colors font-medium">
                    {mockStore.getCommunityById(post.communityId)?.name}
                  </Link>
                </div>
              </div>
            </div>
            {isOwner && (
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mr-2"
                onClick={(e) => {
                  e.preventDefault();
                  setIsDeleteDialogOpen(true);
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </CardHeader>
          
          {/* Post Content */}
          <ContentWrapper 
            href={fullView ? '#' : `/communities/${post.communityId}/post/${post.id}`}
            className={fullView ? '' : 'cursor-pointer block'}
          >
            <CardContent className="px-5 pb-2">
              <h3 className="text-xl font-bold tracking-tight mb-2 leading-tight">{post.title}</h3>
              {post.type !== "poll" && (
                <p className={`text-muted-foreground text-sm leading-relaxed ${!fullView ? "line-clamp-3" : ""}`}>
                  {post.content}
                </p>
              )}
              
              {/* Media Output */}
              {renderMedia()}
              
            </CardContent>
          </ContentWrapper>
          
          <CardFooter className="px-5 py-3 border-t border-border/30 bg-muted/10 flex items-center justify-between">
            <div className="flex items-center gap-1 sm:gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLike}
                className={`gap-1.5 rounded-full px-3 transition-colors ${
                  isLiked ? "text-primary bg-primary/10 hover:bg-primary/20" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <ThumbsUp className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
                <span className="font-medium text-xs sm:text-sm">{likesCount}</span>
              </Button>
              
              <Link href={`/communities/${post.communityId}/post/${post.id}`}>
                <Button variant="ghost" size="sm" className="gap-1.5 rounded-full px-3 text-muted-foreground hover:bg-muted transition-colors">
                  <MessageSquare className="h-4 w-4" />
                  <span className="font-medium text-xs sm:text-sm">{post.commentsCount} Comments</span>
                </Button>
              </Link>
            </div>
            
            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:bg-muted transition-colors">
              <Share2 className="h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </motion.div>

      <ConfirmDeleteDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        onConfirm={handleDelete}
      />
    </>
  );
}
