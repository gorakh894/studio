
"use client";
    
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/hooks/use-language";
import { ForumPost } from "@/lib/data";

export default function CommunityPostPage() {
  const params = useParams();
  const { t } = useLanguage();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const forumPosts: ForumPost[] = JSON.parse(t('forum_posts_json'));
  const post = forumPosts.find((p) => p.id === id);
  

  if (!post) {
    notFound();
  }

  return (
    <div
      className="bg-cover bg-center bg-no-repeat p-8 rounded-lg"
      style={{ backgroundImage: "url('https://picsum.photos/seed/community-post-bg/1200/800')" }}
      data-ai-hint="farming community"
    >
    <div className="container mx-auto max-w-4xl p-0">
      <Card className="bg-white/90 dark:bg-black/90">
        <CardHeader>
          <CardTitle className="text-3xl font-bold font-headline">
            {post.title}
          </CardTitle>
          <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={post.avatar} data-ai-hint="person face" />
              <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>
              {t('by')} {post.author} &middot; {post.date}
            </span>
          </div>
           <div className="flex gap-2 pt-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </div>
        </CardHeader>
        <CardContent>
          <div className="prose prose-stone dark:prose-invert max-w-none text-foreground whitespace-pre-wrap font-body text-base">
            {post.content}
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 bg-white/80 dark:bg-black/80 p-6 rounded-lg">
        <h2 className="text-2xl font-bold mb-4 font-headline">{t('comments')} ({post.comments.length})</h2>
        <div className="space-y-6">
          {post.comments.map((comment, index) => (
            <Card key={index} className="bg-background/50">
              <CardHeader className="p-4">
                <div className="flex items-center gap-3">
                   <Avatar className="h-8 w-8">
                    <AvatarImage src={comment.avatar} data-ai-hint="person face" />
                    <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{comment.author}</p>
                    <p className="text-xs text-muted-foreground">{comment.date}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p>{comment.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}
