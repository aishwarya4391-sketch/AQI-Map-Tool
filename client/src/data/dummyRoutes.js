// Dummy route data for New Delhi
// Origin: Connaught Place (28.6315, 77.2167)
// Destination: India Gate (28.6129, 77.2295)

export const dummyRoutes = [
  {
    id: 1,
    name: "Via Janpath (Healthiest)",
    origin: "Connaught Place",
    destination: "India Gate",
    distance: "2.1 km",
    duration: "8 mins",
    avgAqi: 89,
    aqiCategory: "Moderate",
    isHealthiest: true,
    color: "#22C55E",
    explanation: "This route passes through Janpath with tree-lined streets, avoiding the heavy traffic of Barakhamba Road. Lower PM2.5 exposure due to green cover.",
    pollutants: { pm25: 32, pm10: 58, no2: 28, o3: 45 },
    coordinates: [
      { lat: 28.6315, lng: 77.2167 },
      { lat: 28.6290, lng: 77.2190 },
      { lat: 28.6250, lng: 77.2220 },
      { lat: 28.6200, lng: 77.2260 },
      { lat: 28.6129, lng: 77.2295 }
    ],
    aqiReadings: [
      { lat: 28.6315, lng: 77.2167, aqi: 95 },
      { lat: 28.6290, lng: 77.2190, aqi: 88 },
      { lat: 28.6250, lng: 77.2220, aqi: 82 },
      { lat: 28.6200, lng: 77.2260, aqi: 85 },
      { lat: 28.6129, lng: 77.2295, aqi: 92 }
    ]
  },
  {
    id: 2,
    name: "Via Kasturba Gandhi Marg",
    origin: "Connaught Place",
    destination: "India Gate",
    distance: "2.4 km",
    duration: "10 mins",
    avgAqi: 134,
    aqiCategory: "Unhealthy for Sensitive",
    isHealthiest: false,
    color: "#EAB308",
    explanation: "This route goes through Kasturba Gandhi Marg, a busy commercial area with moderate traffic. Higher pollution near Mandi House junction.",
    pollutants: { pm25: 52, pm10: 85, no2: 42, o3: 58 },
    coordinates: [
      { lat: 28.6315, lng: 77.2167 },
      { lat: 28.6300, lng: 77.2250 },
      { lat: 28.6260, lng: 77.2300 },
      { lat: 28.6180, lng: 77.2310 },
      { lat: 28.6129, lng: 77.2295 }
    ],
    aqiReadings: [
      { lat: 28.6315, lng: 77.2167, aqi: 120 },
      { lat: 28.6300, lng: 77.2250, aqi: 145 },
      { lat: 28.6260, lng: 77.2300, aqi: 150 },
      { lat: 28.6180, lng: 77.2310, aqi: 130 },
      { lat: 28.6129, lng: 77.2295, aqi: 125 }
    ]
  },
  {
    id: 3,
    name: "Via Barakhamba Road",
    origin: "Connaught Place",
    destination: "India Gate",
    distance: "2.8 km",
    duration: "14 mins",
    avgAqi: 178,
    aqiCategory: "Unhealthy",
    isHealthiest: false,
    color: "#EF4444",
    explanation: "This route passes through the congested Barakhamba Road and ITO junction - one of Delhi's most polluted intersections with heavy diesel traffic.",
    pollutants: { pm25: 78, pm10: 120, no2: 65, o3: 72 },
    coordinates: [
      { lat: 28.6315, lng: 77.2167 },
      { lat: 28.6350, lng: 77.2200 },
      { lat: 28.6380, lng: 77.2350 },
      { lat: 28.6300, lng: 77.2400 },
      { lat: 28.6200, lng: 77.2350 },
      { lat: 28.6129, lng: 77.2295 }
    ],
    aqiReadings: [
      { lat: 28.6315, lng: 77.2167, aqi: 155 },
      { lat: 28.6350, lng: 77.2200, aqi: 170 },
      { lat: 28.6380, lng: 77.2350, aqi: 210 },
      { lat: 28.6300, lng: 77.2400, aqi: 195 },
      { lat: 28.6200, lng: 77.2350, aqi: 165 },
      { lat: 28.6129, lng: 77.2295, aqi: 150 }
    ]
  }
];

export const transportModes = [
  { id: 'car', label: 'Car', icon: '🚗' },
  { id: 'bike', label: 'Motor Bike', icon: '🏍️' },
  { id: 'walk', label: 'Walking', icon: '🚶' }
];

export const defaultOrigin = "Connaught Place, New Delhi";
export const defaultDestination = "India Gate, New Delhi";

// New Delhi center coordinates
export const mapCenter = {
  lat: 28.6200,
  lng: 77.2200
};

export const mapZoom = 14;
