import React, { useState, useEffect, useRef } from 'react';
import { transportModes } from '../data/dummyRoutes';
import { fetchPlaceSuggestions } from '../utils/api';

// Debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// Autocomplete input component
function AutocompleteInput({ value, onChange, onSelect, placeholder, label, icon, iconColor }) {
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const debouncedValue = useDebounce(value, 300);
  const wrapperRef = useRef(null);

  // Fetch suggestions when input changes
  useEffect(() => {
    async function fetchSuggestions() {
      if (!debouncedValue || debouncedValue.length < 2) {
        setSuggestions([]);
        return;
      }

      setIsLoading(true);
      try {
        const results = await fetchPlaceSuggestions(debouncedValue);
        setSuggestions(results);
        setIsOpen(results.length > 0);
      } catch (err) {
        console.error('Failed to fetch suggestions:', err);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSuggestions();
  }, [debouncedValue]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (suggestion) => {
    onChange(suggestion.description);
    onSelect?.(suggestion);
    setIsOpen(false);
    setSuggestions([]);
  };

  return (
    <div className="flex-1 relative overflow-visible" ref={wrapperRef}>
      <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
      <div className="relative">
        <span className={`absolute left-3 top-1/2 -translate-y-1/2 ${iconColor}`}>
          {icon}
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => suggestions.length > 0 && setIsOpen(true)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
        />
        {isLoading && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2">
            <svg className="animate-spin h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          </span>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 z-[9999] mt-1 bg-white border border-gray-200 rounded-lg shadow-xl max-h-60 overflow-auto" style={{ top: '100%' }}>
          {suggestions.map((suggestion) => (
            <button
              key={suggestion.placeId}
              onClick={() => handleSelect(suggestion)}
              className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-start gap-3 border-b border-gray-100 last:border-b-0"
            >
              <svg className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-gray-900">{suggestion.mainText}</p>
                <p className="text-xs text-gray-500">{suggestion.secondaryText}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchBar({
  origin,
  destination,
  transportMode,
  onOriginChange,
  onDestinationChange,
  onTransportModeChange,
  onSearch,
  isLoading = false
}) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 overflow-visible">
      <div className="flex flex-col lg:flex-row gap-4 overflow-visible">
        {/* Origin & Destination Inputs */}
        <div className="flex-1 flex flex-col sm:flex-row gap-3 overflow-visible">
          {/* Origin Input */}
          <AutocompleteInput
            value={origin}
            onChange={onOriginChange}
            placeholder="Enter origin"
            label="From"
            iconColor="text-green-500"
            icon={
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <circle cx="10" cy="10" r="4" />
              </svg>
            }
          />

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
          <AutocompleteInput
            value={destination}
            onChange={onDestinationChange}
            placeholder="Enter destination"
            label="To"
            iconColor="text-red-500"
            icon={
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            }
          />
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
            disabled={isLoading}
            className="bg-primary hover:bg-blue-600 disabled:bg-blue-400 text-white font-medium px-6 py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Loading...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>Find Routes</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
