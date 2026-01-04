// Google Maps API Services
import { placesCache, directionsCache, CACHE_TTL, generateCacheKey } from '../utils/cache.js';

// Read API key lazily to ensure dotenv has loaded
function getApiKey() {
  return process.env.GOOGLE_MAPS_API_KEY;
}

/**
 * Get place autocomplete suggestions (with caching)
 */
export async function getPlaceAutocomplete(input, location = '28.6139,77.2090') {
  const cacheKey = generateCacheKey('places', input.toLowerCase(), location);

  // Check cache first
  const cached = placesCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const url = new URL('https://maps.googleapis.com/maps/api/place/autocomplete/json');
  url.searchParams.set('input', input);
  url.searchParams.set('location', location);
  url.searchParams.set('radius', '50000'); // 50km radius
  url.searchParams.set('components', 'country:in'); // Restrict to India
  url.searchParams.set('key', getApiKey());

  const response = await fetch(url);
  const data = await response.json();

  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Places API error: ${data.status}`);
  }

  const result = data.predictions.map((p) => ({
    placeId: p.place_id,
    description: p.description,
    mainText: p.structured_formatting?.main_text,
    secondaryText: p.structured_formatting?.secondary_text,
  }));

  // Cache the result
  placesCache.set(cacheKey, result, CACHE_TTL.PLACES);

  return result;
}

/**
 * Get place details (coordinates) from place ID
 */
export async function getPlaceDetails(placeId) {
  const url = new URL('https://maps.googleapis.com/maps/api/place/details/json');
  url.searchParams.set('place_id', placeId);
  url.searchParams.set('fields', 'geometry,formatted_address,name');
  url.searchParams.set('key', getApiKey());

  const response = await fetch(url);
  const data = await response.json();

  if (data.status !== 'OK') {
    throw new Error(`Place Details API error: ${data.status}`);
  }

  return {
    name: data.result.name,
    address: data.result.formatted_address,
    lat: data.result.geometry.location.lat,
    lng: data.result.geometry.location.lng,
  };
}

/**
 * Get directions with alternative routes (with caching)
 */
export async function getDirections(origin, destination, mode = 'driving') {
  // Map frontend transport modes to Google API modes
  const modeMap = {
    car: 'driving',
    bike: 'bicycling',
    walk: 'walking',
  };
  const googleMode = modeMap[mode] || mode;

  const cacheKey = generateCacheKey('directions', origin.toLowerCase(), destination.toLowerCase(), googleMode);

  // Check cache first
  const cached = directionsCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const url = new URL('https://maps.googleapis.com/maps/api/directions/json');
  url.searchParams.set('origin', origin);
  url.searchParams.set('destination', destination);
  url.searchParams.set('mode', googleMode);
  url.searchParams.set('alternatives', 'true');
  url.searchParams.set('key', getApiKey());

  const response = await fetch(url);
  const data = await response.json();

  if (data.status !== 'OK') {
    throw new Error(`Directions API error: ${data.status} - ${data.error_message || ''}`);
  }

  const result = data.routes.map((route, index) => {
    const leg = route.legs[0];
    return {
      id: index + 1,
      summary: route.summary,
      distance: leg.distance.text,
      distanceValue: leg.distance.value, // meters
      duration: leg.duration.text,
      durationValue: leg.duration.value, // seconds
      startAddress: leg.start_address,
      endAddress: leg.end_address,
      startLocation: leg.start_location,
      endLocation: leg.end_location,
      polyline: route.overview_polyline.points,
      steps: leg.steps,
    };
  });

  // Cache the result
  directionsCache.set(cacheKey, result, CACHE_TTL.DIRECTIONS);

  return result;
}

/**
 * Decode Google's encoded polyline to coordinates
 */
export function decodePolyline(encoded) {
  const points = [];
  let index = 0;
  let lat = 0;
  let lng = 0;

  while (index < encoded.length) {
    let shift = 0;
    let result = 0;
    let byte;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const dlat = result & 1 ? ~(result >> 1) : result >> 1;
    lat += dlat;

    shift = 0;
    result = 0;

    do {
      byte = encoded.charCodeAt(index++) - 63;
      result |= (byte & 0x1f) << shift;
      shift += 5;
    } while (byte >= 0x20);

    const dlng = result & 1 ? ~(result >> 1) : result >> 1;
    lng += dlng;

    points.push({
      lat: lat / 1e5,
      lng: lng / 1e5,
    });
  }

  return points;
}

/**
 * Sample points along a route at regular intervals
 */
export function sampleRoutePoints(coordinates, intervalMeters = 500) {
  if (coordinates.length === 0) return [];

  const samples = [coordinates[0]];
  let accumulatedDistance = 0;

  for (let i = 1; i < coordinates.length; i++) {
    const prev = coordinates[i - 1];
    const curr = coordinates[i];
    const segmentDistance = haversineDistance(prev, curr);
    accumulatedDistance += segmentDistance;

    if (accumulatedDistance >= intervalMeters) {
      samples.push(curr);
      accumulatedDistance = 0;
    }
  }

  // Always include the last point
  const lastPoint = coordinates[coordinates.length - 1];
  if (samples[samples.length - 1] !== lastPoint) {
    samples.push(lastPoint);
  }

  return samples;
}

/**
 * Calculate distance between two points using Haversine formula
 */
function haversineDistance(point1, point2) {
  const R = 6371000; // Earth's radius in meters
  const lat1 = (point1.lat * Math.PI) / 180;
  const lat2 = (point2.lat * Math.PI) / 180;
  const deltaLat = ((point2.lat - point1.lat) * Math.PI) / 180;
  const deltaLng = ((point2.lng - point1.lng) * Math.PI) / 180;

  const a =
    Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}
