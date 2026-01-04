import { Router } from 'express';
import { getDirections, decodePolyline, sampleRoutePoints } from '../services/google.js';
import { getRouteAirQuality, getRouteColor, getAqiCategory } from '../services/airQuality.js';
import { generateAllRouteExplanations } from '../services/claude.js';

const router = Router();

/**
 * GET /api/routes
 * Get routes between origin and destination with AQI data
 */
router.get('/', async (req, res, next) => {
  try {
    const { origin, destination, mode = 'car' } = req.query;

    if (!origin || !destination) {
      return res.status(400).json({ error: 'origin and destination are required' });
    }

    console.log(`Fetching routes: ${origin} -> ${destination} (${mode})`);

    // Step 1: Get directions from Google
    const directions = await getDirections(origin, destination, mode);
    console.log(`Found ${directions.length} route(s)`);

    // Step 2: For each route, sample points and get AQI
    const routesWithAqi = await Promise.all(
      directions.map(async (route, index) => {
        // Decode polyline to coordinates
        const coordinates = decodePolyline(route.polyline);

        // Sample points along the route (every 500m)
        const samplePoints = sampleRoutePoints(coordinates, 500);
        console.log(`Route ${index + 1}: ${samplePoints.length} sample points`);

        // Get AQI for sample points
        let aqiData;
        try {
          aqiData = await getRouteAirQuality(samplePoints);
        } catch (err) {
          console.warn(`Failed to get AQI for route ${index + 1}:`, err.message);
          // Use fallback data if AQI fetch fails
          aqiData = {
            avgAqi: 100,
            maxAqi: 100,
            minAqi: 100,
            aqiCategory: 'Moderate',
            aqiReadings: [],
            pollutants: { pm25: 35, pm10: 50, no2: 30, o3: 50 },
            sampleCount: 0,
          };
        }

        return {
          ...route,
          coordinates,
          ...aqiData,
          color: getRouteColor(aqiData.avgAqi),
        };
      })
    );

    // Step 3: Sort routes by AQI (healthiest first)
    routesWithAqi.sort((a, b) => a.avgAqi - b.avgAqi);

    // Step 4: Add rankings and healthiest flag
    const rankedRoutes = routesWithAqi.map((route, index) => ({
      ...route,
      id: index + 1,
      name: index === 0 ? `Via ${route.summary} (Healthiest)` : `Via ${route.summary}`,
      isHealthiest: index === 0,
      rank: index + 1,
    }));

    // Step 5: Generate explanations using Claude (async, don't block response)
    try {
      const explanations = await generateAllRouteExplanations(
        rankedRoutes,
        origin,
        destination,
        mode
      );
      rankedRoutes.forEach((route, i) => {
        route.explanation = explanations[i];
      });
    } catch (err) {
      console.warn('Failed to generate explanations:', err.message);
      // Add fallback explanations
      rankedRoutes.forEach((route) => {
        route.explanation = `This route has an average AQI of ${route.avgAqi} (${route.aqiCategory}). ${
          route.isHealthiest ? 'This is the healthiest option available.' : ''
        }`;
      });
    }

    res.json({
      routes: rankedRoutes,
      origin,
      destination,
      mode,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
