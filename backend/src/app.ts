import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import 'express-async-errors';

import { config } from './config';
import { errorHandler } from './middleware/errorHandler';
import { securityMiddleware } from './middleware/security';
import routes from './routes';
import { logger } from './utils/logger';

const app = express();

// =============================================================================
// SECURITY MIDDLEWARE
// =============================================================================

// Helmet for security headers
app.use(helmet({
  crossOriginEmbedderPolicy: false,
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
}));

// CORS configuration
const corsOptions: cors.CorsOptions = {
  origin: (origin, callback) => {
    const allowedOrigins = config.allowedOrigins;

    // Allow requests with no origin (mobile apps, Postman, etc.)
    if (!origin) return callback(null, true);

    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: [
    'Origin',
    'X-Requested-With',
    'Content-Type',
    'Accept',
    'Authorization',
    'Cache-Control',
    'Pragma'
  ],
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

// Rate limiting
const generalLimiter = rateLimit({
  windowMs: config.rateLimitWindowMs,
  max: config.rateLimitMaxRequests,
  message: {
    error: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(generalLimiter);

// =============================================================================
// GENERAL MIDDLEWARE
// =============================================================================

// Compression middleware
app.use(compression());

// Cookie parser
app.use(cookieParser());

// Body parsers
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
if (config.nodeEnv === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined', {
    stream: {
      write: (message: string) => {
        logger.info(message.trim());
      }
    }
  }));
}

// Custom security middleware
app.use(securityMiddleware);

// Request ID and timestamp
app.use((req: any, res, next) => {
  req.id = Math.random().toString(36).substring(2, 15);
  req.timestamp = new Date().toISOString();
  res.set('X-Request-ID', req.id);
  next();
});

// =============================================================================
// ROUTES
// =============================================================================

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: config.nodeEnv,
    version: '1.0.0'
  });
});

// API routes
app.use(`/api/${config.apiVersion}`, routes);

// API documentation (only in development)
if (config.nodeEnv === 'development') {
  app.get('/api-docs', (req, res) => {
    res.json({
      message: 'MasterG API Documentation',
      version: config.apiVersion,
      endpoints: {
        auth: {
          'POST /api/v1/auth/register': 'Register a new user',
          'POST /api/v1/auth/login': 'Login user',
          'POST /api/v1/auth/logout': 'Logout user',
          'POST /api/v1/auth/refresh': 'Refresh access token',
          'POST /api/v1/auth/forgot-password': 'Request password reset',
          'POST /api/v1/auth/reset-password': 'Reset password',
          'POST /api/v1/auth/verify-email': 'Verify email address'
        },
        parents: {
          'GET /api/v1/parents/profile': 'Get parent profile',
          'PUT /api/v1/parents/profile': 'Update parent profile',
          'POST /api/v1/parents/requirements': 'Create new requirement',
          'GET /api/v1/parents/requirements': 'Get parent requirements',
          'PUT /api/v1/parents/requirements/:id': 'Update requirement',
          'DELETE /api/v1/parents/requirements/:id': 'Delete requirement'
        },
        tutors: {
          'GET /api/v1/tutors/profile': 'Get tutor profile',
          'PUT /api/v1/tutors/profile': 'Update tutor profile',
          'GET /api/v1/tutors/requirements': 'Browse requirements',
          'POST /api/v1/tutors/apply/:requirementId': 'Apply to requirement',
          'GET /api/v1/tutors/applications': 'Get tutor applications'
        }
      }
    });
  });
}

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    error: 'API endpoint not found',
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString()
  });
});

// 404 handler for non-API routes
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
    method: req.method,
    timestamp: new Date().toISOString(),
    message: 'The requested resource was not found on this server.'
  });
});

// Global error handler (Must be last)
app.use(errorHandler);

export default app;