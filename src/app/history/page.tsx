
"use client";

import { useState, useEffect } from "react";
import { formatDistanceToNow } from 'date-fns';
import { Bot, User, Trash2 } from "lucide-react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";

interface Message {
  role: "user" | "bot";
  content: string;
  timestamp: string;
}

export default function HistoryPage() {
  const [history, setHistory] = useState<Message[]>([]);
  const [isClient, setIsClient] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    setIsClient(true);
    try {
      const savedMessages = localStorage.getItem('chatHistory');
      if (savedMessages) {
        setHistory(JSON.parse(savedMessages));
      }
    } catch (error) {
      console.error("Failed to load chat history from localStorage", error);
    }
  }, []);

  const handleClearHistory = () => {
    try {
      localStorage.removeItem('chatHistory');
      setHistory([]);
    } catch (error) {
      console.error("Failed to clear chat history from localStorage", error);
    }
  };
  
  if (!isClient) {
    return null; 
  }

  return (
    <div
      className="bg-cover bg-center bg-no-repeat p-8 rounded-lg"
      style={{ backgroundImage: "url('https://picsum.photos/seed/history-bg/1200/800')" }}
      data-ai-hint="old barn"
    >
    <div className="container mx-auto p-0">
       <div className="mb-6 flex justify-between items-center p-4 rounded-lg text-background">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">
            {t('historyTitle')}
            </h1>
            <p className="text-background/80">
            {t('historyDescription')}
            </p>
        </div>
         <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="destructive" disabled={history.length === 0}>
                <Trash2 className="h-4 w-4 mr-2" />
                {t('clearHistory')}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{t('areYouSure')}</AlertDialogTitle>
              <AlertDialogDescription>
                {t('clearHistoryWarning')}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
              <AlertDialogAction onClick={handleClearHistory}>{t('continue')}</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <Card className="shadow-lg h-[calc(100vh-200px)] flex flex-col bg-white/90 dark:bg-black/90">
        <CardContent className="flex-1 p-0">
          <ScrollArea className="h-full p-6">
            <div className="space-y-6">
              {history.length === 0 ? (
                 <div className="flex justify-center items-center h-full pt-20">
                  <div className="text-center text-muted-foreground">
                    <Image src="https://storage.googleapis.com/agent-tools-dev.appspot.com/production-tool-assets/logo-1721200055726.png" alt="bot" width="48" height="48" className="mx-auto mb-4" />
                    <p>{t('noHistory')}</p>
                    <p>{t('noHistoryDescription')}</p>
                  </div>
                </div>
              ) : (
                history.map((message, index) => (
                  <div key={index} className="flex flex-col">
                     <div
                      className={cn(
                        "flex items-start gap-4",
                        message.role === "user" ? "justify-end" : ""
                      )}
                    >
                      {message.role === "bot" && (
                        <Avatar className="h-9 w-9 border">
                          <AvatarImage src="/bot-avatar.png" alt="AI" />
                          <AvatarFallback>AI</AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={cn(
                          "max-w-2xl rounded-lg px-4 py-3",
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        )}
                      >
                        <p className="whitespace-pre-wrap font-body">{message.content}</p>
                      </div>
                      {message.role === "user" && (
                        <Avatar className="h-9 w-9 border">
                          <AvatarImage src="https://picsum.photos/seed/farmer/100/100" alt="User" />
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                     <p className={cn("text-xs text-muted-foreground mt-1", message.role === 'user' ? 'text-right' : 'ml-12')}>
                        {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
                    </p>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
    </div>
  );
}
