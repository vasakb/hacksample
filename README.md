# Disaster Response Command Center

A cyberpunk-themed emergency management dashboard that provides real-time monitoring of disaster incidents, SOS requests, and emergency response coordination.

## Features

### 🎯 Core Functionality

- **Live SOS Requests**: Real-time SOS tracking with priority levels (High/Critical)
- **Incident Heatmap**: Geographic visualization of incidents with intensity mapping
- **Real-time Analytics**: Live statistics on severity distribution, incident types, and activity timeline
- **AI Severity Analysis**: Intelligent incident assessment with GPT-4o-mini
- **Emergency Alert Broadcasting**: Send priority-based alerts to responders
- **System Status Monitoring**: Live system health indicators (Online/Warning/Critical)

### 🎨 Cyberpunk Design

The dashboard features a high-tech command center aesthetic with:
- Neon cyan (#00ffff), magenta (#ff006e), and lime (#39ff14) color scheme
- Glowing borders and scanline effects
- Monospace font for technical feel
- Animated pulsing indicators
- Real-time data streaming visuals

## Tech Stack

- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS with custom cyberpunk theme
- **Maps**: Mapbox GL JS (with fallback canvas rendering)
- **Charts**: Recharts for data visualization
- **AI**: Vercel AI SDK with OpenAI GPT-4o-mini
- **Real-time**: Socket.io compatible (polling in demo mode)
- **Icons**: Lucide React

## Project Structure

```
app/
├── layout.tsx              # Root layout with dark mode setup
├── page.tsx                # Main dashboard page
├── globals.css             # Cyberpunk theme and animations
├── api/
│   ├── analyze-incident/   # AI incident severity analysis
│   └── socket/             # WebSocket endpoint
components/
└── dashboard/
    ├── Dashboard.tsx       # Main orchestrator component
    ├── Header.tsx          # Status header with metrics
    ├── SOSPanel.tsx        # Active SOS requests display
    ├── IncidentMap.tsx     # Geographic incident visualization
    ├── Statistics.tsx      # Charts and analytics
    ├── IncidentDetail.tsx  # Modal with AI analysis
    └── AlertBroadcaster.tsx # Emergency alert interface
lib/
└── types.ts                # Data models and mock generators
tailwind.config.ts          # Cyberpunk color palette
```

## Setup & Installation

### 1. Clone and Install

```bash
git clone <repository-url>
cd disaster-response-dashboard
pnpm install
```

### 2. Environment Variables

Create a `.env.local` file:

```env
# AI Analysis (Optional - uses fallback if not set)
OPENAI_API_KEY=your_openai_api_key

# Map Visualization (Optional - uses canvas fallback if not set)
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token
```

### 3. Run Development Server

```bash
pnpm dev
```

Navigate to `http://localhost:3000`

## Features in Detail

### SOS Request Management

- View active and acknowledged emergency requests
- Color-coded priority indicators (Red = Critical)
- Acknowledge requests with one-click buttons
- Shows precise GPS coordinates

### Incident Heatmap

- Visualizes incident density across geographic areas
- Color intensity represents severity:
  - Green: Low
  - Yellow: Medium
  - Pink: High
  - Red: Critical
- Click incidents to see detailed analysis
- Fallback to canvas-based rendering if Mapbox unavailable

### AI Severity Analysis

When an incident is selected:
- Analyzes incident type, description, and impact
- Provides severity score (0-100)
- Recommends immediate actions
- Categorizes emergency type
- Generates summary assessment

### Statistics Dashboard

- **Severity Distribution**: Donut chart showing incident breakdown
- **Incident Types**: Bar chart of incident categories
- **Activity Timeline**: Line graph showing incidents vs SOS over time

### Emergency Broadcasting

- Select priority level (Low/Medium/High/Critical)
- Send system-wide alerts to responders
- View broadcast history
- Timestamps on all alerts

## Data Flow

### Real-time Updates (Demo Mode)

The dashboard uses simulated real-time data with:
- New incidents generated every 3 seconds (30% chance)
- New SOS requests every 2 seconds (40% chance)
- System status updates based on incident load
- Automatic state management with React hooks

### Mock Data

All demo data is generated locally without external API calls:
- 5 NYC area zones for incident simulation
- Randomized incident types and severities
- Affected population estimates
- Realistic timestamp tracking

## Customization

### Theme Colors

Edit `tailwind.config.ts` to modify cyberpunk colors:

```typescript
colors: {
  cyberpunk: {
    bg: '#0a0e27',           // Dark background
    cyan: '#00ffff',         // Primary glow
    magenta: '#ff006e',      // Alert/danger
    lime: '#39ff14',         // Success/positive
  }
}
```

### Data Sources

Replace mock data generators in `lib/types.ts` with real APIs:

```typescript
// Current (mock)
generateMockIncident()

// Replace with your API
fetchIncidentsFromAPI()
```

### Map Integration

To enable Mapbox:

1. Get a free token at [mapbox.com](https://mapbox.com)
2. Add to `.env.local`: `NEXT_PUBLIC_MAPBOX_TOKEN=your_token`
3. Dashboard automatically uses Mapbox instead of canvas

## API Endpoints

### POST /api/analyze-incident

Analyzes incident severity using AI.

**Request:**
```json
{
  "type": "fire",
  "description": "Multi-story building fire",
  "affectedPeople": 250
}
```

**Response:**
```json
{
  "score": 85,
  "category": "Major Fire",
  "recommendedActions": [
    "Evacuate building",
    "Deploy hazmat team",
    "Set up perimeter"
  ],
  "summary": "High-risk residential fire requiring immediate response"
}
```

## Browser Compatibility

- Chrome/Chromium 120+
- Firefox 121+
- Safari 17+
- Edge 120+

## Performance Notes

- Canvas-based fallback for heatmap ensures compatibility
- Recharts efficiently handles 100+ data points
- Real-time updates throttled to prevent re-renders
- Mapbox loads asynchronously

## Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

Set environment variables in Vercel dashboard:
- `OPENAI_API_KEY`
- `NEXT_PUBLIC_MAPBOX_TOKEN`

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

## Future Enhancements

- [ ] WebSocket integration for true real-time updates
- [ ] PostgreSQL persistence for historical data
- [ ] User authentication and role-based access
- [ ] Mobile app with push notifications
- [ ] Integration with emergency services APIs
- [ ] Predictive incident modeling
- [ ] Resource allocation optimizer
- [ ] Multi-language support

## Troubleshooting

### No map showing

The dashboard falls back to canvas rendering. Mapbox requires the `NEXT_PUBLIC_MAPBOX_TOKEN` environment variable.

### AI analysis slow

Analysis requests go to OpenAI. If not configured, uses sensible defaults.

### High CPU usage

Reduce update frequency by adjusting intervals in `Dashboard.tsx`:

```typescript
const incidentInterval = setInterval(..., 3000)  // Increase value
```

## License

MIT

## Support

For issues or questions, please open a GitHub issue or contact the development team.

---

**Emergency Response System v1.0** - Designed for rapid decision-making in high-pressure situations.
