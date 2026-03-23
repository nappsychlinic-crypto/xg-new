"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { PlusCircle, Trash2, Image as ImageIcon, Video, AlignLeft, BarChart2 } from "lucide-react";

import { PostType } from "@/types/community";
import { mockStore } from "@/services/mockData";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent } from "@/components/ui/Card";

const postSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters.").max(100, "Title is too long."),
  content: z.string().min(10, "Content must be at least 10 characters."),
  type: z.enum(["text", "image", "video", "poll"] as const),
  mediaUrl: z.string().url("Must be a valid URL starting with http/https").optional().or(z.literal("")),
  pollOptions: z.array(
    z.object({ value: z.string().min(1, "Option cannot be empty") })
  ).optional()
}).superRefine((data, ctx) => {
  if (data.type === "image" || data.type === "video") {
    if (!data.mediaUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Media URL is required for Image/Video posts.",
        path: ["mediaUrl"],
      });
    }
  }
  if (data.type === "poll") {
    if (!data.pollOptions || data.pollOptions.length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "At least two poll options are required.",
        path: ["pollOptions"],
      });
    }
  }
});

type PostFormValues = z.infer<typeof postSchema>;

interface CreatePostFormProps {
  communityId: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export function CreatePostForm({ communityId, onSuccess, onCancel }: CreatePostFormProps) {
  const [activeTab, setActiveTab] = useState<PostType>("text");

  const form = useForm<PostFormValues>({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      content: "",
      type: "text",
      mediaUrl: "",
      pollOptions: [{ value: "" }, { value: "" }]
    },
  });

  const { fields: pollFields, append: appendPollOption, remove: removePollOption } = useFieldArray({
    name: "pollOptions",
    control: form.control,
  });

  const handleTabChange = (type: PostType) => {
    setActiveTab(type);
    form.setValue("type", type);
    form.clearErrors(); // clear errors on tab switch
  };

  function onSubmit(data: PostFormValues) {
    const { title, content, type, pollOptions } = data;
    
    // Convert current user from mockStore
    const authorId = mockStore.getUsers()[0].id; // We use the first user as current user

    let initialPoll;
    if (type === "poll" && pollOptions) {
      initialPoll = {
        question: title,
        options: pollOptions.filter(o => o.value.trim() !== "").map((o, i) => ({
          id: `opt_new_${i}`,
          text: o.value,
          votes: 0
        }))
      };
    }

    mockStore.createPost({
      authorId,
      communityId,
      title,
      content,
      type,
      mediaUrl: data.mediaUrl || undefined,
    }, initialPoll);

    onSuccess();
  }

  return (
    <Card className="border-border/50 shadow-lg bg-card/95 backdrop-blur overflow-hidden rounded-xl">
      <div className="flex border-b border-border/50 p-2 gap-2 bg-muted/10 overflow-x-auto">
        <Button 
          type="button" 
          onClick={() => handleTabChange("text")} 
          variant={activeTab === "text" ? "secondary" : "ghost"} 
          className="rounded-full transition-all text-sm gap-2"
        >
          <AlignLeft className="w-4 h-4" /> Text
        </Button>
        <Button 
          type="button" 
          onClick={() => handleTabChange("image")} 
          variant={activeTab === "image" ? "secondary" : "ghost"} 
          className="rounded-full transition-all text-sm gap-2"
        >
          <ImageIcon className="w-4 h-4" /> Image
        </Button>
        <Button 
          type="button" 
          onClick={() => handleTabChange("video")} 
          variant={activeTab === "video" ? "secondary" : "ghost"} 
          className="rounded-full transition-all text-sm gap-2"
        >
          <Video className="w-4 h-4" /> Video
        </Button>
        <Button 
          type="button" 
          onClick={() => handleTabChange("poll")} 
          variant={activeTab === "poll" ? "secondary" : "ghost"} 
          className="rounded-full transition-all text-sm gap-2"
        >
          <BarChart2 className="w-4 h-4" /> Poll
        </Button>
      </div>

      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input placeholder={activeTab === "poll" ? "Ask a question..." : "An interesting title"} className="text-lg font-semibold px-4 py-6 rounded-xl bg-background border-border/60 focus-visible:ring-primary shadow-sm" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {(activeTab === "image" || activeTab === "video") && (
              <FormField
                control={form.control}
                name="mediaUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input placeholder={`https://... (URL to ${activeTab})`} className="rounded-xl bg-background border-border/60" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea 
                      placeholder={activeTab === "poll" ? "Add context to your poll..." : "What are your thoughts?"} 
                      className="min-h-[120px] resize-y rounded-xl bg-background border-border/60 focus-visible:ring-primary shadow-sm" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {activeTab === "poll" && (
              <div className="space-y-3 pt-2">
                <FormLabel className="text-sm font-semibold text-foreground">Poll Options</FormLabel>
                {pollFields.map((field, index) => (
                  <FormField
                    key={field.id}
                    control={form.control}
                    name={`pollOptions.${index}.value`}
                    render={({ field: formField }) => (
                      <FormItem>
                        <FormControl>
                          <div className="flex items-center gap-2">
                            <Input placeholder={`Option ${index + 1}`} className="rounded-xl flex-1 focus-visible:ring-primary" {...formField} />
                            {index >= 2 && (
                              <Button type="button" variant="ghost" size="icon" onClick={() => removePollOption(index)} className="text-muted-foreground hover:text-destructive shrink-0">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
                {pollFields.length < 6 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-2 rounded-xl border-dashed gap-2 hover:bg-muted"
                    onClick={() => appendPollOption({ value: "" })}
                  >
                    <PlusCircle className="h-4 w-4" />
                    Add Option
                  </Button>
                )}
                {form.formState.errors.pollOptions?.root && (
                  <p className="text-sm font-medium text-destructive mt-1">{form.formState.errors.pollOptions.root.message}</p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
              <Button type="button" variant="ghost" onClick={onCancel} className="rounded-xl font-medium">
                Cancel
              </Button>
              <Button type="submit" className="rounded-xl px-6 font-semibold shadow-md pointer-events-auto">
                Post
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
