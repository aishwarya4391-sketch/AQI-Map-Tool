# Milestone 1: UI with Dummy Data

## Setup
- [x] Create `healthiest-path/` directory structure
- [x] Initialize React project with Vite
- [x] Install and configure Tailwind CSS
- [x] Create `.env.example` with `VITE_GOOGLE_MAPS_API_KEY` placeholder
- [x] Add Google Maps API key to `.env`

## Documentation
- [x] Create `spec.md`
- [x] Create `prompt.md`

## Components
- [x] Create `SearchBar.jsx`
  - [x] Origin input field
  - [x] Destination input field
  - [x] Transport mode toggle (Car / Motor Bike / Walking)
  - [x] Search button
- [x] Create `MapView.jsx`
  - [x] Google Maps integration
  - [x] Center on New Delhi (28.6139, 77.2090)
  - [x] Display 3 dummy polyline routes
  - [x] Color-code routes by AQI (green/yellow/red)
- [x] Create `RouteCard.jsx`
  - [x] Route name/label
  - [x] Distance and duration
  - [x] AQI badge
  - [x] "Healthiest" tag for best route
- [x] Create `AQIBadge.jsx`
  - [x] Color-coded badge (green/yellow/red)
  - [x] AQI value display
  - [x] AQI category label (Good/Moderate/Unhealthy)
- [x] Create `ChatPanel.jsx`
  - [x] Message list area
  - [x] Input field + send button
  - [x] Dummy bot responses

## Data
- [x] Create `dummyRoutes.js` with 3 New Delhi routes
  - [x] Route 1: Connaught Place -> India Gate (healthiest)
  - [x] Route 2: Connaught Place -> India Gate (moderate)
  - [x] Route 3: Connaught Place -> India Gate (longest/worst AQI)
  - [x] Include: coordinates, distance, duration, AQI readings

## Layout & Styling
- [x] Build responsive main layout in `App.jsx`
  - [x] Top: SearchBar (full width)
  - [x] Left: RouteCard list (sidebar)
  - [x] Right: MapView (main area)
  - [x] Bottom/Collapsible: ChatPanel
- [x] Apply Tailwind styling per design guidelines
- [x] Mobile responsive breakpoints

## Testing
- [x] Verify app runs with `npm run dev`
- [x] Test transport mode switching updates UI
- [x] Test route card selection highlights route on map

---

# Milestone 2: Connect APIs

## Backend Setup
- [ ] Create `server/` directory structure
- [ ] Initialize Express.js project
- [ ] Set up CORS and environment variables
- [ ] Create `.env` with API keys (Google, OpenWeatherMap, Claude)

## Google Places Autocomplete
- [ ] Create `/api/places/autocomplete` endpoint
- [ ] Integrate Places API in SearchBar component
- [ ] Add debounced search suggestions dropdown

## Google Directions API
- [ ] Create `/api/routes` endpoint
- [ ] Request multiple route alternatives (`alternatives=true`)
- [ ] Parse and return route polylines, distance, duration
- [ ] Support transport modes (driving, walking, bicycling)

## OpenWeatherMap Air Pollution API
- [ ] Create `/api/air-quality` endpoint
- [ ] Implement route sampling (get coordinates every 500m)
- [ ] Query AQI at each sample point
- [ ] Calculate average AQI per route
- [ ] Return detailed pollutant data (PM2.5, NO2, O3, CO)

## Route Scoring & Ranking
- [ ] Create scoring algorithm based on AQI
- [ ] Rank routes by health score (lowest AQI = healthiest)
- [ ] Return sorted routes with health rankings

## Claude API Integration
- [ ] Create `/api/explain` endpoint for route explanations
- [ ] Create `/api/chat` endpoint for ChatPanel
- [ ] Implement system prompts from `prompt.md`
- [ ] Connect ChatPanel to live Claude responses

## Frontend Integration
- [ ] Update SearchBar to use Places Autocomplete
- [ ] Update App.jsx to fetch real routes on search
- [ ] Update MapView to display API route polylines
- [ ] Update RouteCard with real AQI data
- [ ] Connect ChatPanel to `/api/chat` endpoint
- [ ] Add loading states during API calls
- [ ] Add error handling for failed requests

## Testing
- [ ] Test full flow: search -> routes -> AQI -> display
- [ ] Test Claude explanations appear on route cards
- [ ] Test chat responses are contextual
- [ ] Verify all transport modes work correctly
