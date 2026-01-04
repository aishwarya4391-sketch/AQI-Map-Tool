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
- [x] Create `server/` directory structure
- [x] Initialize Express.js project
- [x] Set up CORS and environment variables
- [x] Create `.env` with API keys (Google, OpenWeatherMap, Claude)

## Google Places Autocomplete
- [x] Create `/api/places/autocomplete` endpoint
- [x] Integrate Places API in SearchBar component
- [x] Add debounced search suggestions dropdown

## Google Directions API
- [x] Create `/api/routes` endpoint
- [x] Request multiple route alternatives (`alternatives=true`)
- [x] Parse and return route polylines, distance, duration
- [x] Support transport modes (driving, walking, bicycling)

## OpenWeatherMap Air Pollution API
- [x] Create `/api/air-quality` endpoint
- [x] Implement route sampling (get coordinates every 500m)
- [x] Query AQI at each sample point
- [x] Calculate average AQI per route
- [x] Return detailed pollutant data (PM2.5, NO2, O3, CO)

## Route Scoring & Ranking
- [x] Create scoring algorithm based on AQI
- [x] Rank routes by health score (lowest AQI = healthiest)
- [x] Return sorted routes with health rankings

## Claude API Integration
- [x] Create `/api/explain` endpoint for route explanations
- [x] Create `/api/chat` endpoint for ChatPanel
- [x] Implement system prompts from `prompt.md`
- [x] Connect ChatPanel to live Claude responses

## Frontend Integration
- [x] Update SearchBar to use Places Autocomplete
- [x] Update App.jsx to fetch real routes on search
- [x] Update MapView to display API route polylines
- [x] Update RouteCard with real AQI data
- [x] Connect ChatPanel to `/api/chat` endpoint
- [x] Add loading states during API calls
- [x] Add error handling for failed requests

## Testing
- [x] Test full flow: search -> routes -> AQI -> display
- [x] Test Claude explanations appear on route cards
- [x] Test chat responses are contextual
- [x] Verify all transport modes work correctly

---

# Milestone 3: Polish & Deploy

## Polish
- [x] Add route details modal (pollution breakdown)
- [x] Optimize API calls (caching, debouncing)
- [x] Write basic tests

## Deploy
- [x] Create Vercel configuration for frontend
- [x] Create Render/Railway configuration for backend
- [ ] Deploy frontend (Vercel) - requires manual deployment
- [ ] Deploy backend (Railway/Render) - requires manual deployment
