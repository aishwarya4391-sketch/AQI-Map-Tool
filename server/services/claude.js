// Claude API Service for route explanations and chat
import Anthropic from '@anthropic-ai/sdk';

// Create client lazily to ensure dotenv has loaded
let anthropicClient = null;
function getClient() {
  if (!anthropicClient) {
    anthropicClient = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
  }
  return anthropicClient;
}

const ROUTE_EXPLANATION_SYSTEM = `You are an air quality expert assistant. Given route data with AQI readings, explain why a route is healthier or unhealthier in 2-3 concise sentences. Focus on:
- Pollution levels (PM2.5, NO2, O3)
- Areas the route passes through (industrial, residential, green spaces)
- Practical health impact for the selected transport mode

Keep responses brief and actionable. Use plain language.`;

const CHAT_ASSISTANT_SYSTEM = `You are a helpful air quality and route planning assistant for New Delhi, India. You help users understand:
- Air quality index (AQI) and what it means for health
- Pollution sources and patterns in urban areas
- How transport mode affects pollution exposure
- Tips for reducing exposure during travel

You have access to the current route data the user is viewing. Be concise, friendly, and practical. If asked about something outside air quality or routing, politely redirect to your area of expertise.`;

/**
 * Generate explanation for a route's health ranking
 */
export async function generateRouteExplanation(routeData) {
  const { name, origin, destination, mode, distance, duration, avgAqi, aqiCategory, rank, totalRoutes, pollutants } = routeData;

  const userPrompt = `Route: ${origin} to ${destination}
Transport Mode: ${mode}
Distance: ${distance}
Duration: ${duration}
Average AQI: ${avgAqi} (${aqiCategory})
Pollutants: PM2.5: ${pollutants?.pm25 || 'N/A'} µg/m³, NO2: ${pollutants?.no2 || 'N/A'} µg/m³, O3: ${pollutants?.o3 || 'N/A'} µg/m³
Route rank: ${rank} of ${totalRoutes} (1 = healthiest)

Explain why this route has this health ranking in 2-3 sentences.`;

  const message = await getClient().messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 200,
    system: ROUTE_EXPLANATION_SYSTEM,
    messages: [{ role: 'user', content: userPrompt }],
  });

  return message.content[0].text;
}

/**
 * Chat with the air quality assistant
 */
export async function chat(userMessage, context) {
  const { origin, destination, mode, routes, currentRoute } = context;

  const contextPrompt = `Current Context:
- Origin: ${origin || 'Not set'}
- Destination: ${destination || 'Not set'}
- Transport Mode: ${mode || 'car'}
- Routes Found: ${routes?.length || 0}
${routes?.length > 0 ? `- Healthiest Route AQI: ${routes[0]?.avgAqi || 'N/A'}` : ''}
${currentRoute ? `- Currently Selected Route: ${currentRoute.name}, AQI: ${currentRoute.avgAqi}` : ''}

User Question: ${userMessage}`;

  const message = await getClient().messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 300,
    system: CHAT_ASSISTANT_SYSTEM,
    messages: [{ role: 'user', content: contextPrompt }],
  });

  return message.content[0].text;
}

/**
 * Generate explanations for multiple routes
 */
export async function generateAllRouteExplanations(routes, origin, destination, mode) {
  const totalRoutes = routes.length;

  const explanationPromises = routes.map((route, index) =>
    generateRouteExplanation({
      name: route.name,
      origin,
      destination,
      mode,
      distance: route.distance,
      duration: route.duration,
      avgAqi: route.avgAqi,
      aqiCategory: route.aqiCategory,
      rank: index + 1,
      totalRoutes,
      pollutants: route.pollutants,
    }).catch((err) => {
      console.warn(`Failed to generate explanation for route ${index + 1}:`, err.message);
      return `This route has an average AQI of ${route.avgAqi} (${route.aqiCategory}).`;
    })
  );

  return Promise.all(explanationPromises);
}
