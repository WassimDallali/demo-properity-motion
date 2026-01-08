import express, { Response } from 'express';
import { authenticate } from '../middleware/auth.js';
import { AuthRequest } from '../types/index.js';
import { getAllProperties, getPropertyById, createProperty } from '../models/Property.js';
import upload from '../middleware/upload.js';
import logger from '../utils/logger.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Get all properties
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const properties = await getAllProperties(userId);
    res.json(properties);
  } catch (error) {
    logger.error('Get properties error', error instanceof Error ? error : new Error(String(error)), {
      endpoint: 'GET /properties',
      userId: req.userId,
    });
    res.status(500).json({ message: 'Server error' });
  }
});

// Get property by ID
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const propertyId = parseInt(req.params.id);
    const property = await getPropertyById(propertyId, userId);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property);
  } catch (error) {
    logger.error('Get property error', error instanceof Error ? error : new Error(String(error)), {
      endpoint: `GET /properties/${req.params.id}`,
      userId: req.userId,
      propertyId: req.params.id,
    });
    res.status(500).json({ message: 'Server error' });
  }
});

// Create property
router.post('/', upload.single('image'), async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId!;
    const {
      property_name,
      address,
      city,
      country,
      post_code,
      property_reference,
      property_value,
      property_type,
      access_property,
      property_status,
      dimension,
      bedrooms,
      bathrooms,
      floors,
      parking,
      garden,
      garage,
    } = req.body;

    if (!property_name || !address || !city || !country || !post_code) {
      return res.status(400).json({ message: 'Required fields are missing' });
    }

    // Get image URL if file was uploaded
    let imageUrl: string | undefined;
    if (req.file) {
      // Store the path relative to uploads directory for serving via /uploads route
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const property = await createProperty({
      user_id: userId,
      property_name,
      address,
      city,
      country,
      post_code,
      property_reference,
      property_value: property_value ? parseFloat(property_value) : undefined,
      property_type,
      access_property,
      property_status: property_status || 'Sale',
      dimension: dimension ? parseFloat(dimension) : undefined,
      bedrooms: bedrooms ? parseInt(bedrooms) : undefined,
      bathrooms: bathrooms ? parseInt(bathrooms) : undefined,
      floors: floors ? parseInt(floors) : undefined,
      parking: parking || false,
      garden: garden || false,
      garage: garage || false,
      marketing_percentage: 0,
      compliance_percentage: 0,
      image_url: imageUrl,
    });

    res.status(201).json(property);
  } catch (error) {
    // Handle multer errors
    if (error instanceof Error && error.message.includes('Invalid file type')) {
      return res.status(400).json({ message: error.message });
    }
    if (error instanceof Error && error.message.includes('File too large')) {
      return res.status(400).json({ message: 'File size exceeds 5MB limit' });
    }
    logger.error('Create property error', error instanceof Error ? error : new Error(String(error)), {
      endpoint: 'POST /properties',
      userId: req.userId,
      propertyName: req.body.property_name,
    });
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;

