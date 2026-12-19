import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, ArrowRight } from "lucide-react"

const packages = [
  {
    name: "Demo",
    price: "Free",
    description: "Quick use and testing",
    features: ["1 scene 150s+ (audio)", "Mini visualization graphic", "Format: MP3", "Instant access"],
    cta: "Get Demo",
    highlighted: false,
  },
  {
    name: "Standard",
    price: "399 PLN",
    description: "Complete asset set",
    features: [
      "3 scenes (Explorer, Battle, Ambient)",
      "MIDI files + graphics",
      "Format: MP3/WAV",
      "Delivery within 48 hours",
    ],
    cta: "Order Now",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "799 PLN",
    description: "Full automation",
    features: [
      "Everything in the Standard package",
      "Format: MP3/WAV + MP4 + LMMS (optional)",
      "Automation script (ffmpeg + Python)",
      "Setup guide",
      "30 days of technical support",
    ],
    cta: "Choose Pro",
    highlighted: false,
  },
]

export function Packages() {
  return (
    <section id="packages" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Example Packages
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">Custom packages prepared for your project — ready-made packs are available separately on itch.io</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <Card
              key={index}
              className={`relative p-8 ${pkg.highlighted ? "border-accent shadow-lg scale-105" : "bg-card"}`}
            >
              {pkg.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-accent px-4 py-1 text-sm font-medium text-accent-foreground">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-card-foreground mb-2">{pkg.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-card-foreground">{pkg.price}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full ${pkg.highlighted ? "bg-accent text-accent-foreground hover:bg-accent/90" : ""}`}
                variant={pkg.highlighted ? "default" : "outline"}
              >
                {pkg.cta}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Card>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-3xl text-center text-sm text-muted-foreground space-y-3">
          <p>
            <strong className="text-foreground">Ready-made packs:</strong> finished Explorer / Ambient / Battle
            loops by The Silent Architect of Sound, instant download from $1 on{" "}
            <a className="underline underline-offset-4" href="https://ga1robe.itch.io/">itch.io</a>.{" "}
            <strong className="text-foreground">Custom packages above</strong> are generated and prepared for
            your project.
          </p>
          <p>
            Public examples:{" "}
            <a className="underline underline-offset-4" href="https://soundcloud.com/aleksander-22">SoundCloud</a>
            {" · "}Open-source toolkit:{" "}
            <a className="underline underline-offset-4" href="https://github.com/ga1robe/audio-automation-toolkit">
              audio-automation-toolkit
            </a>
          </p>
          <p>
            Earlier itch.io packs used Spleeter (5 stems); the current pipeline uses Demucs (6 stems).
          </p>
        </div>
      </div>
    </section>
  )
}
