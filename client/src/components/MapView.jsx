import React, { useCallback, useState, useEffect, useMemo } from 'react';
import { GoogleMap, useJsApiLoader, Polyline, Marker } from '@react-google-maps/api';
import { mapCenter as defaultMapCenter, mapZoom } from '../data/dummyRoutes';

const containerStyle = {
  width: '100%',
  height: '100%',
  minHeight: '400px',
};

const mapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: true,
  styles: [
    {
      featureType: 'poi',
      elementType: 'labels',
      stylers: [{ visibility: 'off' }],
    },
  ],
};

export default function MapView({ routes, selectedRouteId, onRouteSelect }) {
  const [map, setMap] = useState(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: apiKey || '',
  });

  const onLoad = useCallback((map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // Calculate center from routes if available
  const mapCenter = useMemo(() => {
    if (routes.length > 0 && routes[0]?.coordinates?.length > 0) {
      const firstCoord = routes[0].coordinates[0];
      return { lat: firstCoord.lat, lng: firstCoord.lng };
    }
    // Fallback: check for startLocation
    if (routes.length > 0 && routes[0]?.startLocation) {
      return routes[0].startLocation;
    }
    return defaultMapCenter;
  }, [routes]);

  // Fit bounds when routes change
  useEffect(() => {
    if (!map || routes.length === 0) return;

    // Check if any route has coordinates
    const hasCoordinates = routes.some(
      (route) => route.coordinates && route.coordinates.length > 0
    );

    if (hasCoordinates) {
      const bounds = new window.google.maps.LatLngBounds();

      routes.forEach((route) => {
        if (route.coordinates && route.coordinates.length > 0) {
          route.coordinates.forEach((coord) => {
            if (coord && typeof coord.lat === 'number' && typeof coord.lng === 'number') {
              bounds.extend(coord);
            }
          });
        }
      });

      // Only fit bounds if we have valid points
      if (!bounds.isEmpty()) {
        map.fitBounds(bounds, { padding: 50 });
      }
    }
  }, [map, routes]);

  // Show placeholder if no API key
  if (!apiKey) {
    return (
      <div className="w-full h-full min-h-[400px] bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Map Preview</h3>
          <p className="text-sm text-gray-500 mb-4">
            Add your Google Maps API key to <code className="bg-gray-200 px-1 rounded">.env</code> to see the map
          </p>
          <div className="bg-white rounded-lg p-4 text-left text-xs">
            <p className="font-mono text-gray-600">VITE_GOOGLE_MAPS_API_KEY=your_key_here</p>
          </div>

          {/* Dummy route visualization */}
          <div className="mt-6 space-y-2">
            <p className="text-xs font-medium text-gray-500">Routes Preview:</p>
            {routes.map((route) => (
              <div
                key={route.id}
                onClick={() => onRouteSelect(route.id)}
                className={`flex items-center gap-2 p-2 rounded cursor-pointer transition-colors ${
                  selectedRouteId === route.id ? 'bg-primary/10' : 'hover:bg-gray-200'
                }`}
              >
                <div
                  className="w-4 h-1 rounded-full"
                  style={{ backgroundColor: route.color }}
                ></div>
                <span className="text-xs text-gray-600">{route.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="w-full h-full min-h-[400px] bg-red-50 rounded-lg flex items-center justify-center">
        <p className="text-red-600">Error loading Google Maps</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full min-h-[400px] bg-gray-100 rounded-lg flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Get origin and destination from routes
  const firstRoute = routes[0];
  const origin = firstRoute?.startLocation || firstRoute?.coordinates?.[0];
  const destination = firstRoute?.endLocation || firstRoute?.coordinates?.[firstRoute?.coordinates?.length - 1];

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={mapCenter}
      zoom={mapZoom}
      onLoad={onLoad}
      onUnmount={onUnmount}
      options={mapOptions}
    >
      {/* Draw all routes - render polylines with valid coordinates */}
      {routes.map((route) => {
        // Skip routes without valid coordinates
        if (!route.coordinates || route.coordinates.length < 2) {
          return null;
        }

        const isSelected = selectedRouteId === route.id;

        return (
          <Polyline
            key={route.id}
            path={route.coordinates}
            options={{
              strokeColor: route.color || '#3B82F6',
              strokeOpacity: isSelected ? 1 : 0.5,
              strokeWeight: isSelected ? 6 : 4,
              zIndex: isSelected ? 10 : 1,
              clickable: true,
            }}
            onClick={() => onRouteSelect(route.id)}
          />
        );
      })}

      {/* Origin Marker */}
      {origin && origin.lat && origin.lng && (
        <Marker
          position={origin}
          icon={{
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#22C55E',
            fillOpacity: 1,
            strokeColor: '#fff',
            strokeWeight: 2,
          }}
        />
      )}

      {/* Destination Marker */}
      {destination && destination.lat && destination.lng && (
        <Marker
          position={destination}
          icon={{
            path: window.google.maps.SymbolPath.BACKWARD_CLOSED_ARROW,
            scale: 6,
            fillColor: '#EF4444',
            fillOpacity: 1,
            strokeColor: '#fff',
            strokeWeight: 2,
          }}
        />
      )}
    </GoogleMap>
  );
}
