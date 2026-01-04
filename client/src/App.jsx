import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import { RouteList } from './components/RouteCard';
import MapView from './components/MapView';
import ChatPanel from './components/ChatPanel';
import RouteDetailsModal from './components/RouteDetailsModal';
import { AQILegend } from './components/AQIBadge';
import { dummyRoutes, defaultOrigin, defaultDestination } from './data/dummyRoutes';
import { fetchRoutes, checkApiHealth } from './utils/api';

export default function App() {
  // Search state
  const [origin, setOrigin] = useState(defaultOrigin);
  const [destination, setDestination] = useState(defaultDestination);
  const [transportMode, setTransportMode] = useState('car');

  // Route state
  const [routes, setRoutes] = useState(dummyRoutes);
  const [selectedRouteId, setSelectedRouteId] = useState(1);

  // UI state
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [apiAvailable, setApiAvailable] = useState(false);
  const [modalRoute, setModalRoute] = useState(null);

  // Check API availability on mount
  useEffect(() => {
    checkApiHealth().then(setApiAvailable);
  }, []);

  const handleSearch = async () => {
    if (!origin || !destination) {
      setError('Please enter both origin and destination');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      if (apiAvailable) {
        // Use real API
        const data = await fetchRoutes(origin, destination, transportMode);
        setRoutes(data.routes);
        setSelectedRouteId(data.routes[0]?.id || 1);
      } else {
        // Fallback to dummy data
        console.log('API not available, using dummy data');
        setRoutes(dummyRoutes);
        setSelectedRouteId(1);
      }
    } catch (err) {
      console.error('Search error:', err);
      setError(err.message || 'Failed to fetch routes. Using demo data.');
      setRoutes(dummyRoutes);
      setSelectedRouteId(1);
    } finally {
      setIsLoading(false);
    }
  };

  const selectedRoute = routes.find((r) => r.id === selectedRouteId);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Healthiest Path</h1>
                <p className="text-xs text-gray-500">Find low-pollution routes in New Delhi</p>
              </div>
            </div>
            {/* API Status Indicator */}
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${apiAvailable ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
              <span className="text-xs text-gray-500">
                {apiAvailable ? 'Live Data' : 'Demo Mode'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6 relative z-50 overflow-visible">
          <SearchBar
            origin={origin}
            destination={destination}
            transportMode={transportMode}
            onOriginChange={setOrigin}
            onDestinationChange={setDestination}
            onTransportModeChange={setTransportMode}
            onSearch={handleSearch}
            isLoading={isLoading}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm text-red-700">{error}</span>
            <button onClick={() => setError(null)} className="ml-auto text-red-500 hover:text-red-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Route List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">Routes</h2>
                <span className="text-sm text-gray-500">{routes.length} found</span>
              </div>

              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-8">
                  <svg className="animate-spin h-8 w-8 text-primary mb-2" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <p className="text-sm text-gray-500">Finding routes...</p>
                </div>
              ) : (
                <RouteList
                  routes={routes}
                  selectedRouteId={selectedRouteId}
                  onSelectRoute={setSelectedRouteId}
                  onViewDetails={setModalRoute}
                />
              )}

              {/* AQI Legend */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs font-medium text-gray-500 mb-2">AQI Scale</p>
                <AQILegend />
              </div>
            </div>
          </div>

          {/* Right - Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden" style={{ height: 'calc(100vh - 320px)', minHeight: '400px' }}>
              <MapView
                routes={routes}
                selectedRouteId={selectedRouteId}
                onRouteSelect={setSelectedRouteId}
              />
            </div>

            {/* Selected Route Info */}
            {selectedRoute && (
              <div className="mt-4 bg-white rounded-lg shadow-sm p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: selectedRoute.color }}
                  ></div>
                  <h3 className="font-semibold text-gray-900">{selectedRoute.name}</h3>
                  {selectedRoute.isHealthiest && (
                    <span className="bg-healthy/10 text-healthy text-xs font-medium px-2 py-0.5 rounded-full">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">{selectedRoute.explanation}</p>

                {/* Pollutant Details */}
                {selectedRoute.pollutants && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs font-medium text-gray-500 mb-2">Pollutant Levels</p>
                    <div className="grid grid-cols-4 gap-2 text-xs">
                      <div className="bg-gray-50 rounded p-2 text-center">
                        <p className="font-medium text-gray-900">{selectedRoute.pollutants.pm25}</p>
                        <p className="text-gray-500">PM2.5</p>
                      </div>
                      <div className="bg-gray-50 rounded p-2 text-center">
                        <p className="font-medium text-gray-900">{selectedRoute.pollutants.pm10}</p>
                        <p className="text-gray-500">PM10</p>
                      </div>
                      <div className="bg-gray-50 rounded p-2 text-center">
                        <p className="font-medium text-gray-900">{selectedRoute.pollutants.no2}</p>
                        <p className="text-gray-500">NO2</p>
                      </div>
                      <div className="bg-gray-50 rounded p-2 text-center">
                        <p className="font-medium text-gray-900">{selectedRoute.pollutants.o3}</p>
                        <p className="text-gray-500">O3</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Chat Panel */}
            <div className="mt-4">
              <ChatPanel
                isOpen={isChatOpen}
                onToggle={() => setIsChatOpen(!isChatOpen)}
                context={{
                  origin,
                  destination,
                  mode: transportMode,
                  routes,
                  currentRoute: selectedRoute,
                }}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-8 py-4 text-center text-xs text-gray-500">
        <p>Healthiest Path - Air Quality Routing for New Delhi</p>
        <p className="mt-1">Data sources: Google Maps, OpenWeatherMap Air Pollution API</p>
      </footer>

      {/* Route Details Modal */}
      <RouteDetailsModal
        route={modalRoute}
        isOpen={modalRoute !== null}
        onClose={() => setModalRoute(null)}
      />
    </div>
  );
}
