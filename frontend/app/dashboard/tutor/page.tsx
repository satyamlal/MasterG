"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function TutorDashboard() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/auth/login");
      return;
    }

    // Check if user is a tutor
    const userData = localStorage.getItem("user");
    if (userData) {
      const user = JSON.parse(userData);
      if (user.role !== "tutor") {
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
          Welcome to Tutor Dashboard! 👨‍🏫
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Your MasterG tutor dashboard is ready to use.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="bg-card p-6 rounded-xl border border-border">
          <div className="text-3xl mb-4">🔍</div>
          <h3 className="font-semibold text-lg mb-2">Browse Requirements</h3>
          <p className="text-muted-foreground">
            Find tutoring opportunities that match your skills.
          </p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border">
          <div className="text-3xl mb-4">📋</div>
          <h3 className="font-semibold text-lg mb-2">My Applications</h3>
          <p className="text-muted-foreground">
            Track your application status and responses.
          </p>
        </div>
        <div className="bg-card p-6 rounded-xl border border-border">
          <div className="text-3xl mb-4">👤</div>
          <h3 className="font-semibold text-lg mb-2">Profile</h3>
          <p className="text-muted-foreground">
            Manage your professional profile and credentials.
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
