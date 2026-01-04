import React from 'react';
import AQIBadge from './AQIBadge';

export default function RouteCard({ route, isSelected, onSelect, onViewDetails }) {
  return (
    <div
      onClick={() => onSelect(route.id)}
      className={`bg-white rounded-lg p-4 cursor-pointer transition-all border-2 ${
        isSelected
          ? 'border-primary shadow-md'
          : 'border-transparent hover:border-gray-200 shadow-sm hover:shadow-md'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {/* Route color indicator */}
          <div
            className="w-3 h-3 rounded-full flex-shrink-0"
            style={{ backgroundColor: route.color }}
          ></div>
          <h3 className="font-semibold text-gray-900 text-sm leading-tight">
            {route.name}
          </h3>
        </div>
        {route.isHealthiest && (
          <span className="bg-healthy/10 text-healthy text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Healthiest
          </span>
        )}
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <span>{route.distance}</span>
        </div>
        <div className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{route.duration}</span>
        </div>
      </div>

      {/* AQI Badge */}
      <div className="flex items-center justify-between">
        <AQIBadge aqi={route.avgAqi} size="md" />
        <span className="text-xs text-gray-500">{route.aqiCategory}</span>
      </div>

      {/* Explanation and View Details (shown when selected) */}
      {isSelected && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-600 leading-relaxed mb-3">
            {route.explanation}
          </p>
          {onViewDetails && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(route);
              }}
              className="w-full text-sm text-primary hover:text-blue-700 font-medium py-1.5 border border-primary/30 hover:border-primary/50 rounded-lg transition-colors flex items-center justify-center gap-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              View Pollution Details
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function RouteList({ routes, selectedRouteId, onSelectRoute, onViewDetails }) {
  return (
    <div className="space-y-3 route-list overflow-y-auto max-h-[calc(100vh-280px)] pr-2">
      {routes.map((route) => (
        <RouteCard
          key={route.id}
          route={route}
          isSelected={selectedRouteId === route.id}
          onSelect={onSelectRoute}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
