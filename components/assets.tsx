import { Card } from "@/components/ui/card"
import { Compass, Swords, Cloud, FileAudio, Image, Music2 } from "lucide-react"

const scenes = [
  {
    icon: Compass,
    name: "Explorer",
    description: "Spokojna, przestrzenna muzyka do eksploracji, menu i dialogów.",
  },
  {
    icon: Swords,
    name: "Battle",
    description: "Dynamiczna, energetyczna muzyka do walki i scen akcji.",
  },
  {
    icon: Cloud,
    name: "Ambient",
    description: "Atmosferyczne tło do cutscenek, ekranów ładowania i otoczenia.",
  },
]

const deliverables = [
  {
    icon: FileAudio,
    name: "Audio",
    description: "MP3 (320 kbps) i WAV (44,1 kHz / 16-bit), zależnie od pakietu.",
  },
  {
    icon: Music2,
    name: "MIDI i projekty",
    description: "Pliki MIDI poszczególnych stemów; projekt LMMS (.mmpz) opcjonalnie w Pro.",
  },
  {
    icon: Image,
    name: "Grafiki i wideo",
    description: "Grafiki PNG, także z przezroczystym tłem; MP4 (1080p, H.264) w pakiecie Pro.",
  },
]

export function Assets() {
  return (
    <section id="assets" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Assety audio
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Pętle dłuższe niż 150 sekund, przygotowane do ponownego użycia w grach, filmach i projektach interaktywnych.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {scenes.map((scene) => (
            <Card key={scene.name} className="bg-card p-6">
              <scene.icon className="mb-4 h-8 w-8 text-accent" />
              <h3 className="mb-2 text-lg font-semibold text-card-foreground">{scene.name}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{scene.description}</p>
            </Card>
          ))}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {deliverables.map((item) => (
            <div key={item.name} className="flex items-start gap-4 rounded-lg border border-border bg-muted/30 p-5">
              <item.icon className="h-6 w-6 flex-shrink-0 text-accent" />
              <div>
                <h3 className="font-semibold text-foreground">{item.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
