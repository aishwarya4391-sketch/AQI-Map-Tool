import { describe, it, expect } from 'vitest';
import { decodePolyline, sampleRoutePoints } from '../services/google.js';

describe('Google Maps utilities', () => {
  describe('decodePolyline', () => {
    it('should decode a simple polyline', () => {
      // Example encoded polyline for a short segment
      const encoded = '_p~iF~ps|U_ulLnnqC_mqNvxq`@';
      const decoded = decodePolyline(encoded);

      expect(decoded).toBeInstanceOf(Array);
      expect(decoded.length).toBeGreaterThan(0);

      // Each point should have lat and lng
      decoded.forEach((point) => {
        expect(point).toHaveProperty('lat');
        expect(point).toHaveProperty('lng');
        expect(typeof point.lat).toBe('number');
        expect(typeof point.lng).toBe('number');
      });
    });

    it('should return correct coordinates for known polyline', () => {
      // This is an encoded polyline for: (38.5, -120.2), (40.7, -120.95), (43.252, -126.453)
      const encoded = '_p~iF~ps|U_ulLnnqC_mqNvxq`@';
      const decoded = decodePolyline(encoded);

      expect(decoded[0].lat).toBeCloseTo(38.5, 1);
      expect(decoded[0].lng).toBeCloseTo(-120.2, 1);
    });

    it('should handle empty string', () => {
      const decoded = decodePolyline('');
      expect(decoded).toEqual([]);
    });

    it('should handle Delhi area polyline', () => {
      // Simple 2-point polyline in Delhi area
      const encoded = 'wksmDwbmvM}AeB';
      const decoded = decodePolyline(encoded);

      expect(decoded.length).toBeGreaterThan(0);
      // Delhi is around lat: 28.6, lng: 77.2
      const firstPoint = decoded[0];
      expect(firstPoint.lat).toBeGreaterThan(20);
      expect(firstPoint.lat).toBeLessThan(35);
      expect(firstPoint.lng).toBeGreaterThan(70);
      expect(firstPoint.lng).toBeLessThan(85);
    });
  });

  describe('sampleRoutePoints', () => {
    const testCoordinates = [
      { lat: 28.6315, lng: 77.2167 }, // Connaught Place
      { lat: 28.6290, lng: 77.2190 },
      { lat: 28.6250, lng: 77.2220 },
      { lat: 28.6200, lng: 77.2260 },
      { lat: 28.6129, lng: 77.2295 }, // India Gate
    ];

    it('should return empty array for empty input', () => {
      const result = sampleRoutePoints([]);
      expect(result).toEqual([]);
    });

    it('should always include first point', () => {
      const result = sampleRoutePoints(testCoordinates, 1000);
      expect(result[0]).toEqual(testCoordinates[0]);
    });

    it('should always include last point', () => {
      const result = sampleRoutePoints(testCoordinates, 1000);
      expect(result[result.length - 1]).toEqual(testCoordinates[testCoordinates.length - 1]);
    });

    it('should return fewer points for larger intervals', () => {
      const smallInterval = sampleRoutePoints(testCoordinates, 100);
      const largeInterval = sampleRoutePoints(testCoordinates, 2000);

      expect(smallInterval.length).toBeGreaterThanOrEqual(largeInterval.length);
    });

    it('should return all points when interval is very small', () => {
      // With a very small interval, we should get close to all points
      const result = sampleRoutePoints(testCoordinates, 1);
      expect(result.length).toBeGreaterThanOrEqual(testCoordinates.length);
    });

    it('should handle single point array', () => {
      const singlePoint = [{ lat: 28.6315, lng: 77.2167 }];
      const result = sampleRoutePoints(singlePoint, 500);
      expect(result).toEqual(singlePoint);
    });
  });
});
