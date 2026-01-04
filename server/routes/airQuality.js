import { Router } from 'express';
import { getAirQuality, getAqiCategory, getRouteColor } from '../services/airQuality.js';

const router = Router();

/**
 * GET /api/air-quality
 * Get air quality for a single location
 */
router.get('/', async (req, res, next) => {
  try {
    const { lat, lng } = req.query;

    if (!lat || !lng) {
      return res.status(400).json({ error: 'lat and lng are required' });
    }

    const aqiData = await getAirQuality(parseFloat(lat), parseFloat(lng));

    // Convert OWM AQI to US EPA scale for consistency
    const pm25 = aqiData.components.pm2_5;
    let usAqi;
    if (pm25 <= 12) usAqi = Math.round((pm25 / 12) * 50);
    else if (pm25 <= 35.4) usAqi = Math.round(50 + ((pm25 - 12) / 23.4) * 50);
    else if (pm25 <= 55.4) usAqi = Math.round(100 + ((pm25 - 35.4) / 20) * 50);
    else if (pm25 <= 150.4) usAqi = Math.round(150 + ((pm25 - 55.4) / 95) * 50);
    else if (pm25 <= 250.4) usAqi = Math.round(200 + ((pm25 - 150.4) / 100) * 100);
    else usAqi = Math.round(300 + ((pm25 - 250.4) / 100) * 100);

    res.json({
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      aqi: usAqi,
      owmAqi: aqiData.aqi,
      category: getAqiCategory(usAqi),
      color: getRouteColor(usAqi),
      pollutants: {
        pm25: Math.round(aqiData.components.pm2_5 * 10) / 10,
        pm10: Math.round(aqiData.components.pm10 * 10) / 10,
        no2: Math.round(aqiData.components.no2 * 10) / 10,
        o3: Math.round(aqiData.components.o3 * 10) / 10,
        co: Math.round(aqiData.components.co * 10) / 10,
        so2: Math.round(aqiData.components.so2 * 10) / 10,
      },
      timestamp: new Date(aqiData.dt * 1000).toISOString(),
    });
  } catch (error) {
    next(error);
  }
});

export default router;
