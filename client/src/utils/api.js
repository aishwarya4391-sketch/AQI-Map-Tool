const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3002/api';

/**
 * Fetch place autocomplete suggestions
 */
export async function fetchPlaceSuggestions(input) {
  if (!input || input.length < 2) return [];

  const response = await fetch(`${API_BASE}/places/autocomplete?input=${encodeURIComponent(input)}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to fetch suggestions');
  }

  return data.predictions;
}

/**
 * Fetch place details (coordinates)
 */
export async function fetchPlaceDetails(placeId) {
  const response = await fetch(`${API_BASE}/places/details?placeId=${encodeURIComponent(placeId)}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to fetch place details');
  }

  return data;
}

/**
 * Fetch routes with AQI data
 */
export async function fetchRoutes(origin, destination, mode = 'car') {
  const params = new URLSearchParams({ origin, destination, mode });
  const response = await fetch(`${API_BASE}/routes?${params}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to fetch routes');
  }

  return data;
}

/**
 * Fetch air quality for a location
 */
export async function fetchAirQuality(lat, lng) {
  const response = await fetch(`${API_BASE}/air-quality?lat=${lat}&lng=${lng}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to fetch air quality');
  }

  return data;
}

/**
 * Send chat message
 */
export async function sendChatMessage(message, context) {
  const response = await fetch(`${API_BASE}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, context }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'Failed to send message');
  }

  return data.message;
}

/**
 * Check API health
 */
export async function checkApiHealth() {
  try {
    const response = await fetch(`${API_BASE}/health`);
    return response.ok;
  } catch {
    return false;
  }
}
