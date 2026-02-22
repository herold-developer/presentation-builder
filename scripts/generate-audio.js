#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import https from 'https';

// NOTE: This script requires OPENAI_API_KEY environment variable
// Run: OPENAI_API_KEY=sk-... npm run generate-audio

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_API_KEY) {
  console.error('ERROR: OPENAI_API_KEY environment variable not set');
  console.error('Usage: OPENAI_API_KEY=sk-... npm run generate-audio');
  process.exit(1);
}

// Edit this to customize TTS voice
// Options: alloy, echo, fable, onyx, nova, shimmer
const VOICE = 'nova';

// Script parts to generate audio for
// Each part is a slide (or group of slides) to narrate
const scriptParts = [
  {
    text: `Welcome to my presentation. This is slide one.`,
    filename: 'slide-1.mp3'
  },
  {
    text: `This is slide two. Edit the scriptParts array in scripts/generate-audio.js to add your own narration.`,
    filename: 'slide-2.mp3'
  },
  {
    text: `This is slide three. Once you generate audio files, concatenate them and place the result in public/audio/presentation.mp3.`,
    filename: 'slide-3.mp3'
  },
];

const audioDir = path.join(path.dirname(import.meta.url.replace('file://', '')), '..', 'public', 'audio');

if (!fs.existsSync(audioDir)) {
  fs.mkdirSync(audioDir, { recursive: true });
}

async function generateAudio(text, filename) {
  console.log(`Generating ${filename}...`);

  return new Promise((resolve, reject) => {
    // Properly escape special characters
    const cleanText = text.replace(/[—–]/g, '-').replace(/"/g, '\\"');
    const data = JSON.stringify({
      model: 'tts-1',
      input: cleanText,
      voice: VOICE,
    });

    const options = {
      hostname: 'api.openai.com',
      path: '/v1/audio/speech',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
        'Content-Length': data.length,
      },
    };

    const req = https.request(options, (res) => {
      let audioData = [];
      let errorData = '';

      res.on('data', (chunk) => {
        if (res.statusCode === 200) {
          audioData.push(chunk);
        } else {
          errorData += chunk.toString();
        }
      });

      res.on('end', () => {
        if (res.statusCode === 200) {
          const buffer = Buffer.concat(audioData);
          const filepath = path.join(audioDir, filename);
          fs.writeFileSync(filepath, buffer);
          console.log(`✓ ${filename}`);
          resolve();
        } else {
          console.error(`✗ ${filename}: HTTP ${res.statusCode}`);
          if (errorData) {
            console.error(`  Error: ${errorData.substring(0, 100)}`);
          }
          reject(new Error(`HTTP ${res.statusCode}`));
        }
      });
    });

    req.on('error', (e) => {
      console.error(`✗ ${filename}: ${e.message}`);
      reject(e);
    });

    req.write(data);
    req.end();
  });
}

async function main() {
  console.log('Generating presentation audio...\n');

  try {
    for (const part of scriptParts) {
      await generateAudio(part.text, part.filename);
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log('\n✓ All audio generated successfully!');
    console.log(`Audio files in: ${audioDir}`);
    console.log('\nNEXT STEPS:');
    console.log('1. If you have FFmpeg installed, concatenate the files:');
    console.log('   ffmpeg -f concat -safe 0 -i <(for f in public/audio/slide-*.mp3; do echo "file \'$f\'"; done) -c copy public/audio/presentation.mp3');
    console.log('\n2. Or use a concat file (see README.md for details)');
    console.log('\n3. Then run: npm run dev');
  } catch (error) {
    console.error('\n✗ Audio generation failed:', error.message);
    process.exit(1);
  }
}

main();
