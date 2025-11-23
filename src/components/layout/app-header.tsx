"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

type AppHeaderProps = {
  title: string;
  className?: string;
};

export function AppHeader({ title, className }: AppHeaderProps) {
  return (
    <header
      className={cn(
        "flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6",
        className
      )}
    >
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="flex-1 text-xl font-semibold tracking-tight md:text-2xl">
        {title}
      </h1>
    </header>
  );
}
