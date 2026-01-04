import { Router } from 'express';
import { chat, generateRouteExplanation } from '../services/claude.js';

const router = Router();

/**
 * POST /api/chat
 * Chat with the air quality assistant
 */
router.post('/', async (req, res, next) => {
  try {
    const { message, context } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'message is required' });
    }

    const response = await chat(message, context || {});

    res.json({
      message: response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/chat/explain
 * Generate explanation for a specific route
 */
router.post('/explain', async (req, res, next) => {
  try {
    const { routeData } = req.body;

    if (!routeData) {
      return res.status(400).json({ error: 'routeData is required' });
    }

    const explanation = await generateRouteExplanation(routeData);

    res.json({
      explanation,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
});

export default router;
