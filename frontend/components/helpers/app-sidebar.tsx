"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  School,
  Users,
  LogOut,
  Settings2,
  Monitor,
} from "lucide-react";

import { cn } from "@/lib/utils";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/" || href === "/admin") return pathname === href;
    return pathname.startsWith(href);
  };

  const adminMenu = [
    { title: "Settings", url: "/settings", icon: Settings2 },
    { title: "Devices", url: "/devices", icon: Monitor },
    // { title: "universities", url: "/admin/universities", icon: School },
    // { title: "users", url: "/admin/users", icon: Users },
  ];

  return (
    <Sidebar variant="floating">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="group hover:bg-transparent p-0 mb-2">
              <Link href={"/admin"}>
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(37,99,235,0.4)]">
                  <span className="font-bold">SG</span>
                </div>
                <div className="flex flex-col gap-0.5 leading-none transition-transform duration-300 group-hover:translate-x-1">
                  <span className="font-semibold tracking-tight">
                    StudyGate
                  </span>
                  <span className="text-xs text-muted-foreground opacity-80">
                    UserPanel
                  </span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu className="px-2 mt-4 space-y-1.5">
          {adminMenu.map((item) => {
            const active = isActive(item.url);
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  isActive={active}
                  className={cn(
                    "group relative h-10 transition-all duration-300 ease-out hover:bg-blue-50/50 dark:hover:bg-blue-900/20 overflow-hidden",
                    active &&
                      "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
                  )}
                >
                  <Link href={item.url} className="flex items-center gap-3">
                    <div
                      className={cn(
                        "flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-110 group-hover:text-blue-600 dark:group-hover:text-blue-400",
                        active && "text-blue-700 dark:text-blue-300",
                      )}
                    >
                      <item.icon />
                    </div>
                    <span
                      className={cn(
                        "font-medium transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:text-blue-700 dark:group-hover:text-blue-300",
                        active && "text-blue-700 dark:text-blue-300",
                      )}
                    >
                      {item.title}
                    </span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 transition-all duration-300 group hover:pl-3">
              <LogOut className="transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:scale-105" />
              <span>Log Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
