import React from 'react';
import { transportModes } from '../data/dummyRoutes';

export default function SearchBar({
  origin,
  destination,
  transportMode,
  onOriginChange,
  onDestinationChange,
  onTransportModeChange,
  onSearch
}) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Origin & Destination Inputs */}
        <div className="flex-1 flex flex-col sm:flex-row gap-3">
          {/* Origin Input */}
          <div className="flex-1 relative">
            <label className="block text-xs font-medium text-gray-500 mb-1">From</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-green-500">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="4" />
                </svg>
              </span>
              <input
                type="text"
                value={origin}
                onChange={(e) => onOriginChange(e.target.value)}
                placeholder="Enter origin"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          {/* Swap Button */}
          <button
            className="hidden sm:flex self-end mb-1 p-2 text-gray-400 hover:text-primary transition-colors"
            onClick={() => {
              onOriginChange(destination);
              onDestinationChange(origin);
            }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </button>

          {/* Destination Input */}
          <div className="flex-1 relative">
            <label className="block text-xs font-medium text-gray-500 mb-1">To</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-red-500">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </span>
              <input
                type="text"
                value={destination}
                onChange={(e) => onDestinationChange(e.target.value)}
                placeholder="Enter destination"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Transport Mode Toggle */}
        <div className="flex flex-col">
          <label className="block text-xs font-medium text-gray-500 mb-1">Mode</label>
          <div className="flex bg-gray-100 rounded-lg p-1">
            {transportModes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => onTransportModeChange(mode.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  transportMode === mode.id
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>{mode.icon}</span>
                <span className="hidden sm:inline">{mode.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Search Button */}
        <div className="flex flex-col justify-end">
          <button
            onClick={onSearch}
            className="bg-primary hover:bg-blue-600 text-white font-medium px-6 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>Find Routes</span>
          </button>
        </div>
      </div>
    </div>
  );
}
