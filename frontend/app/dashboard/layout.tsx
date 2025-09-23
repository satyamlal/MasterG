"use client";
import { ReactNode } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      <Sidebar />
      <div className="flex-1">
        <div className="lg:hidden border-b bg-background/60">
          <div className="container py-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm">
                  <Menu className="h-4 w-4 mr-2" /> Menu
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <Sidebar variant="mobile" />
              </SheetContent>
            </Sheet>
          </div>
        </div>
        <div className="container py-6">{children}</div>
      </div>
    </div>
  );
}
