# Healthiest Path - Project Specification

## Overview
A web application that finds the route with lowest pollution exposure between two locations depending on the mode of transportation selected (i.e. Car, Motor Bike, Walking).

---

## Requirements

### Functional
- Enter origin and destination addresses (autocomplete)
- Select transportation mode (Car, Motor Bike, Walking)
- Display map with 2-3 route alternatives
- Show air quality data along each route
- Highlight the "healthiest" (lowest pollution) route
- Display route comparison (distance, time, avg AQI)

### Non-Functional
- Mobile-responsive design
- Load time < 3 seconds
- Works in modern browsers (Chrome, Firefox, Safari, Edge)

---

## Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **Google Maps JavaScript API** - Map display
- **Tailwind CSS** - Styling

### Backend
- **Express.js** - API server
- **Node.js 18+** - Runtime
- **Claude API** - Route explanations + air quality chat assistant

### External APIs
- Google Maps JavaScript API (map display)
- Google Directions API (route alternatives)
- Google Places API (address autocomplete)
- OpenWeatherMap Air Pollution API (AQI data)

---

## Design Guidelines

### Layout
- Single-page application
- Top: Search bar (origin + destination + transport mode: Car/Bike/Walk)
- Left panel: Route cards with stats
- Right/Main: Interactive map

### Colors
- Healthy route: Green (#22C55E)
- Moderate route: Yellow (#EAB308)
- Unhealthy route: Red (#EF4444)
- Background: Light gray (#F9FAFB)
- Primary: Blue (#3B82F6)

### Typography
- Font: Inter or system fonts
- Headings: 600 weight
- Body: 400 weight

### Components
- SearchBar (origin/destination inputs + transport mode selector)
- RouteCard (route details + AQI score)
- MapView (Google Maps with routes)
- AQIBadge (color-coded air quality indicator)
- ChatPanel (Claude-powered Q&A about routes/air quality)

### Default Location
- New Delhi, India (high pollution = ideal demo environment)

---

## Milestones

### Milestone 1: UI with Dummy Data
**Goal**: Complete frontend with hardcoded data

### Milestone 2: Connect APIs
**Goal**: Real data from all APIs

### Milestone 3: Polish & Deploy
**Goal**: Production-ready application
