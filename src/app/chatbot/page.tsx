
"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, User, Send, Loader2 } from "lucide-react";
import { agriChat } from "@/ai/flows/agri-chatbot";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";

interface Message {
  role: "user" | "bot";
  content: string;
}

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await agriChat({ query: input });
      const botMessage: Message = { role: "bot", content: response.reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error: any) {
      console.error("Failed to get response from AI:", error);
      let errorMessageContent = t('chatbotError');
      if (error.message && error.message.includes('503')) {
        errorMessageContent = t('chatbotOverloaded');
      }
      const errorMessage: Message = {
        role: "bot",
        content: errorMessageContent,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  
    useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  return (
    <div
      className="bg-cover bg-center bg-no-repeat p-8 rounded-lg"
      style={{ backgroundImage: "url('https://picsum.photos/seed/chatbot-bg/1200/800')" }}
      data-ai-hint="wheat field"
    >
    <div className="container mx-auto p-0 h-[calc(100vh-120px)] flex flex-col">
       <div className="mb-6 p-4 rounded-lg text-background">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          {t('chatbotPageTitle')}
        </h1>
        <p className="text-background/80">
          {t('chatbotPageDescription')}
        </p>
      </div>

      <Card className="flex-1 flex flex-col shadow-lg bg-white/90 dark:bg-black/90">
        <CardContent className="flex-1 p-0 flex flex-col">
           <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
            <div className="space-y-6">
              {messages.map((message, index) => (
                <div
                  key={index}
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
                      "max-w-md rounded-lg px-4 py-3",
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
              ))}
              {isLoading && (
                 <div className="flex items-start gap-4">
                    <Avatar className="h-9 w-9 border">
                       <AvatarImage src="/bot-avatar.png" alt="AI" />
                      <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                    <div className="max-w-md rounded-lg px-4 py-3 bg-muted flex items-center">
                        <Loader2 className="h-5 w-5 animate-spin text-primary" />
                    </div>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="p-4 border-t">
          <form onSubmit={handleSendMessage} className="w-full flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('inputPlaceholder')}
              className="flex-1"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
              <span className="sr-only">{t('send')}</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
    </div>
  );
}
