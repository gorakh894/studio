
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MessageSquare } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import { ForumPost } from "@/lib/data";

export default function CommunityPage() {
  const { t } = useLanguage();
  const forumPosts: ForumPost[] = JSON.parse(t('forum_posts_json'));

  return (
     <div
      className="bg-cover bg-center bg-no-repeat p-8 rounded-lg"
      style={{ backgroundImage: "url('https://picsum.photos/seed/community-bg/1200/800')" }}
      data-ai-hint="group of farmers"
    >
    <div className="container mx-auto p-0">
      <div className="mb-6 bg-white/80 dark:bg-black/80 p-4 rounded-lg">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          {t('communityPageTitle')}
        </h1>
        <p className="text-muted-foreground">
          {t('communityPageDescription')}
        </p>
      </div>

      <div className="grid gap-6">
        {forumPosts.map((post) => (
          <Link href={`/community/${post.id}`} key={post.id} className="block">
            <Card className="hover:border-primary/50 hover:shadow-md transition-all bg-white/90 dark:bg-black/90">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={post.avatar} data-ai-hint="person face" />
                    <AvatarFallback>
                      {post.author.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-xl font-headline">{post.title}</CardTitle>
                    <CardDescription>
                      {t('by')} {post.author} &middot; {post.date}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground line-clamp-2">
                  {post.content}
                </p>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <div className="flex gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MessageSquare className="w-4 h-4" />
                  <span>{post.comments.length} {t('comments')}</span>
                </div>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </div>
    </div>
  );
}
