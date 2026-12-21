import { Card } from "@/components/ui/card"
import { Clock, Layers, Zap } from "lucide-react"

export function CaseStudy() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Playable Prototype: Shadow Realm
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A solo project testing the asset packs in a real game runtime
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <Card className="bg-card p-8 lg:p-12">
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-card-foreground mb-4">
                Project: &quot;Shadow Realm&quot; — one person, two roles
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Instead of waiting for a client, I built a small browser game myself: Robert G. Game Developer
                working with The Silent Architect of Sound — the same person, openly. On a schematic wave map the
                player collects five stems (drums, bass, chords, melody, FX), switches the music between
                Explorer, Ambient and Battle, and uses a mixer to weaken the guardian. The prototype currently
                runs with synthesized placeholder sound; integrating the real pack loops is the next step.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3 mb-8">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">Mechanic</div>
                  <div className="text-sm text-muted-foreground">5 stems + mixer + 3 music states</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">Pipeline</div>
                  <div className="text-sm text-muted-foreground">flowmusic → toolkit → LMMS</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-semibold text-card-foreground">Status</div>
                  <div className="text-sm text-muted-foreground">Private playtest; public link soon</div>
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-6">
              <p className="text-sm text-muted-foreground italic">
                &quot;I built the game to test my own asset packs in a real runtime — no client, no testimonial,
                just a playable proof I can show and improve.&quot;
                <span className="block mt-2 not-italic font-medium text-card-foreground">
                  — Robert G., developer and composer (same person)
                </span>
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                The packs behind the prototype are on{" "}
                <a className="underline underline-offset-4" href="https://ga1robe.itch.io/">
                  itch.io
                </a>
                .
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
