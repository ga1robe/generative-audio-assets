import { Gamepad2, Video, Megaphone, Smartphone } from "lucide-react"

const audiences = [
  {
    icon: Gamepad2,
    title: "Indie Game Creators",
    description: "Easy-to-integrate assets for prototypes and production",
  },
  {
    icon: Video,
    title: "Video Producers",
    description: "Professional soundtracks for video content",
  },
  {
    icon: Megaphone,
    title: "Advertising Creators",
    description: "Dynamic audio tracks for advertising campaigns",
  },
  {
    icon: Smartphone,
    title: "App Developers",
    description: "Audio for interactive and mobile applications",
  },
]

export function Audience() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">Who It's For</h2>
          <p className="mt-4 text-lg text-muted-foreground">Solutions for a range of creative industries</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((audience, index) => (
            <div key={index} className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <audience.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{audience.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{audience.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
