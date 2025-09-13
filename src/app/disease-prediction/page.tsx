"use client";

import { useState, useMemo, useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import Image from "next/image";
import { predictCropDiseaseAction } from "@/lib/actions";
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
import { Label } from "@/components/ui/label";
import { UploadCloud, X, Bot, Leaf, ShieldCheck, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Analyzing..." : "Predict Disease"}
    </Button>
  );
}

export default function DiseasePredictionPage() {
  const [state, formAction] = useFormState(
    predictCropDiseaseAction,
    initialState
  );
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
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
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          AI Crop Disease Prediction
        </h1>
        <p className="text-muted-foreground">
          Upload an image of a crop leaf to get an AI-powered disease
          prediction.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Upload Crop Image</CardTitle>
          </CardHeader>
          <form action={formAction}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="crop-image">Image File</Label>
                <div className="relative">
                  <Input
                    id="crop-image"
                    name="crop-image"
                    type="file"
                    accept="image/*"
                    onChange={onFileChange}
                    required
                    className="p-2 border rounded-md h-auto"
                  />
                </div>
              </div>
              {preview && (
                <div className="relative mt-4">
                  <Image
                    src={preview}
                    alt="Image preview"
                    width={500}
                    height={300}
                    className="rounded-lg object-cover w-full aspect-video"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-2 right-2 h-7 w-7"
                    onClick={() => {
                      setFile(null);
                      const input = document.getElementById('crop-image') as HTMLInputElement;
                      if(input) input.value = '';
                    }}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        {state.data && (
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Bot className="h-6 w-6 text-primary" />
                Analysis Result
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <Leaf className="h-5 w-5 text-accent" />
                  Predicted Disease
                </h3>
                <p className="text-lg font-bold text-primary">
                  {state.data.diseasePrediction}
                </p>
              </div>

              <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <ShieldCheck className="h-5 w-5 text-accent" />
                  Confidence Score
                </h3>
                <div className="flex items-center gap-4">
                  <Progress value={state.data.confidence * 100} className="w-full" />
                  <span className="font-bold text-primary">
                    {(state.data.confidence * 100).toFixed(0)}%
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <Zap className="h-5 w-5 text-accent" />
                  Recommendations
                </h3>
                <p className="text-muted-foreground whitespace-pre-wrap font-body">
                  {state.data.recommendations}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
