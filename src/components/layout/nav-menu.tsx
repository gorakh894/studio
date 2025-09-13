
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ScanLine,
  Bot,
  MessageSquare,
  MessageCircle,
  History,
  BookOpen,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/hooks/use-language";

export function NavMenu() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const menuItems = [
    {
      href: "/",
      label: t('dashboard'),
      icon: LayoutDashboard,
    },
    {
      href: "/disease-prediction",
      label: t('diseasePrediction'),
      icon: ScanLine,
    },
    {
      href: "/personalized-advice",
      label: t('personalizedAdvice'),
      icon: Bot,
    },
     {
      href: "/chatbot",
      label: t('agriChatbot'),
      icon: MessageCircle,
    },
    {
      href: "/knowledge-base",
      label: t('knowledgeBase'),
      icon: BookOpen,
    },
    {
      href: "/community",
      label: t('communityForum'),
      icon: MessageSquare,
    },
    {
        href: "/history",
        label: t('history'),
        icon: History,
    }
  ];

  return (
    <>
      {menuItems.map((item) => (
         <Link
          key={item.href}
          href={item.href}
          className={cn("transition-colors flex items-center gap-2",
             pathname === item.href ? "text-primary-foreground font-semibold" : "text-primary-foreground/80 hover:text-primary-foreground"
          )}
        >
          {item.icon && <item.icon className="h-5 w-5" />}
          <span className="text-sm">{item.label}</span>
        </Link>
      ))}
    </>
  );
}
