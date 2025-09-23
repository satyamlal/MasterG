import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { z } from "zod";
import { config } from "../config";
import { logger } from "../utils/logger";

// Validation schemas
const loginSchema = z.object({
  email: z.string().email("Invalid email address").toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  rememberMe: z.boolean().optional().default(false),
});

const registerSchema = z.object({
  email: z.string().email("Invalid email address").toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters"),
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .max(50),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .max(50),
  phone: z.string().regex(/^[\+]?[1-9][\d]{0,15}$/, "Invalid phone number"),
  role: z.enum(["parent", "tutor"]),
});

export class AuthController {
  /**
   * User Login
   */
  async login(req: Request, res: Response): Promise<Response> {
    try {
      const validatedData = loginSchema.parse(req.body);

      // In a real app, you would:
      // 1. Find user in database by email
      // 2. Compare password with hashed password
      // 3. Generate JWT token
      // 4. Return user data and token

      // Demo implementation
      const demoUsers = [
        {
          id: "1",
          email: "parent@demo.com",
          password: "password123",
          role: "parent",
          name: "Demo Parent",
        },
        {
          id: "2",
          email: "tutor@demo.com",
          password: "password123",
          role: "tutor",
          name: "Demo Tutor",
        },
      ];

      const user = demoUsers.find((u) => u.email === validatedData.email);

      if (!user || user.password !== validatedData.password) {
        return res.status(401).json({
          success: false,
          message: "Invalid email or password",
        });
      }

      // Generate JWT token
      const accessToken = jwt.sign(
        {
          userId: user.id,
          email: user.email,
          role: user.role,
        },
        config.jwtSecret as string,
        { expiresIn: config.jwtExpiresIn as any }
      );

      const refreshToken = jwt.sign(
        { userId: user.id },
        config.jwtRefreshSecret as string,
        { expiresIn: config.jwtRefreshExpiresIn as any }
      );

      // Set refresh token as HTTP-only cookie
      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: config.nodeEnv === "production",
        sameSite: "strict",
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      });

      logger.info(`User logged in: ${user.email}`);

      return res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
          user: {
            id: user.id,
            email: user.email,
            role: user.role,
            name: user.name,
          },
          accessToken,
        },
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors.map((err) => ({
            field: err.path.join("."),
            message: err.message,
          })),
        });
      }

      logger.error("Login error:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  /**
   * User Registration
   */
  async register(req: Request, res: Response): Promise<Response> {
    try {
      const validatedData = registerSchema.parse(req.body);

      // In a real app, you would:
      // 1. Check if user already exists
      // 2. Hash the password
      // 3. Create user in database
      // 4. Send verification email

      // Demo implementation
      logger.info(`User registration attempt: ${validatedData.email}`);

      return res.status(201).json({
        success: true,
        message:
          "Registration successful! Please check your email to verify your account.",
        data: {
          user: {
            email: validatedData.email,
            role: validatedData.role,
            name: `${validatedData.firstName} ${validatedData.lastName}`,
          },
        },
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          success: false,
          message: "Validation error",
          errors: error.errors.map((err) => ({
            field: err.path.join("."),
            message: err.message,
          })),
        });
      }

      logger.error("Registration error:", error);
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  /**
   * Logout
   */
  async logout(req: Request, res: Response): Promise<Response> {
    // Clear refresh token cookie
    res.clearCookie("refreshToken");

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  }
}

export const authController = new AuthController();
