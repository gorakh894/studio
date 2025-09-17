
"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { Bot, BookOpen, Search, ClipboardCopy, Mic, MicOff } from "lucide-react";
import { getKnowledgeBaseSummary } from "@/lib/actions";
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
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/hooks/use-language";
import { cn } from "@/lib/utils";


const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useLanguage();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? t('searching') : (
          <>
            <Search className="mr-2 h-4 w-4" /> {t('searchKnowledgeBase')}
          </>
      )}
    </Button>
  );
}

export default function KnowledgeBasePage() {
  const [state, formAction] = useActionState(
    getKnowledgeBaseSummary,
    initialState
  );
  const { toast } = useToast();
  const { t, language } = useLanguage();
  const [query, setQuery] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const recognitionRef = useRef<any>(null);
  const formRef = useRef<HTMLFormElement>(null);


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
        setQuery(transcript);
        // Automatically submit form after voice input
         if (formRef.current) {
            const formData = new FormData(formRef.current);
            formData.set('query', transcript);
            formAction(formData);
        }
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
  }, [toast, t, language, formAction]);
  
  const handleVoiceRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
    } else {
      recognitionRef.current?.start();
    }
  };


  const handleCopy = () => {
    if (state.data?.summary) {
      navigator.clipboard.writeText(state.data.summary);
      toast({
        title: t('copiedToClipboard'),
        description: t('summaryCopied'),
      });
    }
  };

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: t('errorOccurred'),
        description: state.error,
      });
    }
  }, [state.error, toast, t]);

  return (
     <div
      className="bg-cover bg-center bg-no-repeat p-8 rounded-lg"
      style={{ backgroundImage: "url('https://picsum.photos/seed/knowledge-bg/1200/800')" }}
      data-ai-hint="library farm"
    >
    <div className="container mx-auto p-0">
       <div className="mb-6 p-4 rounded-lg text-background">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          {t('knowledgeBase')}
        </h1>
        <p className="text-background/80">
          {t('knowledgeBaseDescription')}
        </p>
      </div>

       <div className={cn(
          "grid gap-8 items-start",
          state.data ? "md:grid-cols-2" : "md:grid-cols-1 justify-center"
        )}>
        <Card className={cn("shadow-lg bg-white/90 dark:bg-black/90", !state.data && "max-w-xl mx-auto w-full")}>
            <CardHeader>
                <CardTitle>{t('askQuestion')}</CardTitle>
                <CardDescription>{t('askQuestionDescription')}</CardDescription>
            </CardHeader>
            <form ref={formRef} action={formAction}>
                <CardContent>
                    <div className="flex items-center gap-2">
                        <Input
                            id="query"
                            name="query"
                            placeholder={t('knowledgeBasePlaceholder')}
                            required
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                         <Button
                            type="button"
                            size="icon"
                            onClick={handleVoiceRecording}
                            variant={isRecording ? 'destructive' : 'outline'}
                            disabled={!recognitionRef.current}
                        >
                            {isRecording ? <MicOff /> : <Mic />}
                            <span className="sr-only">{isRecording ? t('stopRecording') : t('startRecording')}</span>
                        </Button>
                    </div>
                </CardContent>
                <CardFooter className="justify-end">
                    <SubmitButton />
                </CardFooter>
            </form>
        </Card>

        {state.data && (
           <Card className="shadow-lg sticky top-24 bg-white/90 dark:bg-black/90">
            <CardHeader>
               <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2 text-2xl font-bold tracking-tight font-headline">
                    <Bot className="h-6 w-6 text-primary" />
                    {t('summaryFromAI')}
                  </CardTitle>
                  <CardDescription>
                    {t('summaryFromAIDescription')}
                  </CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={handleCopy}>
                  <ClipboardCopy className="h-5 w-5" />
                  <span className="sr-only">{t('copySummary')}</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose prose-stone dark:prose-invert max-w-none text-foreground whitespace-pre-wrap font-body">
                {state.data.summary}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
    </div>
  );
}
