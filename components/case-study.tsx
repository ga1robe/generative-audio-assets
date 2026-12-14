import { Card } from "@/components/ui/card"
import { Clock, Layers, Zap } from "lucide-react"

export function CaseStudy() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Case Study: RPG Game Prototype
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">How the pipeline delivered complete audio for an indie game studio</p>
        </div>

        <div className="mx-auto max-w-4xl">
          <Card className="bg-card p-8 lg:p-12">
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-card-foreground mb-4">Project: Fantasy RPG "Shadow Realm"</h3>
              <p className="text-muted-foreground leading-relaxed">
                An indie studio needed a fast audio implementation for a game prototype. The pipeline delivered three
                musical scenes (Explorer, Battle, Ambient) as loops longer than 150 seconds, with stem separation in
                Demucs, production in LMMS, and visualization in Astrofox.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3 mb-8">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">Assets</div>
                  <div className="text-sm text-muted-foreground">3 scenes + MIDI + graphics</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">Pipeline</div>
                  <div className="text-sm text-muted-foreground">Demucs → LMMS → Astrofox</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">Time</div>
                  <div className="text-sm text-muted-foreground">2 weeks saved</div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <p className="text-sm text-muted-foreground italic">
                "The ready-to-use assets and automation let us focus on gameplay. Integration took just a few hours,
                and the audio quality exceeded our expectations."
                <span className="block mt-2 not-italic font-medium text-card-foreground">
                  — Michał K., Lead Developer
                </span>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
