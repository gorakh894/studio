
"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { Bot, User, ClipboardCopy } from "lucide-react";
import { getPersonalizedAdvice } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useLanguage();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? t('generatingAdvice') : t('getAdvice')}
    </Button>
  );
}

export default function PersonalizedAdvicePage() {
  const [state, formAction] = useActionState(
    getPersonalizedAdvice,
    initialState
  );
  const { toast } = useToast();
  const { t } = useLanguage();
  
  const handleCopy = () => {
    if (state.data?.advice) {
      navigator.clipboard.writeText(state.data.advice);
      toast({
        title: t('copiedToClipboard'),
        description: t('adviceCopied'),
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
      style={{ backgroundImage: "url('https://picsum.photos/seed/advice-bg/1200/800')" }}
      data-ai-hint="farmer tractor"
    >
    <div className="container mx-auto p-0">
      <div className="mb-6 bg-white/80 dark:bg-black/80 p-4 rounded-lg">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          {t('personalizedAdviceTitle')}
        </h1>
        <p className="text-muted-foreground">
          {t('personalizedAdviceDescription')}
        </p>
      </div>

       <div
        className={cn(
          "grid gap-8 items-start",
          state.data ? "md:grid-cols-2" : "md:grid-cols-1 justify-center"
        )}
      >
         <Card className={cn("shadow-lg bg-white/90 dark:bg-black/90", !state.data && "max-w-xl mx-auto w-full")}>
          <CardHeader>
            <CardTitle>{t('yourFarmingDetails')}</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="query">{t('yourQuestion')}</Label>
                <Textarea
                  id="query"
                  name="query"
                  placeholder={t('yourQuestionPlaceholder')}
                  className="min-h-[100px]"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cropType">{t('cropType')}</Label>
                <Input
                  id="cropType"
                  name="cropType"
                  placeholder={t('cropTypePlaceholder')}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="region">{t('region')}</Label>
                <Input
                  id="region"
                  name="region"
                  placeholder={t('regionPlaceholder')}
                  required
                />
              </div>
              <div className="flex justify-end pt-2">
                <SubmitButton />
              </div>
            </form>
          </CardContent>
        </Card>

        {state.data && (
          <Card className="shadow-lg sticky top-24 bg-white/90 dark:bg-black/90">
            <CardHeader>
               <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2 text-2xl font-bold tracking-tight font-headline">
                    <Bot className="h-6 w-6 text-primary" />
                    {t('aiAdvice')}
                  </CardTitle>
                  <CardDescription>
                    {t('aiAdviceDescription')}
                  </CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={handleCopy}>
                  <ClipboardCopy className="h-5 w-5" />
                  <span className="sr-only">{t('copyAdvice')}</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose prose-stone dark:prose-invert max-w-none text-foreground whitespace-pre-wrap font-body">
                {state.data.advice}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
    </div>
  );
}
