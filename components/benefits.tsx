import { Card } from "@/components/ui/card"
import { Music, FileAudio, Cog, Zap } from "lucide-react"

const benefits = [
  {
    icon: Music,
    title: "Gotowe sceny 150s+",
    description: "Explorer / Battle / Ambient — natychmiastowe użycie w Twoich projektach",
  },
  {
    icon: FileAudio,
    title: "Pełny pakiet plików",
    description: "MP3 w Demo, MP3/WAV w Standard oraz MP4 i opcjonalny projekt LMMS w Pro",
  },
  {
    icon: Cog,
    title: "Trzyetapowy pipeline",
    description: "Demucs do separacji audio, LMMS do produkcji i Astrofox do wizualizacji",
  },
  {
    icon: Zap,
    title: "Optymalizacja zasobów",
    description: "Przejrzysty proces od separacji stemów do gotowej wizualizacji",
  },
]

export function Benefits() {
  return (
    <section id="benefits" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">Co oferuję</h2>
          <p className="mt-4 text-lg text-muted-foreground">Kompleksowe rozwiązania audio dla Twojego projektu</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Card key={index} className="bg-card p-6 hover:shadow-lg transition-shadow">
              <benefit.icon className="h-10 w-10 text-accent mb-4" />
              <h3 className="text-lg font-semibold text-card-foreground mb-2">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
