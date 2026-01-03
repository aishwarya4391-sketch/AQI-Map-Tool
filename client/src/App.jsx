import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import { RouteList } from './components/RouteCard';
import MapView from './components/MapView';
import ChatPanel from './components/ChatPanel';
import { AQILegend } from './components/AQIBadge';
import { dummyRoutes, defaultOrigin, defaultDestination } from './data/dummyRoutes';

export default function App() {
  // Search state
  const [origin, setOrigin] = useState(defaultOrigin);
  const [destination, setDestination] = useState(defaultDestination);
  const [transportMode, setTransportMode] = useState('car');

  // Route state
  const [routes, setRoutes] = useState(dummyRoutes);
  const [selectedRouteId, setSelectedRouteId] = useState(1);

  // Chat state
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleSearch = () => {
    // For now, just show dummy routes
    // In milestone 2, this will call the API
    console.log('Searching routes:', { origin, destination, transportMode });
    setRoutes(dummyRoutes);
    setSelectedRouteId(1);
  };

  const selectedRoute = routes.find((r) => r.id === selectedRouteId);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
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
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            origin={origin}
            destination={destination}
            transportMode={transportMode}
            onOriginChange={setOrigin}
            onDestinationChange={setDestination}
            onTransportModeChange={setTransportMode}
            onSearch={handleSearch}
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar - Route List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-gray-900">Routes</h2>
                <span className="text-sm text-gray-500">{routes.length} found</span>
              </div>

              <RouteList
                routes={routes}
                selectedRouteId={selectedRouteId}
                onSelectRoute={setSelectedRouteId}
              />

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
              </div>
            )}

            {/* Chat Panel */}
            <div className="mt-4">
              <ChatPanel isOpen={isChatOpen} onToggle={() => setIsChatOpen(!isChatOpen)} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-8 py-4 text-center text-xs text-gray-500">
        <p>Healthiest Path - Air Quality Routing for New Delhi</p>
        <p className="mt-1">Data sources: Google Maps, OpenWeatherMap Air Pollution API</p>
      </footer>
    </div>
  );
}
