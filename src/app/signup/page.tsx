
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

export default function SignupPage() {
  const { t } = useLanguage();

  return (
    <div
      className="w-full h-full bg-cover bg-center bg-no-repeat p-8 flex items-center justify-center"
      style={{
        backgroundImage: "url('https://picsum.photos/seed/signup-bg/1920/1080')",
      }}
      data-ai-hint="farm sunrise"
    >
      <Card className="mx-auto max-w-sm bg-white/90 dark:bg-black/90">
        <CardHeader>
          <CardTitle className="text-2xl font-headline">{t('signUp')}</CardTitle>
          <CardDescription>
            {t('signUpDescription')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <div className="grid gap-2">
                <Label htmlFor="full-name">{t('fullName')}</Label>
                <Input id="full-name" placeholder="John Doe" required />
            </div>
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
                <Label htmlFor="password">{t('password')}</Label>
                <Input id="password" type="password" required />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="confirm-password">{t('confirmPassword')}</Label>
                <Input id="confirm-password" type="password" required />
            </div>
            <Button type="submit" className="w-full">
              {t('createAccount')}
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            {t('alreadyHaveAccount')}{" "}
            <Link href="/login" className="underline">
              {t('signIn')}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
