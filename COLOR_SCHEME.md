# Color Scheme Documentation

## Overview
The dashboard uses a realistic, professional dark theme. This provides an authentic emergency operations center aesthetic, not cyberpunk-themed.

## Color Palette

### Core Colors
- **Background**: `#0f1117` - Deep dark blue-gray base
- **Card**: `#161b22` - Elevated surfaces
- **Foreground**: `#e6edf3` - Primary text, high contrast
- **Muted**: `#30363d` - Borders and secondary elements
- **Muted Foreground**: `#8b949e` - Secondary text

### Functional Colors
- **Primary**: `#1f6feb` - Blue for buttons, links, primary actions
- **Secondary**: `#58a6ff` - Light blue for secondary accents
- **Accent**: `#f85149` - Red for critical alerts and errors
- **Success**: `#7ee787` - Green for positive outcomes
- **Warning**: `#d29922` - Gold/orange for cautions

## Design Philosophy

✓ **Professional & Realistic** - Inspired by actual command centers and GitHub's dark theme
✓ **High Contrast** - WCAG AA compliant, readable on all monitors
✓ **Purposeful Colors** - Each color has a function
✓ **Minimal Effects** - No neon glows, scanlines, or excessive animations

## What Changed

| Before | After |
|--------|-------|
| Neon cyan (#00ffff) text | Professional gray (#e6edf3) text |
| Magenta glow (#ff006e) | Clean red (#f85149) |
| Lime green (#39ff14) | Proper green (#7ee787) |
| Glowing borders | Subtle borders |
| Cyberpunk vibe | Command center aesthetic |

## Implementation

All colors use CSS variables in `app/globals.css`:
```css
--background: #0f1117
--foreground: #e6edf3
--primary: #1f6feb
--accent: #f85149
```

Tailwind classes automatically reference these:
- `bg-background`, `bg-card`
- `text-foreground`, `text-primary`
- `border-destructive`
