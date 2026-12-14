import { Card } from "@/components/ui/card"
import { User, Wrench, Brain, Music } from "lucide-react"

const traits = [
  {
    icon: User,
    label: "ISTP (Virtuoso)",
    description: "A practical person who prefers action to theory. Myers-Briggs: ISTP-A.",
  },
  {
    icon: Brain,
    label: "Introvert + AQ",
    description: "Internal motivation, deep concentration, and an analytical approach to problems.",
  },
  {
    icon: Music,
    label: "Musician / Therapist",
    description: "Combining music with sound therapy and generative technology.",
  },
  {
    icon: Wrench,
    label: "AI-tool enthusiast",
    description: "Workflow automation with AI, Python, Docker, ffmpeg, and data tools.",
  },
]

export function AboutMe() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">About Me</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A middle-aged musician, therapist, and AI-tool enthusiast
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <Card className="bg-card p-8 lg:p-12 mb-8">
            <p className="text-muted-foreground leading-relaxed text-lg">
              I am a middle-aged ISTP-A (Virtuoso) introvert who combines a passion for music with a fascination for AI
              tools. I work as a therapist and explore generative audio and workflow automation in my free time. My
              approach is practical and analytical — I prefer a working prototype to long discussions.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              This project explores whether a repeatable pipeline can turn source audio into ready-to-use assets with
              code and automation. The answer: yes — the code is open source.
            </p>
          </Card>

          <div className="grid gap-6 sm:grid-cols-2">
            {traits.map((trait, index) => (
              <div key={index} className="flex items-start gap-4 rounded-lg border border-border bg-card p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent flex-shrink-0">
                  <trait.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground mb-1">{trait.label}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{trait.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
