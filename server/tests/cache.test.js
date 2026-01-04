import { describe, it, expect, beforeEach } from 'vitest';
import { airQualityCache, generateCacheKey, CACHE_TTL } from '../utils/cache.js';

describe('Cache utility', () => {
  beforeEach(() => {
    airQualityCache.clear();
  });

  describe('generateCacheKey', () => {
    it('should generate consistent keys from string arguments', () => {
      const key1 = generateCacheKey('aqi', '28.61', '77.22');
      const key2 = generateCacheKey('aqi', '28.61', '77.22');
      expect(key1).toBe(key2);
    });

    it('should generate different keys for different arguments', () => {
      const key1 = generateCacheKey('aqi', '28.61', '77.22');
      const key2 = generateCacheKey('aqi', '28.62', '77.22');
      expect(key1).not.toBe(key2);
    });

    it('should handle objects in arguments', () => {
      const key = generateCacheKey('test', { lat: 28.61, lng: 77.22 });
      expect(key).toContain('lat');
      expect(key).toContain('77.22');
    });
  });

  describe('Cache operations', () => {
    it('should store and retrieve values', () => {
      airQualityCache.set('test-key', { aqi: 150 }, 60);
      const result = airQualityCache.get('test-key');
      expect(result).toEqual({ aqi: 150 });
    });

    it('should return undefined for non-existent keys', () => {
      const result = airQualityCache.get('non-existent');
      expect(result).toBeUndefined();
    });

    it('should respect TTL expiration', async () => {
      airQualityCache.set('short-lived', { value: 'test' }, 0.1); // 100ms TTL

      // Value should exist immediately
      expect(airQualityCache.get('short-lived')).toEqual({ value: 'test' });

      // Wait for expiration
      await new Promise((resolve) => setTimeout(resolve, 150));

      // Value should be expired
      expect(airQualityCache.get('short-lived')).toBeUndefined();
    });

    it('should check if key exists with has()', () => {
      airQualityCache.set('exists', 'value', 60);
      expect(airQualityCache.has('exists')).toBe(true);
      expect(airQualityCache.has('not-exists')).toBe(false);
    });

    it('should delete keys', () => {
      airQualityCache.set('to-delete', 'value', 60);
      expect(airQualityCache.has('to-delete')).toBe(true);

      airQualityCache.delete('to-delete');
      expect(airQualityCache.has('to-delete')).toBe(false);
    });

    it('should clear all entries', () => {
      airQualityCache.set('key1', 'value1', 60);
      airQualityCache.set('key2', 'value2', 60);

      airQualityCache.clear();

      expect(airQualityCache.has('key1')).toBe(false);
      expect(airQualityCache.has('key2')).toBe(false);
    });
  });

  describe('CACHE_TTL constants', () => {
    it('should have appropriate TTL values', () => {
      expect(CACHE_TTL.AIR_QUALITY).toBe(5 * 60);
      expect(CACHE_TTL.PLACES).toBe(30 * 60);
      expect(CACHE_TTL.DIRECTIONS).toBe(10 * 60);
    });
  });
});
