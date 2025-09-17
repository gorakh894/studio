
"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, User, Send, Loader2, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { agriChat } from "@/ai/flows/agri-chatbot";
import { textToSpeech } from "@/ai/flows/text-to-speech";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
  CardDescription
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";

interface Message {
  role: "user" | "bot";
  content: string;
  audioDataUri?: string;
  timestamp: string;
}

export default function DashboardPage() {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    // Load chat history from localStorage on component mount
    try {
      const savedMessages = localStorage.getItem('chatHistory');
      if (savedMessages) {
        setMessages(JSON.parse(savedMessages));
      }
    } catch (error) {
      console.error("Failed to load chat history from localStorage", error);
    }
  }, []);

  useEffect(() => {
    // Save chat history to localStorage whenever messages change
    try {
      localStorage.setItem('chatHistory', JSON.stringify(messages));
    } catch (error) {
      console.error("Failed to save chat history to localStorage", error);
    }
  }, [messages]);

  useEffect(() => {
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = language;

      recognitionRef.current.onstart = () => {
        setIsRecording(true);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        submitQuery(transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        toast({
          variant: "destructive",
          title: t('voiceError'),
          description: `${t('couldNotUnderstandAudio')} Error: ${event.error}`,
        });
        setIsRecording(false);
      };
    }
  }, [toast, t, language]);
  
  const handleVoiceRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
    } else {
      recognitionRef.current?.start();
    }
  };

  const submitQuery = async (query: string) => {
    if (!query.trim()) return;

    const userMessage: Message = { role: "user", content: query, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await agriChat({ query });
      const botMessage: Message = { role: "bot", content: response.reply, timestamp: new Date().toISOString() };

      if (!isAudioMuted) {
        try {
          const audioResponse = await textToSpeech(response.reply);
          botMessage.audioDataUri = audioResponse.audioDataUri;
        } catch (audioError) {
          console.error("Failed to generate text-to-speech audio:", audioError);
          // Still show the text response even if audio fails
          toast({
            variant: "destructive",
            title: "Audio Generation Failed",
            description: "Could not generate audio. You may have exceeded your API quota.",
          });
        }
      }
      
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
        timestamp: new Date().toISOString()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    submitQuery(input);
  };
  
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }

    const lastMessage = messages[messages.length - 1];
    if (lastMessage?.role === 'bot' && lastMessage.audioDataUri) {
      const audio = new Audio(lastMessage.audioDataUri);
      audioRef.current = audio;
      audio.play();
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };

  }, [messages]);

  return (
    <div
      className="bg-cover bg-center bg-no-repeat p-8 rounded-lg"
      style={{ backgroundImage: "url('https://picsum.photos/seed/dashboard-bg/1200/800')" }}
      data-ai-hint="lush farmland"
    >
    <div className="container mx-auto p-0 h-[calc(100vh-120px)] flex flex-col">
       <div className="mb-6 p-4 rounded-lg text-background">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          {t('agriChatbotTitle')}
        </h1>
        <p className="text-background/80">
          {t('agriChatbotDescription')}
        </p>
      </div>

      <Card className="flex-1 flex flex-col shadow-lg bg-white/90 dark:bg-black/90">
        <CardContent className="flex-1 p-0 flex flex-col">
           <ScrollArea className="flex-1 p-6" ref={scrollAreaRef}>
            <div className="space-y-6">
               {messages.length === 0 && (
                <div className="flex justify-center items-center h-full">
                  <div className="text-center text-muted-foreground">
                    <Bot className="h-12 w-12 mx-auto mb-4" />
                    <p>{t('welcomeToAgriChatbot')}</p>
                    <p>{t('chatbotWelcomeMessage')}</p>
                  </div>
                </div>
              )}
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
             <Button
                type="button"
                size="icon"
                onClick={handleVoiceRecording}
                variant={isRecording ? 'destructive' : 'outline'}
                disabled={!recognitionRef.current || isLoading}
              >
                {isRecording ? <MicOff /> : <Mic />}
                <span className="sr-only">{isRecording ? t('stopRecording') : t('startRecording')}</span>
            </Button>
            <Button
                type="button"
                size="icon"
                onClick={() => setIsAudioMuted(prev => !prev)}
                variant="outline"
              >
                {isAudioMuted ? <VolumeX /> : <Volume2 />}
                <span className="sr-only">{isAudioMuted ? t('unmuteAudio') : t('muteAudio')}</span>
            </Button>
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
