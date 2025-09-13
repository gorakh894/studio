
"use client";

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
import { useLanguage } from "@/hooks/use-language";
import Link from "next/link";

export default function LoginPage() {
  const { t } = useLanguage();

  return (
    <div
      className="w-full h-full bg-cover bg-center bg-no-repeat p-8 flex items-center justify-center"
      style={{
        backgroundImage: "url('https://picsum.photos/seed/login-bg/1920/1080')",
      }}
      data-ai-hint="farm sunrise"
    >
      <Card className="mx-auto max-w-sm bg-white/90 dark:bg-black/90">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">{t('signIn')}</CardTitle>
          <CardDescription>
            {t('signInDescription')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="email">{t('email')}</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">{t('password')}</Label>
                <Link
                  href="#"
                  className="ml-auto inline-block text-sm underline"
                >
                  {t('forgotPassword')}
                </Link>
              </div>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full">
              {t('signIn')}
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            {t('dontHaveAccount')}{" "}
            <Link href="/signup" className="underline">
              {t('signUp')}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
