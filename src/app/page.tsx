"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Bot, User, ClipboardCopy } from "lucide-react";
import { getKnowledgeBaseSummary } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? "Analyzing..." : "Analyze Query"}
    </Button>
  );
}

export default function DashboardPage() {
  const [state, formAction] = useFormState(
    getKnowledgeBaseSummary,
    initialState
  );
  const { toast } = useToast();

  const handleCopy = () => {
    if (state.data?.summary) {
      navigator.clipboard.writeText(state.data.summary);
      toast({
        title: "Copied to clipboard!",
        description: "The AI summary has been copied.",
      });
    }
  };

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <div className="container mx-auto p-0">
      <div className="grid gap-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-bold tracking-tight font-headline">
              AI Knowledge Base
            </CardTitle>
            <CardDescription>
              Ask a question about crops, pests, or farming practices to get an
              AI-powered summary.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction} className="space-y-4">
              <div className="flex items-start gap-4">
                <User className="h-6 w-6 text-primary mt-2" />
                <Textarea
                  name="query"
                  placeholder="e.g., What are the best methods for organic pest control in tomato plants?"
                  className="min-h-[100px] flex-1 text-base"
                  required
                />
              </div>
              <div className="flex justify-end">
                <SubmitButton />
              </div>
            </form>
          </CardContent>
        </Card>

        {state.data && (
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="flex items-center gap-2 text-2xl font-bold tracking-tight font-headline">
                    <Bot className="h-6 w-6 text-primary" />
                    AI Summary
                  </CardTitle>
                  <CardDescription>
                    Here is a summary based on our knowledge base.
                  </CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={handleCopy}>
                  <ClipboardCopy className="h-5 w-5" />
                  <span className="sr-only">Copy summary</span>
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
  );
}
