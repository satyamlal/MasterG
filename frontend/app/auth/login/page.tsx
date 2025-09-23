"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { api } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  rememberMe: z.boolean().optional(),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);

    try {
      const response = await api.post("/auth/login", data);

      if (response.data.success) {
        // Store user data and token
        localStorage.setItem("token", response.data.data.accessToken);
        localStorage.setItem("user", JSON.stringify(response.data.data.user));

        toast.success("Login successful!");

        // Redirect based on user role
        const userRole = response.data.data.user.role;
        if (userRole === "parent") {
          router.push("/dashboard/parent");
        } else if (userRole === "tutor") {
          router.push("/dashboard/tutor");
        }
      }
    } catch (error: any) {
      // Demo mode fallback: allow predefined test accounts when API/DB isn't available
      const DEMO_USERS: Record<
        string,
        { password: string; role: "parent" | "tutor"; name: string; id: string }
      > = {
        "parent@demo.com": {
          password: "password123",
          role: "parent",
          name: "Demo Parent",
          id: "demo-parent",
        },
        "tutor@demo.com": {
          password: "password123",
          role: "tutor",
          name: "Demo Tutor",
          id: "demo-tutor",
        },
      };

      const demo = DEMO_USERS[data.email];
      if (demo && data.password === demo.password) {
        const user = {
          id: demo.id,
          email: data.email,
          name: demo.name,
          role: demo.role,
        };
        localStorage.setItem("token", "demo-token");
        localStorage.setItem("user", JSON.stringify(user));
        toast.success("Logged in (demo mode)");
        if (demo.role === "parent") router.push("/dashboard/parent");
        else router.push("/dashboard/tutor");
      } else {
        const message =
          error.response?.data?.message ||
          "Login failed. Please try demo credentials.";
        toast.error(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-saffron-50 to-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-bold text-saffron-700">
            MasterG
          </Link>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            Welcome back!
          </h2>
          <p className="mt-2 text-gray-600">
            Sign in to your account to continue
          </p>
        </div>

        <div className="bg-card text-card-foreground rounded-xl border border-border shadow p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email Address
              </label>
              <Input
                {...register("email")}
                type="email"
                id="email"
                placeholder="Enter your email"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Password
              </label>
              <Input
                {...register("password")}
                type="password"
                id="password"
                placeholder="Enter your password"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center">
              <input
                {...register("rememberMe")}
                id="rememberMe"
                type="checkbox"
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
              <label
                htmlFor="rememberMe"
                className="ml-2 block text-sm text-gray-700"
              >
                Remember me
              </label>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 text-base"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <Link
                href="/auth/signup"
                className="text-orange-600 hover:text-orange-700 font-medium"
              >
                Sign up here
              </Link>
            </p>
            <p className="mt-2 text-sm">
              <Link href="/" className="text-gray-500 hover:text-gray-700">
                ← Back to home
              </Link>
            </p>
          </div>
        </div>

        {/* Demo credentials */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="text-sm font-medium text-blue-900 mb-2">
            Demo Credentials:
          </h3>
          <div className="text-sm text-blue-800 space-y-1">
            <p>
              <strong>Parent:</strong> parent@demo.com / password123
            </p>
            <p>
              <strong>Tutor:</strong> tutor@demo.com / password123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
