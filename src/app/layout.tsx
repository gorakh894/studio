
import type { Metadata } from "next";
import { NavMenu } from "@/components/layout/nav-menu";
import { UserNav } from "@/components/layout/user-nav";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import { Leaf } from "lucide-react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button";
import { PanelLeft } from "lucide-react";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { LanguageProvider } from "@/hooks/use-language";


export const metadata: Metadata = {
  title: "KrushiMitra AI",
  description: "AI-Based Farmer Query Support and Advisory System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Code+Pro&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <LanguageProvider>
        <div className="flex min-h-screen w-full flex-col">
          <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-primary text-primary-foreground px-4 md:px-6 z-50">
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="flex items-center gap-2 text-lg font-semibold md:text-base"
              >
                <Leaf className="h-6 w-6 text-primary-foreground" />
                <span className="hidden lg:flex">KrushiMitra AI</span>
                <span className="sr-only">KrushiMitra AI</span>
              </Link>
              <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
                <NavMenu />
              </nav>
            </div>
             <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 md:hidden hover:bg-primary/90"
                >
                  <PanelLeft className="h-5 w-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="bg-primary text-primary-foreground w-4/5">
                <SheetHeader className="p-0 text-left">
                  <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                  <SheetDescription className="sr-only">
                    Main navigation links for the application.
                  </SheetDescription>
                </SheetHeader>
                <nav className="grid gap-6 text-lg font-medium">
                  <Link
                    href="#"
                    className="flex items-center gap-2 text-lg font-semibold text-primary-foreground"
                  >
                    <Leaf className="h-6 w-6" />
                     <span className="sr-only">KrushiMitra AI</span>
                  </Link>
                  <NavMenu />
                </nav>
              </SheetContent>
            </Sheet>
            <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4 justify-end">
              <LanguageSwitcher />
              <UserNav />
            </div>
          </header>
          <main className="flex flex-1 flex-col">
            {children}
          </main>
        </div>
        <Toaster />
        </LanguageProvider>
      </body>
    </html>
  );
}
