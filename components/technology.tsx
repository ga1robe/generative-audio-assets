import { Fragment } from "react"
import {
  Code,
  AudioWaveform as Waveform,
  ImageIcon,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"

const pipelineSteps = [
  {
    step: 1,
    name: "Demucs",
    href: "https://github.com/facebookresearch/demucs",
    description: "Separacja źródłowego audio na stemsy do dalszej pracy",
    category: "Separacja audio",
  },
  {
    step: 2,
    name: "Analysis",
    description: "Opcjonalna transkrypcja i konwersja melodii do MIDI; spektrogram do analizy audio w razie potrzeby",
    category: "Analiza (opcjonalna)",
  },
  {
    step: 3,
    name: "LMMS",
    href: "https://github.com/LMMS/lmms",
    description: "Aranżacja, layering instrumentów i miksowanie",
    category: "Produkcja",
  },
  {
    step: 4,
    name: "Astrofox",
    href: "https://github.com/astrofox-io/astrofox",
    description: "Tworzenie wizualizacji audio i animowanego waveformu",
    category: "Wizualizacja",
  },
]

const technologies: { icon: LucideIcon; category: string; tools: { name: string; href?: string }[] }[] = [
  {
    icon: Waveform,
    category: "Separacja audio",
    tools: [
      { name: "Demucs", href: "https://github.com/facebookresearch/demucs" },
      { name: "Separacja na stemsy" },
    ],
  },
  {
    icon: Code,
    category: "Produkcja",
    tools: [
      { name: "LMMS", href: "https://github.com/LMMS/lmms" },
      { name: "Aranżacja i miksowanie" },
    ],
  },
  {
    icon: ImageIcon,
    category: "Wizualizacja",
    tools: [
      { name: "Astrofox", href: "https://github.com/astrofox-io/astrofox" },
      { name: "Audio-reactive video" },
    ],
  },
]

export function Technology() {
  return (
    <section id="technology" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Pipeline techniczny
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Trzy główne etapy produkcji z opcjonalną analizą audio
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
                        {" / "}
                        <a
                          href="https://github.com/spotify/basic-pitch"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-accent underline underline-offset-4 hover:text-accent/80"
                        >
                          Basic Pitch
                        </a>
                        <span> — opcjonalna transkrypcja i audio-to-MIDI.</span>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pipeline flow */}
        <div className="mx-auto max-w-4xl mb-16">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {pipelineSteps.map((step, index) => (
              <div key={step.step} className="flex items-center gap-3">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent font-bold text-sm border border-accent/30">
                    {step.step}
                  </div>
                  {step.href ? (
                    <a
                      href={step.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 text-xs font-semibold text-foreground underline decoration-accent/60 underline-offset-4 hover:text-accent whitespace-nowrap"
                    >
                      {step.name}
                    </a>
                  ) : (
                    <span className="mt-2 text-xs font-semibold text-foreground whitespace-nowrap">{step.name}</span>
                  )}
                  <span className="text-[10px] text-muted-foreground">{step.category}</span>
                </div>
                {index < pipelineSteps.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-accent/50 flex-shrink-0 mt-[-1rem]" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Detailed steps */}
        <div className="grid gap-8 lg:grid-cols-2 mb-16">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-6">Etapy pipeline i narzędzia wspierające</h3>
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
            <h3 className="text-xl font-semibold text-foreground mb-6">Przebieg produkcji</h3>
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
            Cały pipeline jest open source i dostępny na{" "}
            <a
              href="https://github.com/ga1robe/generative-audio-assets"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent underline underline-offset-4 hover:text-accent/80 transition-colors"
            >
              GitHub
            </a>
            . Pipeline łączy separację stemów, produkcję muzyczną i wizualizację audio.
          </p>
        </div>
      </div>
    </section>
  )
}
