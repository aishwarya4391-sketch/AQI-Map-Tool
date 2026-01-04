import { Router } from 'express';
import { getPlaceAutocomplete, getPlaceDetails } from '../services/google.js';

const router = Router();

/**
 * GET /api/places/autocomplete
 * Get place suggestions for search input
 */
router.get('/autocomplete', async (req, res, next) => {
  try {
    const { input } = req.query;

    if (!input || input.length < 2) {
      return res.json({ predictions: [] });
    }

    const predictions = await getPlaceAutocomplete(input);
    res.json({ predictions });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/places/details
 * Get place details (coordinates) from place ID
 */
router.get('/details', async (req, res, next) => {
  try {
    const { placeId } = req.query;

    if (!placeId) {
      return res.status(400).json({ error: 'placeId is required' });
    }

    const details = await getPlaceDetails(placeId);
    res.json(details);
  } catch (error) {
    next(error);
  }
});

export default router;
