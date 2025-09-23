"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Home, NotebookPen, MessageSquare, Users } from "lucide-react";
import { cn } from "@/lib/utils";

type SidebarProps = { variant?: "desktop" | "mobile" };

export function Sidebar({ variant = "desktop" }: SidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Determine which dashboard we're on and construct a stable base path
  const isTutor = pathname.startsWith("/dashboard/tutor");
  const base = isTutor ? "/dashboard/tutor" : "/dashboard/parent";

  const section = searchParams.get("section") || "overview";

  const items = [
    {
      key: "overview",
      href: { pathname: base },
      label: "Overview",
      icon: Home,
    },
    {
      key: "requirements",
      href: { pathname: base, query: { section: "requirements" } },
      label: "Requirements",
      icon: NotebookPen,
    },
    {
      key: "messages",
      href: { pathname: base, query: { section: "messages" } },
      label: "Messages",
      icon: MessageSquare,
    },
    {
      key: "tutors",
      href: { pathname: base, query: { section: "tutors" } },
      label: "Tutors",
      icon: Users,
    },
  ] as const;

  const baseClasses = "w-64 shrink-0 border-r bg-background/60";
  const visibility = variant === "desktop" ? "hidden lg:block" : "block";

  return (
    <aside className={cn(baseClasses, visibility)}>
      <div className="p-4">
        <div className="mb-4 text-xs font-semibold text-muted-foreground">
          Menu
        </div>
        <nav className="space-y-1">
          {items.map((it) => {
            const Icon = it.icon;
            const active = section === it.key;
            return (
              <Link
                key={it.key}
                href={it.href as any}
                scroll={false}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm",
                  active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {it.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
