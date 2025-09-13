"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ScanLine,
  Bot,
  MessageSquare,
  Leaf,
  MessageCircle,
} from "lucide-react";
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "../ui/button";

export function NavMenu() {
  const pathname = usePathname();

  const menuItems = [
    {
      href: "/",
      label: "Dashboard",
      icon: LayoutDashboard,
      tooltip: "Dashboard",
    },
    {
      href: "/disease-prediction",
      label: "Disease Prediction",
      icon: ScanLine,
      tooltip: "Disease Prediction",
    },
    {
      href: "/personalized-advice",
      label: "Personalized Advice",
      icon: Bot,
      tooltip: "Personalized Advice",
    },
     {
      href: "/chatbot",
      label: "Agri-Chatbot",
      icon: MessageCircle,
      tooltip: "Agri-Chatbot",
    },
    {
      href: "/community",
      label: "Community Forum",
      icon: MessageSquare,
      tooltip: "Community Forum",
    },
  ];

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-sidebar-accent hover:bg-sidebar-accent/90"
            asChild
          >
            <Link href="/">
              <Leaf className="size-5 text-sidebar-accent-foreground" />
            </Link>
          </Button>
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-sidebar-foreground">
              AgriAssist AI
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={{ children: item.tooltip }}
                >
                  <item.icon className="size-4" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
