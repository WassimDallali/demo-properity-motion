import express, { Response } from 'express';
import { authenticate } from '../middleware/auth.js';
import { AuthRequest } from '../types/index.js';
import { getAllProperties } from '../models/Property.js';
import logger from '../utils/logger.js';

const router = express.Router();

router.use(authenticate);

// Get dashboard data
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const properties = await getAllProperties(userId);

    // Calculate marketing and compliance percentages (average)
    const totalMarketing = properties.reduce((sum, p) => sum + p.marketing_percentage, 0);
    const totalCompliance = properties.reduce((sum, p) => sum + p.compliance_percentage, 0);
    const avgMarketing = properties.length > 0 ? Math.round(totalMarketing / properties.length) : 20;
    const avgCompliance = properties.length > 0 ? Math.round(totalCompliance / properties.length) : 20;

    // Mock bookings data
    const bookings = [
      { id: 1, service_name: 'Service Name', total: 2, status: 'Completed' as const },
      { id: 2, service_name: 'Service Name', total: 1, status: 'Completed' as const },
      { id: 3, service_name: 'Service Name', total: 1, status: 'In progress' as const },
      { id: 4, service_name: 'Service Name', total: 2, status: 'Pending' as const },
    ];

    // Mock service status data
    const upcoming = [
      { id: 1, service_name: 'Test Service Name' },
      { id: 2, service_name: 'Test Service Name' },
      { id: 3, service_name: 'Test Service Name' },
    ];

    const inProgress = [
      { id: 1, service_name: 'Test Service Name' },
    ];

    const completed = [
      { id: 1, service_name: 'Test Service Name' },
      { id: 2, service_name: 'Test Service Name' },
    ];

    res.json({
      marketing: {
        completed: avgMarketing,
        remaining: 100 - avgMarketing,
      },
      compliance: {
        completed: avgCompliance,
        remaining: 100 - avgCompliance,
      },
      bookings,
      upcoming,
      inProgress,
      completed,
    });
  } catch (error) {
    logger.error('Dashboard error', error instanceof Error ? error : new Error(String(error)), {
      endpoint: 'GET /dashboard',
      userId: req.userId,
    });
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

