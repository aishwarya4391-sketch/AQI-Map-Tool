import { describe, it, expect } from 'vitest';
import { getAqiCategory, getRouteColor } from '../services/airQuality.js';

describe('Air Quality utilities', () => {
  describe('getAqiCategory', () => {
    it('should return "Good" for AQI 0-50', () => {
      expect(getAqiCategory(0)).toBe('Good');
      expect(getAqiCategory(25)).toBe('Good');
      expect(getAqiCategory(50)).toBe('Good');
    });

    it('should return "Moderate" for AQI 51-100', () => {
      expect(getAqiCategory(51)).toBe('Moderate');
      expect(getAqiCategory(75)).toBe('Moderate');
      expect(getAqiCategory(100)).toBe('Moderate');
    });

    it('should return "Unhealthy for Sensitive Groups" for AQI 101-150', () => {
      expect(getAqiCategory(101)).toBe('Unhealthy for Sensitive Groups');
      expect(getAqiCategory(125)).toBe('Unhealthy for Sensitive Groups');
      expect(getAqiCategory(150)).toBe('Unhealthy for Sensitive Groups');
    });

    it('should return "Unhealthy" for AQI 151-200', () => {
      expect(getAqiCategory(151)).toBe('Unhealthy');
      expect(getAqiCategory(175)).toBe('Unhealthy');
      expect(getAqiCategory(200)).toBe('Unhealthy');
    });

    it('should return "Very Unhealthy" for AQI 201-300', () => {
      expect(getAqiCategory(201)).toBe('Very Unhealthy');
      expect(getAqiCategory(250)).toBe('Very Unhealthy');
      expect(getAqiCategory(300)).toBe('Very Unhealthy');
    });

    it('should return "Hazardous" for AQI > 300', () => {
      expect(getAqiCategory(301)).toBe('Hazardous');
      expect(getAqiCategory(400)).toBe('Hazardous');
      expect(getAqiCategory(500)).toBe('Hazardous');
    });
  });

  describe('getRouteColor', () => {
    it('should return green for Good AQI (0-50)', () => {
      expect(getRouteColor(0)).toBe('#22C55E');
      expect(getRouteColor(50)).toBe('#22C55E');
    });

    it('should return yellow for Moderate AQI (51-100)', () => {
      expect(getRouteColor(51)).toBe('#EAB308');
      expect(getRouteColor(100)).toBe('#EAB308');
    });

    it('should return orange for USG AQI (101-150)', () => {
      expect(getRouteColor(101)).toBe('#F97316');
      expect(getRouteColor(150)).toBe('#F97316');
    });

    it('should return red for Unhealthy AQI (151-200)', () => {
      expect(getRouteColor(151)).toBe('#EF4444');
      expect(getRouteColor(200)).toBe('#EF4444');
    });

    it('should return purple for Very Unhealthy AQI (201-300)', () => {
      expect(getRouteColor(201)).toBe('#8B5CF6');
      expect(getRouteColor(300)).toBe('#8B5CF6');
    });

    it('should return maroon for Hazardous AQI (>300)', () => {
      expect(getRouteColor(301)).toBe('#7F1D1D');
      expect(getRouteColor(500)).toBe('#7F1D1D');
    });
  });
});
