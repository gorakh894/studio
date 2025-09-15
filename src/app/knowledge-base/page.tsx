
"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { Bot, BookOpen, Search, ClipboardCopy } from "lucide-react";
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
  const { t } = useLanguage();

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
       <div className="mb-6 bg-white/80 dark:bg-black/80 p-4 rounded-lg">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          {t('knowledgeBase')}
        </h1>
        <p className="text-muted-foreground">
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
            <form action={formAction}>
                <CardContent>
                    <Input
                        id="query"
                        name="query"
                        placeholder={t('knowledgeBasePlaceholder')}
                        required
                    />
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

