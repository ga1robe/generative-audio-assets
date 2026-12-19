# Generative Audio and Music Assets

Ready-to-use generative audio assets for game, video, and interactive media creators. The collection includes sound loops longer than 150 seconds, MIDI files, visualizations, project files, and automation scripts for Explorer, Battle, and Ambient scenes.

The production pipeline runs Demucs, Analysis, Basic Pitch, and LMMS in order, followed by Astrofox in the Pro package. Analysis can create vocal transcripts in `.txt`, `.json`, and `.srt` formats, as well as optional spectrogram images for each stem. Basic Pitch converts melodic audio to MIDI. Astrofox creates visualizations and, in Pro, a `manifest.json`.

| Parameter | Value |
| --- | --- |
| Loop length | More than 150 seconds |
| Scene types | Explorer / Battle / Ambient |
| Pipeline stages | Demucs, Analysis, Basic Pitch, LMMS, Astrofox (Pro) |
| Supporting analysis | ASR (Whisper/faster-whisper), optional spectrograms |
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

## Ready-made packs vs custom packages

**Ready-made packs (itch.io):** finished Explorer / Ambient / Battle loops by
The Silent Architect of Sound, instant download, from $1:
https://ga1robe.itch.io/

**Custom packages (this site):** scenes generated and prepared for your
project — MP3/WAV, MIDI, graphics, optional LMMS project and automation
script (Standard 399 PLN, Pro 799 PLN).

Public examples of the workflow are also on SoundCloud:
https://soundcloud.com/aleksander-22

The toolkit behind both is open source on GitHub:
https://github.com/ga1robe/audio-automation-toolkit

Earlier itch.io packs were produced with Spleeter (5 stems). The current
pipeline uses Demucs (6 stems); historical packs keep their original
description until they are regenerated.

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

Pipeline stages in order: Demucs, Analysis, Basic Pitch, LMMS, and Astrofox (Pro only).

### Pipeline stages

| # | Tool | Role | Description |
| --- | --- | --- | --- |
| 1 | **[Demucs](https://github.com/facebookresearch/demucs)** | Stem separation | Separate source audio into stems for production |
| Supporting analysis tools | **[ASR (Whisper)](https://github.com/openai/whisper)**, [faster-whisper](https://github.com/SYSTRAN/faster-whisper) | Vocal transcription | Optional transcription of vocals |
| 2 | Analysis | Audio analysis | Create vocal transcripts in `.txt`, `.json`, and `.srt` formats. Spectrogram images for each stem are optional |
| 3 | **[Basic Pitch](https://github.com/spotify/basic-pitch)** | Audio-to-MIDI | Convert melodic audio to MIDI |
| 4 | **[LMMS](https://github.com/LMMS/lmms)** | Production | Arrange, layer instruments, and prepare mixes |
| 5 | **[Astrofox](https://github.com/astrofox-io/astrofox)** (Pro) | Visualization | Generate audio visualizations and a `manifest.json` in the Pro package |

### Tool categories

- **Stem separation:** Demucs
- **Analysis:** ASR for vocals; optional spectrogram images for each stem
- **Audio-to-MIDI:** Basic Pitch
- **Production:** LMMS
- **Visualization:** Astrofox (Pro)

ASR transcripts and spectrogram images are optional analysis outputs. See [audio-automation-toolkit](https://github.com/ga1robe/audio-automation-toolkit) for related automation details.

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

The audio automation toolkit produces a `manifest.json`. Python automation and local scripts can use it for optional Notion documentation, Google Sheets asset tracking, and Discord webhook notifications.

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

Demucs separates stems. Analysis can create vocal transcripts and optional spectrograms; Basic Pitch converts melodic audio to MIDI. LMMS is used for production, and Astrofox creates visualizations in the Pro package.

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

# Install dependencies (Node.js 20.9+ required)
npm install

# Start the development server
npm run dev
```

The application is available at `http://localhost:3000`.

### Site Technologies

- Next.js 16 (App Router)
- Tailwind CSS v4
- shadcn/ui
- TypeScript
- Vercel Analytics

---

## License

Source code, scripts, and software in this repository are licensed under [MIT](LICENSE). The MIT license does not cover audio assets, text, graphics, MIDI files, or music projects. These materials are available under the separate commercial license described for each package; review the package terms before use.

---

&copy; 2026 AudioGen -- generative audio assets. Code is open source on [GitHub](https://github.com/ga1robe/generative-audio-assets).
