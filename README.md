<img alt="MasterG" src="https://img.shields.io/badge/Platform-MasterG-orange" />

# MasterG — Modern Tutoring Platform (Monorepo)

MasterG connects students/parents with expert tutors via a modern Next.js frontend and a secure Node.js/Express API.
It includes role‑based authentication, clean dashboards, and a roadmap toward bookings, payments, subscriptions, and AI.

## What you can do

- Parents/Students: discover tutors, post learning requirements, track progress.
- Tutors: create profiles, browse opportunities, connect with learners.
- Admins (planned): manage users/content and monitor platform health.

## Tech Stack

Frontend: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Radix UI, React Hook Form + Zod.
Backend: Node.js (Express, TypeScript), PostgreSQL/Supabase (ORM planned: Drizzle), JWT/bcrypt, Helmet, CORS.

## Repo Structure

backend/ – Express API (TypeScript)
frontend/ – Next.js app (App Router)

## Demo Accounts

Parent: parent@demo.com / password123
Tutor: tutor@demo.com / password123

## 🌟 Features

### Pages

- **Landing Page** - SEO-optimized with hero section and features
- **Authentication** - Login and signup pages with role selection
- **Parent Dashboard** - For parents to post requirements
- **Tutor Dashboard** - For tutors to browse opportunities

### Components

- Modern UI with Tailwind CSS
- Responsive design for all devices
- Form validation with React Hook Form and Zod
- Toast notifications for user feedback
- Professional saffron color theme

## 🔒 Security Features

- JWT authentication with refresh tokens
- Password hashing with bcrypt
- Rate limiting on all endpoints
- CORS protection
- XSS protection
- Input validation with Zod
- Security headers with Helmet

## Roadmap (soon)

Advanced tutor discovery; booking/availability; payments & tutor subscriptions; ratings/reviews;
progress tracking; admin portal; AI (matching, moderation, FAQ bot).

MasterG — Empowering education through technology 🎓
