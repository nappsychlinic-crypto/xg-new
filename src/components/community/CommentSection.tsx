"use client";

import { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";
import { ThumbsUp, Reply, Trash2, Send } from "lucide-react";
import { Comment } from "@/types/community";
import { mockStore, currentUser } from "@/services/mockData";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/textarea";

// Fallback date formatter
const formatTime = (dateStr: string) => {
  try {
    return formatDistanceToNow(new Date(dateStr), { addSuffix: true });
  } catch {
    return new Date(dateStr).toLocaleDateString();
  }
};

interface CommentSectionProps {
  postId: string;
}

export function CommentSection({ postId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");

  useEffect(() => {
    setComments(mockStore.getComments(postId));
  }, [postId]);

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    const added = mockStore.addComment({
      postId,
      authorId: currentUser.id,
      parentId: null,
      content: newComment.trim(),
    });
    setComments([...comments, added]);
    setNewComment("");
  };

  const handleReply = (parentId: string) => {
    if (!replyContent.trim()) return;
    const added = mockStore.addComment({
      postId,
      authorId: currentUser.id,
      parentId,
      content: replyContent.trim(),
    });
    setComments([...comments, added]);
    setReplyContent("");
    setReplyingTo(null);
  };

  const handleDelete = (commentId: string) => {
    mockStore.deleteComment(commentId);
    setComments(mockStore.getComments(postId)); // refresh
  };

  const topLevel = comments.filter((c) => c.parentId === null);
  
  const renderComment = (comment: Comment, isReply = false) => {
    const author = mockStore.getUserById(comment.authorId);
    if (!author) return null;
    
    const isOwner = currentUser.id === author.id;
    const replies = comments.filter((c) => c.parentId === comment.id);

    return (
      <div key={comment.id} className={`flex gap-3 ${isReply ? "ml-12 mt-4" : "mt-6"}`}>
        <Avatar className="h-8 w-8 mt-1 border border-border/50">
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-2">
          <div className="bg-muted/30 rounded-2xl px-4 py-3 border border-border/40">
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-sm">{author.name}</span>
                <span className="text-xs text-muted-foreground">{author.jobTitle}</span>
              </div>
              <span className="text-xs text-muted-foreground">{formatTime(comment.createdAt)}</span>
            </div>
            <p className="text-sm leading-relaxed">{comment.content}</p>
          </div>
          
          <div className="flex items-center gap-4 px-2">
            <button className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
              <ThumbsUp className="h-3 w-3" /> {comment.likes > 0 ? comment.likes : "Like"}
            </button>
            {!isReply && (
              <button 
                onClick={() => {
                  setReplyingTo(replyingTo === comment.id ? null : comment.id);
                  setReplyContent("");
                }}
                className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
              >
                <Reply className="h-3 w-3" /> Reply
              </button>
            )}
            {isOwner && (
              <button 
                onClick={() => handleDelete(comment.id)}
                className="text-xs font-medium text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
              >
                <Trash2 className="h-3 w-3" /> Delete
              </button>
            )}
          </div>

          {replyingTo === comment.id && (
            <div className="mt-3 flex gap-2 items-start relative before:absolute before:inset-y-0 before:-left-6 before:w-px before:bg-border/50">
              <Avatar className="h-6 w-6 mt-1">
                <AvatarImage src={currentUser.avatar} />
                <AvatarFallback>Me</AvatarFallback>
              </Avatar>
              <div className="flex-1 flex gap-2">
                <Textarea 
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder={`Replying to ${author.name}...`}
                  className="min-h-[40px] text-sm py-2 resize-none rounded-xl"
                  rows={1}
                />
                <Button size="icon" onClick={() => handleReply(comment.id)} disabled={!replyContent.trim()} className="rounded-xl h-10 w-10 shrink-0">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* Render Replies */}
          {replies.length > 0 && (
            <div className="relative before:absolute before:inset-y-0 before:-left-6 before:w-px before:bg-border/40">
              {replies.map(reply => renderComment(reply, true))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="border-t border-border/50 pt-6 mt-2">
      <h4 className="font-semibold text-lg mb-6 flex items-center gap-2">
        Discussion <span className="bg-muted text-muted-foreground text-xs px-2 py-0.5 rounded-full">{comments.length}</span>
      </h4>

      {/* Main Comment Input */}
      <div className="flex gap-4 mb-8">
        <Avatar className="h-10 w-10 border border-border/50 shadow-sm">
          <AvatarImage src={currentUser.avatar} />
          <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 relative group">
          <Textarea 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment... Join the conversation"
            className="min-h-[60px] pb-12 resize-none rounded-xl bg-card border-border/60 transition-all focus:ring-1 focus:ring-primary shadow-sm"
          />
          <div className="absolute right-2 bottom-2">
            <Button size="sm" onClick={handleAddComment} disabled={!newComment.trim()} className="rounded-lg shadow-sm font-medium">
              Comment
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {topLevel.length === 0 ? (
          <div className="text-center py-10 bg-muted/20 rounded-2xl border border-dashed border-border/50">
            <p className="text-muted-foreground text-sm">No comments yet. Be the first to share your thoughts!</p>
          </div>
        ) : (
          topLevel.map(c => renderComment(c))
        )}
      </div>
    </div>
  );
}
