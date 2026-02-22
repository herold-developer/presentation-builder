// ============================================================================
// PRESENTATION CONFIGURATION
// ============================================================================
// Edit this file to customize your presentation.
// Change PRESENTATION_TITLE, AUDIO_FILE, and SLIDES to match your content.
// ============================================================================

export const PRESENTATION_TITLE = 'My Presentation'

// Audio file path (relative to public/)
export const AUDIO_FILE = '/audio/presentation.mp3'

// Slide definitions
// - id: unique slide number
// - title: main heading
// - subtitle: optional subheading (usually for title slides)
// - content: optional body text
// - points: optional bullet list
// - layers, failures, lessons, timeline: optional structured content
// - timeStart/timeEnd: audio sync timing (in seconds)
export const SLIDES = [
  {
    id: 1,
    title: 'Example Presentation',
    subtitle: 'Built with Presentation Builder',
    content: 'Customizable slides with audio sync.',
    timeStart: 0,
    timeEnd: 10,
  },
  {
    id: 2,
    title: 'How to Use',
    content: 'Edit src/config/slides.js to define your slides.',
    points: [
      'Generate audio with: OPENAI_API_KEY=sk-... npm run generate-audio',
      'Run dev server: npm run dev',
      'Navigate with arrow keys or space',
      'Audio syncs automatically to slides',
    ],
    timeStart: 10,
    timeEnd: 30,
  },
  {
    id: 3,
    title: 'Slide Types',
    content: 'Different content layouts to choose from.',
    points: [
      'Points: Bullet lists',
      'Layers: 3-column cards',
      'Lessons: Numbered list',
      'Timeline: Phased breakdown',
      'Failures: Error reporting format',
    ],
    timeStart: 30,
    timeEnd: 50,
  },
]
