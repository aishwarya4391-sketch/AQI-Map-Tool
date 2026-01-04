import React from 'react';
import { AQIBadge } from './AQIBadge';

export default function RouteDetailsModal({ route, isOpen, onClose }) {
  if (!isOpen || !route) return null;

  const pollutantInfo = [
    {
      key: 'pm25',
      label: 'PM2.5',
      unit: 'µg/m³',
      description: 'Fine particulate matter - penetrates deep into lungs',
      thresholds: { good: 12, moderate: 35.4, unhealthy: 55.4 },
    },
    {
      key: 'pm10',
      label: 'PM10',
      unit: 'µg/m³',
      description: 'Coarse particulate matter - affects respiratory system',
      thresholds: { good: 54, moderate: 154, unhealthy: 254 },
    },
    {
      key: 'no2',
      label: 'NO2',
      unit: 'µg/m³',
      description: 'Nitrogen dioxide - from vehicle emissions',
      thresholds: { good: 40, moderate: 100, unhealthy: 200 },
    },
    {
      key: 'o3',
      label: 'O3',
      unit: 'µg/m³',
      description: 'Ozone - ground-level smog component',
      thresholds: { good: 60, moderate: 120, unhealthy: 180 },
    },
  ];

  const getPollutantColor = (value, thresholds) => {
    if (value <= thresholds.good) return 'text-green-600 bg-green-50';
    if (value <= thresholds.moderate) return 'text-yellow-600 bg-yellow-50';
    if (value <= thresholds.unhealthy) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  const getPollutantStatus = (value, thresholds) => {
    if (value <= thresholds.good) return 'Good';
    if (value <= thresholds.moderate) return 'Moderate';
    if (value <= thresholds.unhealthy) return 'Unhealthy';
    return 'Hazardous';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 rounded-t-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: route.color }}
                />
                <h2 className="text-xl font-semibold text-gray-900">{route.name}</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-4 space-y-6">
            {/* Route Overview */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-gray-900">{route.distance}</p>
                <p className="text-sm text-gray-500">Distance</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-gray-900">{route.duration}</p>
                <p className="text-sm text-gray-500">Duration</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <AQIBadge aqi={route.avgAqi} category={route.aqiCategory} size="lg" />
                <p className="text-sm text-gray-500 mt-1">Avg AQI</p>
              </div>
            </div>

            {/* AQI Range */}
            {route.minAqi && route.maxAqi && (
              <div className="bg-gradient-to-r from-green-50 via-yellow-50 to-red-50 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-700 mb-3">AQI Range Along Route</h3>
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <p className="text-lg font-semibold text-green-600">{route.minAqi}</p>
                    <p className="text-xs text-gray-500">Min</p>
                  </div>
                  <div className="flex-1 mx-4 h-2 bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 rounded-full relative">
                    <div
                      className="absolute w-3 h-3 bg-white border-2 border-gray-800 rounded-full -top-0.5"
                      style={{
                        left: `${Math.min(100, Math.max(0, ((route.avgAqi - route.minAqi) / (route.maxAqi - route.minAqi)) * 100))}%`,
                        transform: 'translateX(-50%)',
                      }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-red-600">{route.maxAqi}</p>
                    <p className="text-xs text-gray-500">Max</p>
                  </div>
                </div>
              </div>
            )}

            {/* Pollutant Breakdown */}
            {route.pollutants && (
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Pollutant Breakdown</h3>
                <div className="space-y-3">
                  {pollutantInfo.map((pollutant) => {
                    const value = route.pollutants[pollutant.key];
                    if (value === undefined) return null;

                    const colorClass = getPollutantColor(value, pollutant.thresholds);
                    const status = getPollutantStatus(value, pollutant.thresholds);

                    return (
                      <div key={pollutant.key} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                        <div className="flex-shrink-0 w-16">
                          <span className="text-sm font-semibold text-gray-900">{pollutant.label}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className={`text-lg font-bold ${colorClass.split(' ')[0]}`}>
                              {value}
                            </span>
                            <span className="text-xs text-gray-500">{pollutant.unit}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${colorClass}`}>
                              {status}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5">{pollutant.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* AI Explanation */}
            {route.explanation && (
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-blue-900 mb-1">AI Analysis</h4>
                    <p className="text-sm text-blue-800">{route.explanation}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Health Recommendations */}
            <div className="border-t border-gray-100 pt-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Health Recommendations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {route.avgAqi > 100 && (
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-orange-500">⚠️</span>
                    <span>Consider wearing an N95 mask</span>
                  </div>
                )}
                {route.avgAqi > 150 && (
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-red-500">🚫</span>
                    <span>Avoid prolonged outdoor exposure</span>
                  </div>
                )}
                {route.avgAqi <= 100 && (
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500">✓</span>
                    <span>Air quality acceptable for most people</span>
                  </div>
                )}
                {route.isHealthiest && (
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500">🌿</span>
                    <span>Best available route for air quality</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="sticky bottom-0 bg-gray-50 border-t border-gray-100 px-6 py-4 rounded-b-xl">
            <button
              onClick={onClose}
              className="w-full bg-primary hover:bg-blue-600 text-white font-medium py-2.5 rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
