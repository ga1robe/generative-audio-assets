# Generative Audio and Music Assets

Ready-to-use generative audio assets for game, video, and interactive media creators. The collection includes sound loops longer than 150 seconds, MIDI files, visualizations, project files, and automation scripts for Explorer, Battle, and Ambient scenes.

The assets are prepared through a three-stage pipeline: Demucs separates source audio into stems, LMMS is used for production, and Astrofox creates audio visualizations. This repository packages and presents the resulting materials as ready-to-use asset packs.

| Parameter | Value |
| --- | --- |
| Loop length | More than 150 seconds |
| Scene types | Explorer / Battle / Ambient |
| Pipeline stages | Demucs, LMMS, Astrofox |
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

The audio production pipeline has three stages:

```text
Demucs --> LMMS --> Astrofox
```

### Pipeline stages

| # | Tool | Role | Description |
| --- | --- | --- | --- |
| 1 | **Demucs** | Stem separation | Separate source audio into stems for further production |
| 2 | **LMMS** | Production | Arrange, layer instruments, and mix audio |
| 3 | **Astrofox** | Visualization | Create visualizations for audio |

### Tool categories

- **Stem separation:** Demucs
- **Production:** LMMS
- **Visualization:** Astrofox

### Supporting analysis tools

ASR can transcribe vocals, and Basic Pitch can convert melodic audio to MIDI when a project needs those additional analysis steps. They support the workflow but are not part of the three main pipeline stages listed above.

The [audio-automation-toolkit](https://github.com/ga1robe/audio-automation-toolkit) contains additional implementation details and optional automation utilities.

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
| Formats | MP3 | MP3/WAV | MP3/WAV + MP4 + optional LMMS |
| Automation script | -- | -- | ffmpeg + Python |
| Setup guide | -- | -- | Yes |
| Technical support | -- | -- | 30 days |
| Delivery | Instant | 48 hours | 3-5 business days |

---

## FAQ

**Is this project open source?**

The source code, Python scripts, and pipeline configuration are available on GitHub. Code is licensed under MIT. Audio, MIDI, graphics, videos, and other creative assets are subject to separate commercial terms.

**What formats are delivered in each package?**

Demo includes MP3; Standard includes MP3/WAV; Pro includes MP3/WAV + MP4, with an LMMS project available optionally.

**How does the pipeline work?**

The three stages are Demucs for stem separation, LMMS for production, and Astrofox for audio visualization.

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
