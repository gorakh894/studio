
"use client";

import { useState, useEffect, useRef, useActionState } from "react";
import { useFormStatus } from "react-dom";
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
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? t('analyzing') : t('predictDisease')}
    </Button>
  );
}

export default function DiseasePredictionPage() {
  const { t, language } = useLanguage();
  const [state, formAction] = useActionState(
    predictCropDiseaseAction,
    initialState
  );
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    // Create a new FormData and set the file
    if (inputRef.current) {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        inputRef.current.files = dataTransfer.files;
    }

    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles && droppedFiles.length > 0) {
      const droppedFile = droppedFiles[0];
      if (droppedFile.type.startsWith("image/")) {
        setFile(droppedFile);
      } else {
        toast({
            variant: "destructive",
            title: t('invalidFileType'),
            description: t('pleaseDropImage'),
        });
      }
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

  const clearFile = () => {
      setFile(null);
      if(inputRef.current) {
          inputRef.current.value = "";
      }
  }


  return (
     <div
      className="bg-cover bg-center bg-no-repeat p-8 rounded-lg"
      style={{ backgroundImage: "url('https://picsum.photos/seed/disease-bg/1200/800')" }}
      data-ai-hint="close up plant leaf"
    >
    <div className="container mx-auto p-0">
      <div className="mb-6 bg-white/80 dark:bg-black/80 p-4 rounded-lg">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          {t('diseasePredictionTitle')}
        </h1>
        <p className="text-muted-foreground">
          {t('diseasePredictionDescription')}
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
            <CardTitle>{t('uploadCropImage')}</CardTitle>
          </CardHeader>
          <form action={formAction}>
            <CardContent className="space-y-4">
              {!preview && (
                 <div
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                  className={cn(
                    "border-2 border-dashed border-muted-foreground/30 rounded-lg p-8 text-center cursor-pointer transition-colors",
                    isDragging ? "bg-accent" : "bg-transparent"
                  )}
                  onClick={() => inputRef.current?.click()}
                >
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <UploadCloud className="h-10 w-10" />
                    <p className="font-semibold">{t('dragAndDrop')}</p>
                    <p className="text-sm">{t('orClickToBrowse')}</p>
                  </div>
                </div>
              )}
               <Input
                    ref={inputRef}
                    id="crop-image"
                    name="crop-image"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    required
                    className="hidden"
                />
                 <Input
                  type="hidden"
                  name="language"
                  value={language}
                />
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
                    onClick={clearFile}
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
          <Card className="shadow-lg bg-white/90 dark:bg-black/90">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Bot className="h-6 w-6 text-primary" />
                {t('analysisResult')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <Leaf className="h-5 w-5 text-accent" />
                  {t('predictedDisease')}
                </h3>
                <p className="text-lg font-bold text-primary">
                  {state.data.diseasePrediction}
                </p>
              </div>

              <div>
                <h3 className="font-semibold flex items-center gap-2 mb-2">
                  <ShieldCheck className="h-5 w-5 text-accent" />
                  {t('confidenceScore')}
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
                  {t('recommendations')}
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
    </div>
  );
}
