# Quick Start Guide

## 🚀 Get Started in 2 Minutes

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Run the Dashboard
```bash
pnpm dev
```

Open `http://localhost:3000` and you'll see the live command center.

## 📊 What You Get

### Out of the Box
✅ Real-time SOS request monitoring
✅ Live incident heatmap with color intensity
✅ Automated incident generation (for demo)
✅ Statistics and analytics charts
✅ AI severity analysis (requires OpenAI key)
✅ Emergency alert broadcaster
✅ System status monitoring

### Real-time Features
- Incidents auto-generate every ~3 seconds
- SOS requests appear every ~2 seconds
- System status updates automatically
- All data flows through React state management

## 🔧 Optional Enhancements

### Add AI Incident Analysis
1. Get an OpenAI API key: https://openai.com/api/
2. Create `.env.local`:
```
OPENAI_API_KEY=your_key_here
```
3. Reload page - AI analysis will now work!

### Add Real Mapbox Maps
1. Get Mapbox token: https://mapbox.com
2. Add to `.env.local`:
```
NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here
```
3. Reload page - Mapbox replaces canvas heatmap

## 🎮 Interactive Features

### SOS Panel
- Click **ACK** to acknowledge emergency requests
- Red pulses indicate critical requests
- Shows exact GPS coordinates

### Incident Heatmap
- Click any colored dot to see incident details
- Colors indicate severity: Green < Yellow < Pink < Red
- Shows type, location, affected people, and AI analysis

### Broadcast Alert
- Type emergency message
- Select priority level
- Click Broadcast to send
- View recent broadcasts below

### Statistics
- Severity breakdown in donut chart
- Incident type distribution bar chart
- Activity timeline showing incidents vs SOS over time

## 📁 Key Files

| File | Purpose |
|------|---------|
| `components/dashboard/Dashboard.tsx` | Main orchestrator |
| `lib/types.ts` | Data models + mock generators |
| `app/globals.css` | Cyberpunk theme & animations |
| `tailwind.config.ts` | Color palette & styling |
| `app/api/analyze-incident/route.ts` | AI analysis endpoint |

## 🎨 Customizing Colors

Edit `tailwind.config.ts`:
```typescript
cyberpunk: {
  bg: '#0a0e27',        // Darker? Change this
  cyan: '#00ffff',      // Different neon? Change this
  magenta: '#ff006e',   // Custom accent? Change this
}
```

## 🔌 Connecting Real Data

Replace mock generators in `lib/types.ts`:

**Before:**
```typescript
generateMockIncident()
```

**After:**
```typescript
async function fetchIncidentsFromAPI() {
  const res = await fetch('your-api.com/incidents')
  return res.json()
}
```

## 📱 Deploying to Vercel

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard:
   - `OPENAI_API_KEY`
   - `NEXT_PUBLIC_MAPBOX_TOKEN`
4. Deploy!

## ⚡ Performance Tips

- Dashboard works great on 100+ incidents
- Fallback canvas rendering if Mapbox unavailable
- Real-time updates throttled automatically
- Mobile responsive (tested on iPhone 14)

## 🐛 Troubleshooting

**No map showing?**
→ Canvas fallback is working. Add Mapbox token to see interactive map.

**AI analysis not working?**
→ Add OPENAI_API_KEY. Dashboard uses sensible defaults if missing.

**Real-time data not updating?**
→ Check browser console (F12) for errors. Restart dev server.

## 📞 Need Help?

Check `README.md` for comprehensive documentation or GitHub Issues.

---

**Ready?** → `pnpm dev` and start monitoring! 🚨
