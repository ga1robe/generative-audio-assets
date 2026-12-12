# Generative Audio and Music Assets

Ready-to-use generative audio assets for game, video, and interactive media creators. The collection includes sound loops longer than 150 seconds, MIDI files, visualizations, project files, and automation scripts for Explorer, Battle, and Ambient scenes.

The assets are produced through a two-stage workflow: [audio-automation-toolkit](https://github.com/ga1robe/audio-automation-toolkit) analyzes source audio, separates it into six stems with Demucs, extracts metadata, converts stems to MIDI, and transcribes vocals. This repository packages and presents the resulting materials as ready-to-use asset packs.

| Parameter | Value |
| --- | --- |
| Loop length | More than 150 seconds |
| Scene types | Explorer / Battle / Ambient |
| Main pipeline tools | Docker, Demucs, Basic Pitch, Whisper/faster-whisper, LMMS, Astrofox, ffmpeg |
| Code license | MIT (code and scripts only) |
| Asset license | Separate commercial license |

> Repository: <https://github.com/ga1robe/generative-audio-assets>

---

## Table of Contents

1. [Audio Assets](#audio-assets)
2. [Technical Pipeline](#technical-pipeline)
3. [Integrations](#integrations)
4. [About Me](#about-me)
5. [Packages](#packages)
6. [FAQ](#faq)
7. [Local Setup](#local-setup)
8. [License](#license)

---

## Audio Assets

Each asset is a generated audio loop longer than 150 seconds and prepared for reuse in interactive projects. The available scene types are:

| Scene | Character | Use cases |
| --- | --- | --- |
| **Explorer** | Calm, melodic, spacious | Exploration, menus, dialogue |
| **Battle** | Dynamic and energetic | Combat, action, tense scenes |
| **Ambient** | Atmospheric and immersive | Background, cutscenes, loading screens |

Output formats:

- Audio: MP3 (320 kbps), WAV (44.1 kHz / 16-bit)
- MIDI: individual stem files for further editing
- Video: MP4 (1080p, H.264) with a visualization
- Project: LMMS (.mmpz)
- Graphics: PNG, including transparent-background assets

---

## Technical Pipeline

The generation and preparation workflow is:

```text
flowmusic.app --> Demucs --> ASR --> Basic Pitch --> LMMS --> Astrofox --> ffmpeg --> Python automation
```

### Pipeline stages

| # | Tool | Role | Description |
| --- | --- | --- | --- |
| 1 | **[flowmusic.app](https://www.flowmusic.app/)** | Generation | Generate source music from text prompts |
| 2 | **Demucs** | Stem separation | Split source audio into six stems: vocals, drums, bass, guitar, piano, and other |
| 3 | **ASR** | Speech recognition | Extract and transcribe vocals with Whisper/faster-whisper or a compatible transcription module |
| 4 | **Basic Pitch** | Audio-to-MIDI | Convert melodic stems to MIDI; use heuristics for drums and bass |
| 5 | **LMMS** | Production | Arrange MIDI, layer instruments, and prepare mixes |
| 6 | **Astrofox** | Visualization | Generate audio visualizations and spectrograms |
| 7 | **ffmpeg** | Encoding | Combine audio and video and convert formats |
| 8 | **Docker and Python** | Automation | Run the pipeline in isolated environments and automate batch processing |

### Tool categories

- **Generation:** [flowmusic.app](https://www.flowmusic.app/) for source audio
- **Analysis and production:** Demucs, Basic Pitch, LMMS, and ASR
- **Visualization and encoding:** Astrofox and ffmpeg
- **Automation:** Python scripts and Docker containers

The complete technical implementation is documented in [ga1robe/audio-automation-toolkit](https://github.com/ga1robe/audio-automation-toolkit). It can process long recordings in chunks, generate a consolidated `manifest.json`, and run Docker workloads across separate base, TensorFlow, and ASR environments.

---

## Integrations

The integration design is still being considered. The intended workflow is based on a generated `manifest.json` as the central asset record, with optional tracking and notifications around it.

### Notion -- knowledge base

Use the free Notion plan as an optional knowledge base for pipeline documentation, prompt templates, experiments, and technical references. A full database can be created in the free plan if the project stays within its limits.

### Google Sheets -- asset tracking

Track the status of every asset, including file name, scene type, pipeline stage, output format, and last modification date. Scripts can append or update rows from the pipeline output.

### Discord -- event notifications

A free alternative to Zapier is under consideration for Discord notifications. Suitable options include Discord webhooks, a small Python notifier invoked by pipeline scripts, or n8n/Make in a self-hosted or free tier. Notifications can cover render completion, pipeline errors, and newly generated assets.

### Data flow

```text
Audio automation toolkit
  --> manifest.json
  --> Python automation / local scripts
       --> Notion (optional documentation)
       --> Google Sheets (optional asset tracking)
       --> Discord webhook (optional notifications)
```

---

## About Me

I am a musician, therapist, and AI-tool enthusiast in middle age.

I am an introverted ISTP-A (Virtuoso) who combines music with a fascination for AI tools. I work as a therapist and explore generative audio and workflow automation in my free time. My approach is practical and analytical: I prefer a working prototype to a long discussion.

This project explores whether a repeatable pipeline can transform AI-generated source audio into ready-to-use assets with code and automation.

| Trait | Description |
| --- | --- |
| ISTP-A (Virtuoso) | A practical person who prefers action to theory |
| Introvert + AQ | Internal motivation, deep concentration, analytical thinking |
| Musician / therapist | Combining music, sound therapy, and generative technology |
| AI-tool enthusiast | Workflow automation with AI, Python, Docker, ffmpeg, and data tools |

---

## Packages

| | Demo | Standard | Pro |
| --- | --- | --- | --- |
| Price | Free | 399 PLN | 799 PLN |
| 150-second scenes | 1 | 3 (Explorer, Battle, Ambient) | 3 + full MP4 video |
| MIDI and graphics | -- | Yes | Yes |
| Formats | MP3 | MP3/WAV + LMMS | MP3/WAV + LMMS + MP4 |
| Automation script | -- | -- | ffmpeg + Python |
| Setup guide | -- | -- | Yes |
| Technical support | -- | -- | 30 days |
| Delivery | Instant | 48 hours | 3-5 business days |

---

## FAQ

**Is this project open source?**

The source code, Python scripts, and pipeline configuration are available on GitHub. Code is licensed under MIT. Audio, MIDI, graphics, videos, and other creative assets are subject to separate commercial terms.

**What formats are delivered?**

Audio: MP3 (320 kbps) and WAV (44.1 kHz, 16-bit). Each stem is available as MIDI where applicable. Video: MP4 (1080p, H.264). Projects: LMMS (.mmpz). Graphics: PNG.

**How does the pipeline work?**

Source audio from [flowmusic.app](https://www.flowmusic.app/) is processed by the [audio-automation-toolkit](https://github.com/ga1robe/audio-automation-toolkit): Demucs separates stems, ASR transcribes vocals, Basic Pitch and heuristics convert stems to MIDI, and optional tools generate visualizations and report data. See that repository's README for Docker commands and `manifest.json` details.

**What are the 150-second scenes?**

They are generated loops longer than 150 seconds, prepared for reuse in Explorer, Battle, and Ambient contexts.

**How do the integrations work?**

Notion can serve as a free knowledge base, Google Sheets can track assets, and Discord webhooks or a small free automation service can send notifications. These integrations are optional and may be refined over time.

**Can the assets be used commercially?**

Commercial use is covered by the terms of the selected package. The assets may not be resold as standalone products or redistributed as an asset pack. The code and scripts are available under MIT.

---

## Local Setup

```bash
# Clone the repository
git clone https://github.com/ga1robe/generative-audio-assets.git
cd generative-audio-assets

# Install dependencies (Node.js 18+ required)
pnpm install

# Start the development server
pnpm dev
```

The application is available at `http://localhost:3000`.

### Site Technologies

- Next.js 15 (App Router)
- Tailwind CSS v4
- shadcn/ui
- TypeScript
- Vercel Analytics

---

## License

Source code, scripts, and software in this repository are licensed under [MIT](LICENSE). The MIT license does not cover audio assets, text, graphics, MIDI files, or music projects. These materials are available under the separate commercial license described for each package; review the package terms before use.

---

&copy; 2026 AudioGen -- generative audio assets. Code is open source on [GitHub](https://github.com/ga1robe/generative-audio-assets).
