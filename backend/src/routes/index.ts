import { Router } from 'express';
import authRoutes from './auth';

const router = Router();

// API routes
router.use('/auth', authRoutes);

// Demo endpoint for requirements
router.get('/requirements', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: '1',
        title: 'Mathematics Tutor for Class 10',
        subject: 'Mathematics',
        grade: 'Class 10',
        budget: '₹300-400/hour',
        location: 'Mumbai',
        postedDate: '2024-11-20'
      }
    ]
  });
});

// Demo endpoint for subjects
router.get('/subjects', (req, res) => {
  res.json({
    success: true,
    data: [
      { id: 'math', name: 'Mathematics', icon: '📊' },
      { id: 'physics', name: 'Physics', icon: '🔬' },
      { id: 'chemistry', name: 'Chemistry', icon: '⚗️' },
      { id: 'english', name: 'English', icon: '📚' }
    ]
  });
});

export default router;