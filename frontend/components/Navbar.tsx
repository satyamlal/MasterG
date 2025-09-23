"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, LogIn, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const links = [
  { href: "#features", label: "Features", landing: true },
  { href: "#how-it-works", label: "How It Works", landing: true },
  { href: "/auth/login", label: "Login" },
  { href: "/auth/signup", label: "Get Started", primary: true },
];

export function Navbar() {
  const pathname = usePathname();
  const isLanding = pathname === "/";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="font-bold text-lg">
          <span className="text-saffron-700">Master</span>
          <span className="text-saffron-500">G</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {links.map((l) => {
            const href = isLanding || !l.landing ? l.href : `/${l.href}`;
            const isPrimary = l.primary;
            const isAuth = l.href.startsWith("/auth");
            return isPrimary ? (
              <Button key={l.href} asChild>
                <Link href={href}>{l.label}</Link>
              </Button>
            ) : (
              <Link
                key={l.href}
                href={href}
                className={cn(
                  "text-sm font-medium text-muted-foreground hover:text-foreground",
                  isAuth && ""
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open Menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 mt-8">
                {links.map((l) => {
                  const href = isLanding || !l.landing ? l.href : `/${l.href}`;
                  return (
                    <SheetClose asChild key={l.href}>
                      {l.primary ? (
                        <Button asChild>
                          <Link href={href}>{l.label}</Link>
                        </Button>
                      ) : (
                        <Link className="text-base" href={href}>
                          {l.label}
                        </Link>
                      )}
                    </SheetClose>
                  );
                })}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
