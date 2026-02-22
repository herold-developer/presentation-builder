# Presentation Builder

Build interactive, audio-synced presentations with React and OpenAI TTS. Create slides, generate narration, and deliver presentations that automatically advance as audio plays.

## Features

- **React + Vite** — Fast, modern SPA development
- **Audio-Driven Slides** — Narration syncs automatically to slide transitions
- **Customizable Slides** — JSON-based slide configuration
- **Automated TTS** — Generate MP3 narration with OpenAI's TTS API
- **Keyboard Controls** — Arrow keys / Space to navigate
- **Responsive Design** — Works on desktop and tablet
- **No External Dependencies** — Everything runs locally (except audio generation)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Customize Your Slides

Edit `src/config/slides.js`:

```javascript
export const PRESENTATION_TITLE = 'My Awesome Talk'
export const AUDIO_FILE = '/audio/presentation.mp3'

export const SLIDES = [
  {
    id: 1,
    title: 'Slide Title',
    content: 'Optional body text',
    points: ['Point 1', 'Point 2', 'Point 3'],
    timeStart: 0,
    timeEnd: 15,
  },
  // ... more slides
]
```

### 3. Generate Audio

First, add your narration to `scripts/generate-audio.js` in the `scriptParts` array:

```javascript
const scriptParts = [
  {
    text: `Your narration for slide 1 goes here.`,
    filename: 'slide-1.mp3'
  },
  {
    text: `Your narration for slide 2.`,
    filename: 'slide-2.mp3'
  },
]
```

Then generate the audio files:

```bash
OPENAI_API_KEY=sk-... npm run generate-audio
```

This creates individual MP3 files in `public/audio/`.

### 4. Concatenate Audio (if multiple files)

If you have multiple audio files, concatenate them into one:

```bash
# Using FFmpeg (install with: brew install ffmpeg)
ffmpeg -f concat -safe 0 -i concat.txt -c copy public/audio/presentation.mp3
```

Or create `concat.txt` with your files:

```
file 'public/audio/slide-1.mp3'
file 'public/audio/slide-2.mp3'
file 'public/audio/slide-3.mp3'
```

### 5. Test Locally

```bash
npm run dev
```

Opens at `http://localhost:3000/`. Play the presentation and navigate with arrow keys or Space.

### 6. Build for Deployment

```bash
npm run build
npm run preview
```

Outputs to `dist/` — ready to deploy to any static host (Vercel, Netlify, GitHub Pages, etc.).

## Slide Configuration

Define slides in `src/config/slides.js`. Each slide object supports:

| Field | Type | Description |
|-------|------|-------------|
| `id` | number | Unique slide identifier |
| `title` | string | Main heading (required) |
| `subtitle` | string | Optional secondary heading |
| `content` | string | Optional body text paragraph |
| `points` | array | Optional bullet points |
| `layers` | array | Optional 3-column card layout |
| `lessons` | array | Optional numbered list |
| `timeline` | array | Optional phased breakdown |
| `failures` | array | Optional failure list with lesson |
| `timeStart` | number | Audio start time (seconds) |
| `timeEnd` | number | Audio end time (seconds) |

### Example Slide Types

**Simple slide with bullets:**

```javascript
{
  id: 2,
  title: 'Key Points',
  content: 'Here are the main takeaways.',
  points: ['First point', 'Second point', 'Third point'],
  timeStart: 10,
  timeEnd: 30,
}
```

**Slide with 3-column cards:**

```javascript
{
  id: 3,
  title: 'Architecture',
  layers: [
    { name: 'Layer 1', desc: 'Description here' },
    { name: 'Layer 2', desc: 'Description here' },
    { name: 'Layer 3', desc: 'Description here' },
  ],
  timeStart: 30,
  timeEnd: 50,
}
```

**Slide with timeline:**

```javascript
{
  id: 4,
  title: 'Roadmap',
  timeline: [
    { phase: 'Q1', goal: 'Launch MVP' },
    { phase: 'Q2', goal: 'Add features' },
    { phase: 'Q3', goal: 'Scale' },
  ],
  timeStart: 50,
  timeEnd: 70,
}
```

## Audio Timing

The `timeStart` and `timeEnd` fields sync each slide to its narration. To find correct timings:

1. Generate all audio files
2. Check duration of each file: `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 public/audio/slide-1.mp3`
3. Calculate cumulative times:
   - Slide 1: 0 → 14.5 seconds
   - Slide 2: 14.5 → 30 seconds
   - Slide 3: 30 → 45 seconds (etc.)
4. Update `timeStart` and `timeEnd` in `src/config/slides.js`

## Customization

### Change TTS Voice

Edit `scripts/generate-audio.js`:

```javascript
const VOICE = 'nova' // or: alloy, echo, fable, onyx, shimmer
```

### Change Color Scheme

Edit `src/components/Presentation.css`. Key colors:
- `#00d4ff` — Accent color (cyan)
- `#1a1a2e` — Background (dark)
- `#fff` — Text (white)

### Add Custom CSS

Modify `src/components/Presentation.css` or add new stylesheet.

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| **Space** or **→** | Next slide |
| **←** | Previous slide |
| **Click progress bar** | Seek to position |

## Deployment

### GitHub Pages

```bash
# In vite.config.js, set base: '/repo-name/'
npm run build
# Push dist/ to gh-pages branch
```

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Drop dist/ folder into Netlify
```

## Troubleshooting

**Audio file not found:**
- Ensure `public/audio/presentation.mp3` exists
- Check console for the path it's looking for
- Regenerate audio if needed

**Slides not syncing to audio:**
- Verify `timeStart` and `timeEnd` match actual audio durations
- Use ffprobe to check file durations

**"OPENAI_API_KEY not set":**
- Make sure you run: `OPENAI_API_KEY=sk-... npm run generate-audio`
- Not: `npm run generate-audio` (key won't be passed)

**FFmpeg not found:**
- Install with: `brew install ffmpeg` (macOS) or `apt install ffmpeg` (Linux)

## License

MIT. Use freely, modify, share.

---

Built with OpenAI TTS, React, and Vite. Ready to present. 🎤
