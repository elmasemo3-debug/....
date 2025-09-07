import express from 'express';
import { storage } from './storage.ts';
import { insertContactFormSchema } from '../shared/schema.ts';

const router = express.Router();

// Get all kitchen types
router.get('/kitchen-types', async (req, res) => {
  try {
    const kitchenTypes = await storage.getKitchenTypes();
    res.json(kitchenTypes);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch kitchen types' });
  }
});

// Get kitchen type by ID
router.get('/kitchen-types/:id', async (req, res) => {
  try {
    const kitchenType = await storage.getKitchenTypeById(req.params.id);
    if (!kitchenType) {
      return res.status(404).json({ error: 'Kitchen type not found' });
    }
    res.json(kitchenType);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch kitchen type' });
  }
});

// Get all gallery images
router.get('/gallery', async (req, res) => {
  try {
    const category = req.query.category as string;
    const images = category 
      ? await storage.getGalleryImagesByCategory(category)
      : await storage.getGalleryImages();
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch gallery images' });
  }
});

// Submit contact form
router.post('/contact', async (req, res) => {
  try {
    const validatedData = insertContactFormSchema.parse(req.body);
    const result = await storage.submitContactForm(validatedData);
    res.status(201).json({ message: 'Poruka je uspješno poslana!', data: result });
  } catch (error) {
    if (error instanceof Error) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Failed to submit contact form' });
    }
  }
});

export default router;