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
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function NavMenu() {
  const pathname = usePathname();

  const menuItems = [
    {
      href: "/",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/disease-prediction",
      label: "Disease Prediction",
      icon: ScanLine,
    },
    {
      href: "/personalized-advice",
      label: "Personalized Advice",
      icon: Bot,
    },
     {
      href: "/chatbot",
      label: "Agri-Chatbot",
      icon: MessageCircle,
    },
    {
      href: "/community",
      label: "Community Forum",
      icon: MessageSquare,
    },
    {
        href: "/history",
        label: "History",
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
