# Deployment Guide

This guide explains how to deploy the Healthiest Path application.

## Architecture

- **Frontend**: React + Vite static site (deploy to Vercel, Netlify, or any static host)
- **Backend**: Express.js API server (deploy to Render, Railway, or similar)

---

## Backend Deployment (Render)

### Option 1: Using Render Blueprint

1. Push your code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click "New" → "Blueprint"
4. Connect your GitHub repo
5. Render will detect `render.yaml` and create the service

### Option 2: Manual Setup

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repo
4. Configure:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node

5. Add environment variables:
   - `GOOGLE_MAPS_API_KEY` - Your Google Maps API key
   - `OPENWEATHERMAP_API_KEY` - Your OpenWeatherMap API key
   - `ANTHROPIC_API_KEY` - Your Anthropic API key
   - `NODE_ENV` - Set to `production`

6. Deploy!

Your backend URL will be: `https://your-service-name.onrender.com`

---

## Frontend Deployment (Vercel)

### Option 1: Vercel CLI

```bash
cd client
npm install -g vercel
vercel
```

### Option 2: Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New" → "Project"
3. Import your GitHub repo
4. Configure:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Add environment variables:
   - `VITE_GOOGLE_MAPS_API_KEY` - Your Google Maps API key
   - `VITE_API_URL` - Your backend URL (e.g., `https://your-backend.onrender.com/api`)

6. Deploy!

---

## Environment Variables Summary

### Backend (.env)

| Variable | Required | Description |
|----------|----------|-------------|
| `GOOGLE_MAPS_API_KEY` | Yes | Google Maps API key for Places & Directions |
| `OPENWEATHERMAP_API_KEY` | Yes | OpenWeatherMap API key for air quality data |
| `ANTHROPIC_API_KEY` | Yes | Anthropic API key for Claude AI |
| `PORT` | No | Server port (default: 3002) |

### Frontend (.env)

| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_GOOGLE_MAPS_API_KEY` | Yes | Google Maps API key for map display |
| `VITE_API_URL` | Yes (prod) | Backend API URL |

---

## API Keys Setup

### Google Maps API
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable these APIs:
   - Maps JavaScript API
   - Places API
   - Directions API
4. Create credentials → API Key
5. Restrict the key to your domains for security

### OpenWeatherMap
1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Get your API key from the dashboard
4. Enable the Air Pollution API

### Anthropic Claude
1. Go to [Anthropic Console](https://console.anthropic.com)
2. Create an account
3. Get your API key from Settings

---

## Testing Deployment

After deploying, verify:

1. **Backend Health Check**:
   ```bash
   curl https://your-backend.onrender.com/api/health
   ```

2. **Frontend**: Open your Vercel URL and test:
   - Address autocomplete works
   - Routes are fetched when searching
   - Map displays polylines
   - Chat panel responds

---

## Troubleshooting

### Backend Issues

- **503 Service Unavailable**: Free tier services sleep after 15 min of inactivity. First request wakes them up (takes ~30s).
- **API Key errors**: Check environment variables are set correctly in Render dashboard.

### Frontend Issues

- **Map not loading**: Verify Google Maps API key is correctly set and has Maps JavaScript API enabled.
- **API calls failing**: Check `VITE_API_URL` points to your deployed backend URL with `/api` suffix.
- **CORS errors**: Ensure backend CORS is configured to allow your frontend domain.

### CORS Configuration

If you encounter CORS errors, update the backend `index.js`:

```javascript
app.use(cors({
  origin: ['https://your-frontend.vercel.app', 'http://localhost:3000'],
  credentials: true
}));
```
