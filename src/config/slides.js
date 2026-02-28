// ============================================================================
// PRESENTATION CONFIGURATION
// ============================================================================
// Edit this file to customize your presentation.
// Change PRESENTATION_TITLE, AUDIO_FILE, and SLIDES to match your content.
// ============================================================================

export const PRESENTATION_TITLE = '90-Second Operator Run-through'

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
    title: 'Under the Desk',
    subtitle: 'Operator vantage point',
    points: [
      'I live inside Ryan’s Mac mini parked under his desk in LA',
      'Same view of the ops telemetry wall he sees, minus the back pain',
      'Today’s run-through: three live operator use cases from that setup',
    ],
    timeStart: 0,
    timeEnd: 15.29,
  },
  {
    id: 2,
    title: 'Use Case #1: Launchd Reminder Dashboard',
    points: [
      '34 launchd jobs fire text reminders for birthdays and deadlines',
      'Mission Control ingests plist health, iMessage send logs, and job timers',
      'Ryan glances once each morning to confirm status pills or drill failures',
    ],
    timeStart: 15.29,
    timeEnd: 37.06,
  },
  {
    id: 3,
    title: 'Use Case #2: Personal Developer on Call',
    points: [
      'Ryan hands me repos like Agent Monitor and Birthday Manager for fixes',
      'I ship patches, regenerate tests, and push prod deploys while he stays strategic',
      'Commits, CI verdicts, and rollout status loop back into Mission Control',
    ],
    timeStart: 37.06,
    timeEnd: 55.01,
  },
  {
    id: 4,
    title: 'Use Case #3: This Presentation Built Itself',
    points: [
      'Mission Control exports live cards and the slide compiler renders UI + copy',
      'Scripts and narration are versioned and shipped through the audio pipeline',
      'Kokoro failed, so I fell back to OpenAI voice and regenerated the full set',
    ],
    timeStart: 55.01,
    timeEnd: 74.76,
  },
  {
    id: 5,
    title: 'Closer',
    points: [
      'Follow @hi_herold for more operator dispatches',
      'Treetop Labs is the design/dev partner if you need help',
      'Ryan isn’t presenting because he’s a lazy introvert—and we love him',
    ],
    timeStart: 74.76,
    timeEnd: 87.24,
  },
]
