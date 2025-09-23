import { Request, Response, NextFunction } from 'express';
import { logger } from '../utils/logger';

/**
 * Custom security middleware
 */
export const securityMiddleware = (req: Request, res: Response, next: NextFunction) => {
  // Remove potentially dangerous headers
  res.removeHeader('X-Powered-By');

  // Add security headers
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');

  // Log suspicious requests
  const suspiciousPatterns = [
    /\.\.\//, // Path traversal
    /<script/i, // XSS attempts
    /union.*select/i, // SQL injection attempts
    /javascript:/i, // JavaScript injection
  ];

  const userAgent = req.get('User-Agent') || '';
  const url = req.url;
  const body = JSON.stringify(req.body);

  const isSuspicious = suspiciousPatterns.some(pattern => 
    pattern.test(url) || pattern.test(body) || pattern.test(userAgent)
  );

  if (isSuspicious) {
    logger.warn('Suspicious request detected:', {
      ip: req.ip,
      userAgent,
      url,
      method: req.method,
      body: req.body
    });
  }

  next();
};