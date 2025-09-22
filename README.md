# MasterJi Online - Modern Tutoring Platform

A comprehensive tutoring marketplace platform that connects students with expert tutors, featuring modern UI, secure authentication, and advanced features.

## 🚀 Features

### For Students & Parents

- **Easy Registration**: Sign up with email, mobile, or username
- **Tutor Discovery**: Find tutors by subject, location, and price range
- **Instant Booking**: Book sessions with real-time availability
- **Secure Payments**: Integrated Razorpay payment gateway
- **Progress Tracking**: Monitor learning progress and achievements
- **Review System**: Rate and review tutors after sessions

### For Tutors

- **Profile Management**: Create detailed profiles with qualifications
- **Availability Management**: Set and manage available time slots
- **Student Connections**: Connect with students (5 free, 20-30 paid)
- **Earning Opportunities**: Earn money through tutoring sessions
- **Subscription Plans**: Premium features for enhanced visibility

### For Administrators

- **User Management**: Manage tutors, parents, and students
- **Content Moderation**: Review and moderate platform content
- **Analytics Dashboard**: Track platform metrics and performance
- **Support System**: Handle user queries and complaints

## 🛠️ Tech Stack

### Frontend

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI, shadcn/ui, NextUI
- **Animations**: Framer Motion
- **State Management**: React Context API
- **Forms**: React Hook Form with Zod validation

### Backend

- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: JWT with bcrypt password hashing
- **Security**: Helmet, CORS, Rate Limiting, XSS Protection
- **File Upload**: Multer for local storage
- **Email**: Nodemailer for notifications
- **Payments**: Razorpay integration

### AI Features

- **Chatbot**: OpenAI GPT integration for FAQs
- **Content Moderation**: AI-powered content filtering
- **Smart Matching**: AI-driven tutor-student matching

## 📁 Project Structure

```
MasterJiOnline/
├── client/                 # Next.js frontend
│   ├── app/               # App Router pages
│   ├── components/        # Reusable UI components
│   ├── lib/              # Utility functions
│   └── public/           # Static assets
├── server/               # Express.js backend
│   ├── src/
│   │   ├── config/       # Database and environment config
│   │   ├── controllers/  # Route controllers
│   │   ├── middleware/   # Custom middleware
│   │   ├── models/       # Database schema
│   │   ├── routes/       # API routes
│   │   ├── services/     # Business logic
│   │   └── utils/        # Utility functions
│   └── uploads/          # File uploads
└── docs/                 # Documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 8+
- PostgreSQL 14+

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd MasterJiOnline
   ```

2. **Install dependencies**

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd MasterJiOnline
   ```

2. **Setup Backend (Server)**

   ```bash
   cd server
   npm install
   cp .env.example .env
   # Edit .env with your PostgreSQL credentials
   ```

3. **Setup Frontend (Client)**

   ```bash
   cd client
   npm install
   cp .env.example .env.local
   # Edit .env.local with your API URLs
   ```

4. **Database Setup**

   ```bash
   # From server directory
   cd server

   # Create database
   createdb masterji_online

   # Run migrations
   npm run db:generate
   npm run db:migrate
   ```

5. **Start Applications**

   **Backend (Terminal 1):**

   ```bash
   cd server
   npm run dev    # Runs on http://localhost:5000
   ```

   **Frontend (Terminal 2):**

   ```bash
   cd client
   npm run dev    # Runs on http://localhost:3000
   ```

## 🔧 Available Scripts

### Server (Backend)

```bash
cd server

npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Lint backend code
npm run type-check   # TypeScript type checking
npm run db:generate  # Generate database migrations
npm run db:migrate   # Run database migrations
npm run db:studio    # Open Drizzle Studio
npm run db:seed      # Seed database with sample data
```

### Client (Frontend)

```bash
cd client

npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Lint frontend code
npm run type-check   # TypeScript type checking
```

## 🔐 Security Features

- **Password Security**: Bcrypt with 12 salt rounds
- **JWT Authentication**: Secure token-based auth
- **Rate Limiting**: 100 requests per minute per IP
- **XSS Protection**: Input sanitization and CSP headers
- **SQL Injection Prevention**: Parameterized queries
- **CSRF Protection**: Anti-CSRF tokens
- **Input Validation**: Server-side validation with Joi
- **Secure Cookies**: HttpOnly, Secure, SameSite

## 💳 Payment Integration

- **Razorpay Integration**: Secure payment processing
- **Subscription Management**: Tutor premium subscriptions
- **Payment Tracking**: Complete payment history
- **Refund Support**: Automated refund processing

## 🤖 AI Features

- **Smart Chatbot**: OpenAI-powered FAQ system
- **Content Moderation**: AI content filtering
- **Smart Recommendations**: AI-driven tutor matching
- **Automated Responses**: Intelligent customer support

## 📱 Responsive Design

- **Mobile First**: Optimized for all devices
- **Dark Mode**: Complete dark/light theme support
- **Accessibility**: WCAG 2.1 compliant
- **Performance**: Optimized for speed and SEO

## 🚀 Deployment

### Vercel (Frontend)

1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically on push

### Render (Backend)

1. Connect your GitHub repository
2. Set build command: `cd server && npm install && npm run build`
3. Set start command: `cd server && npm run start`
4. Configure environment variables

## 📊 Database Schema

The application uses a comprehensive PostgreSQL schema with the following main entities:

- **Users**: Base user accounts
- **Tutors**: Extended tutor profiles
- **Parents**: Student/parent profiles
- **Bookings**: Tutoring sessions
- **Reviews**: Tutor ratings and feedback
- **Payments**: Transaction records
- **Subscriptions**: Tutor premium plans

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the UNLICENSED License.

## 📞 Support

For support and questions:

- Email: support@masterjionline.com
- Documentation: [Link to docs]
- Issues: [GitHub Issues]

---

**MasterJi Online** - Empowering education through technology 🎓
