"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ParentDashboard() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/auth/login");
      return;
    }

    // Check if user is a parent
    const userData = localStorage.getItem("user");
    if (userData) {
      const user = JSON.parse(userData);
      if (user.role !== "parent") {
        router.push("/auth/login");
        return;
      }
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <div>
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">
          Welcome to Parent Dashboard! 🎉
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Your MasterG parent dashboard is ready to use.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="bg-card p-6 rounded-xl border border-border">
          <div className="text-3xl mb-4">📝</div>
          <h3 className="font-semibold text-lg mb-2">Post Requirements</h3>
          <p className="text-muted-foreground">
            Post your tutoring requirements and find perfect tutors.
          </p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border">
          <div className="text-3xl mb-4">👥</div>
          <h3 className="font-semibold text-lg mb-2">View Applications</h3>
          <p className="text-muted-foreground">
            Review applications from qualified tutors.
          </p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border">
          <div className="text-3xl mb-4">💬</div>
          <h3 className="font-semibold text-lg mb-2">Messages</h3>
          <p className="text-muted-foreground">
            Communicate with tutors directly.
          </p>
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-muted-foreground">
          This is a demo dashboard. In production, this would be connected to
          the backend API.
        </p>
      </div>
    </div>
  );
}
