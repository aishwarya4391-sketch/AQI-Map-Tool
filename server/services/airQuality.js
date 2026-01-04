// OpenWeatherMap Air Pollution API Service
import { airQualityCache, CACHE_TTL, generateCacheKey } from '../utils/cache.js';

// Read API key lazily to ensure dotenv has loaded
function getApiKey() {
  return process.env.OPENWEATHERMAP_API_KEY;
}

/**
 * Get air quality data for a single point (with caching)
 */
export async function getAirQuality(lat, lng) {
  // Round coordinates to reduce cache misses for nearby points
  const roundedLat = Math.round(lat * 100) / 100;
  const roundedLng = Math.round(lng * 100) / 100;
  const cacheKey = generateCacheKey('aqi', roundedLat, roundedLng);

  // Check cache first
  const cached = airQualityCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const url = new URL('http://api.openweathermap.org/data/2.5/air_pollution');
  url.searchParams.set('lat', lat);
  url.searchParams.set('lon', lng);
  url.searchParams.set('appid', getApiKey());

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Air Quality API error: ${data.message || response.statusText}`);
  }

  const pollution = data.list[0];
  const result = {
    aqi: pollution.main.aqi, // 1-5 scale from OWM
    components: pollution.components,
    dt: pollution.dt,
  };

  // Cache the result
  airQualityCache.set(cacheKey, result, CACHE_TTL.AIR_QUALITY);

  return result;
}

/**
 * Get air quality for multiple points along a route
 */
export async function getRouteAirQuality(samplePoints) {
  // Fetch AQI for all sample points in parallel
  const aqiPromises = samplePoints.map((point) =>
    getAirQuality(point.lat, point.lng).catch((err) => {
      console.warn(`Failed to get AQI for point (${point.lat}, ${point.lng}):`, err.message);
      return null;
    })
  );

  const aqiResults = await Promise.all(aqiPromises);

  // Filter out failed requests
  const validResults = aqiResults.filter((r) => r !== null);

  if (validResults.length === 0) {
    throw new Error('Failed to get air quality data for any points');
  }

  // Calculate aggregated metrics
  const aqiReadings = validResults.map((r, i) => ({
    lat: samplePoints[i]?.lat,
    lng: samplePoints[i]?.lng,
    aqi: convertOwmToUsAqi(r.aqi, r.components),
    owmAqi: r.aqi,
    pm25: r.components.pm2_5,
    pm10: r.components.pm10,
    no2: r.components.no2,
    o3: r.components.o3,
    co: r.components.co,
  }));

  const avgAqi = Math.round(
    aqiReadings.reduce((sum, r) => sum + r.aqi, 0) / aqiReadings.length
  );

  const maxAqi = Math.max(...aqiReadings.map((r) => r.aqi));
  const minAqi = Math.min(...aqiReadings.map((r) => r.aqi));

  // Average pollutant concentrations
  const avgPm25 = average(validResults.map((r) => r.components.pm2_5));
  const avgPm10 = average(validResults.map((r) => r.components.pm10));
  const avgNo2 = average(validResults.map((r) => r.components.no2));
  const avgO3 = average(validResults.map((r) => r.components.o3));

  return {
    avgAqi,
    maxAqi,
    minAqi,
    aqiCategory: getAqiCategory(avgAqi),
    aqiReadings,
    pollutants: {
      pm25: Math.round(avgPm25 * 10) / 10,
      pm10: Math.round(avgPm10 * 10) / 10,
      no2: Math.round(avgNo2 * 10) / 10,
      o3: Math.round(avgO3 * 10) / 10,
    },
    sampleCount: validResults.length,
  };
}

/**
 * Convert OpenWeatherMap AQI (1-5) to US EPA AQI scale (0-500)
 * Using PM2.5 as the primary indicator
 */
function convertOwmToUsAqi(owmAqi, components) {
  // Use PM2.5 to calculate more accurate AQI
  const pm25 = components.pm2_5;

  // EPA PM2.5 AQI breakpoints (24-hour average approximation)
  if (pm25 <= 12) {
    return linearScale(pm25, 0, 12, 0, 50);
  } else if (pm25 <= 35.4) {
    return linearScale(pm25, 12.1, 35.4, 51, 100);
  } else if (pm25 <= 55.4) {
    return linearScale(pm25, 35.5, 55.4, 101, 150);
  } else if (pm25 <= 150.4) {
    return linearScale(pm25, 55.5, 150.4, 151, 200);
  } else if (pm25 <= 250.4) {
    return linearScale(pm25, 150.5, 250.4, 201, 300);
  } else if (pm25 <= 350.4) {
    return linearScale(pm25, 250.5, 350.4, 301, 400);
  } else {
    return linearScale(pm25, 350.5, 500, 401, 500);
  }
}

function linearScale(value, inMin, inMax, outMin, outMax) {
  return Math.round(((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin);
}

function average(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

/**
 * Get AQI category based on US EPA scale
 */
export function getAqiCategory(aqi) {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
}

/**
 * Get route color based on AQI
 */
export function getRouteColor(aqi) {
  if (aqi <= 50) return '#22C55E'; // Green - Good
  if (aqi <= 100) return '#EAB308'; // Yellow - Moderate
  if (aqi <= 150) return '#F97316'; // Orange - USG
  if (aqi <= 200) return '#EF4444'; // Red - Unhealthy
  if (aqi <= 300) return '#8B5CF6'; // Purple - Very Unhealthy
  return '#7F1D1D'; // Maroon - Hazardous
}
