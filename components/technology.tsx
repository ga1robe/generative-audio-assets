import { Fragment } from "react"
import {
  Code,
  AudioWaveform as Waveform,
  ImageIcon,
  type LucideIcon,
} from "lucide-react"

const pipelineSteps = [
  {
    step: 1,
    name: "Demucs",
    href: "https://github.com/facebookresearch/demucs",
    description: "Separate source audio into stems for further production",
    category: "Audio Separation",
  },
  {
    step: 2,
    name: "Analysis",
    description: "Transcribe vocals to .txt, .json, and .srt files; optional spectrogram images for each stem",
    category: "Audio Analysis",
  },
  {
    step: 3,
    name: "Basic Pitch",
    href: "https://github.com/spotify/basic-pitch",
    description: "Convert melodies from audio to MIDI",
    category: "Audio-to-MIDI",
  },
  {
    step: 4,
    name: "LMMS",
    href: "https://github.com/LMMS/lmms",
    description: "Arrange, layer instruments, and mix",
    category: "Production",
  },
  {
    step: 5,
    name: "Astrofox (Pro)",
    href: "https://github.com/astrofox-io/astrofox",
    description: "Create audio visualizations and a manifest.json file in the Pro package",
    category: "Visualization (Pro)",
  },
]

const technologies: { icon: LucideIcon; category: string; tools: { name: string; href?: string }[] }[] = [
  {
    icon: Waveform,
    category: "Audio Separation",
    tools: [
      { name: "Demucs", href: "https://github.com/facebookresearch/demucs" },
      { name: "Stem separation" },
    ],
  },
  {
    icon: Code,
    category: "Audio Analysis",
    tools: [
      { name: "ASR (Whisper)", href: "https://github.com/openai/whisper" },
      { name: "faster-whisper", href: "https://github.com/SYSTRAN/faster-whisper" },
      { name: "Spectrograms (optional)" },
    ],
  },
  {
    icon: Waveform,
    category: "Audio-to-MIDI Conversion",
    tools: [
      { name: "Basic Pitch", href: "https://github.com/spotify/basic-pitch" },
      { name: "Melody-to-MIDI conversion" },
    ],
  },
  {
    icon: Code,
    category: "Production",
    tools: [
      { name: "LMMS", href: "https://github.com/LMMS/lmms" },
      { name: "Arrangement and mixing" },
    ],
  },
  {
    icon: ImageIcon,
    category: "Visualization",
    tools: [
      { name: "Astrofox (Pro)", href: "https://github.com/astrofox-io/astrofox" },
      { name: "Audio visualizations and manifest.json" },
    ],
  },
]

export function Technology() {
  return (
    <section id="technology" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Technical Pipeline
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Demucs, audio analysis, MIDI conversion, and production; Astrofox visualizations in the Pro package
          </p>
        </div>

        <div className="mx-auto mb-12 max-w-5xl overflow-x-auto rounded-lg border border-border bg-card">
          <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
            <thead className="bg-muted/50 text-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Pipeline stages</th>
                <th scope="col" className="px-5 py-3 font-semibold">Tool</th>
                <th scope="col" className="px-5 py-3 font-semibold">Role</th>
                <th scope="col" className="px-5 py-3 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-muted-foreground">
              {pipelineSteps.map((step) => (
                <Fragment key={step.step}>
                  <tr>
                    <td className="px-5 py-4 font-medium text-foreground">{step.step}</td>
                    <td className="px-5 py-4">
                      {step.href ? (
                        <a
                          href={step.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-foreground underline decoration-accent/60 underline-offset-4 hover:text-accent"
                        >
                          {step.name}
                        </a>
                      ) : (
                        <span className="font-semibold text-foreground">{step.name}</span>
                      )}
                    </td>
                    <td className="px-5 py-4">{step.category}</td>
                    <td className="px-5 py-4">{step.description}</td>
                  </tr>
                  {step.name === "Demucs" && (
                    <tr className="bg-muted/20">
                      <th scope="row" className="px-5 py-4 font-semibold text-foreground">
                        Supporting analysis tools
                      </th>
                      <td colSpan={3} className="px-5 py-4">
                        <a
                          href="https://github.com/openai/whisper"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent underline underline-offset-4 hover:text-accent/80"
                        >
                          ASR (Whisper)
                        </a>
                        {" / "}
                        <a
                          href="https://github.com/SYSTRAN/faster-whisper"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent underline underline-offset-4 hover:text-accent/80"
                        >
                          faster-whisper
                        </a>
                        <span> — optional vocal transcription.</span>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Detailed steps */}
        <div className="grid gap-8 lg:grid-cols-2 mb-16">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6">Pipeline Stages and Supporting Tools</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {technologies.map((tech, index) => (
                <div key={index} className="rounded-lg border border-border bg-card p-6">
                  <tech.icon className="h-8 w-8 text-accent mb-3" />
                  <div className="font-semibold text-card-foreground mb-2">{tech.category}</div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    {tech.tools.map((tool, idx) => (
                      <div key={idx}>
                        {tool.href ? (
                          <a
                            href={tool.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline decoration-accent/60 underline-offset-4 hover:text-accent"
                          >
                            {tool.name}
                          </a>
                        ) : (
                          tool.name
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6">Production Workflow</h3>
            <div className="space-y-4">
              {pipelineSteps.map((step) => (
                <div key={step.step} className="flex items-start gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent font-semibold text-sm flex-shrink-0">
                    {step.step}
                  </div>
                  <div className="pt-0.5">
                    {step.href ? (
                      <a
                        href={step.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground font-medium underline decoration-accent/60 underline-offset-4 hover:text-accent"
                      >
                        {step.name}
                      </a>
                    ) : (
                      <div className="text-foreground font-medium">{step.name}</div>
                    )}
                    <div className="text-sm text-muted-foreground">{step.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl text-center">
          <p className="text-muted-foreground leading-relaxed">
            The pipeline code is available on{" "}
            <a
              href="https://github.com/ga1robe/generative-audio-assets"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4 hover:text-accent/80 transition-colors"
            >
              GitHub
            </a>
            . The stages are Demucs, Analysis, Basic Pitch, and LMMS; Astrofox creates visualizations in the Pro package.
          </p>
        </div>
      </div>
    </section>
  )
}
