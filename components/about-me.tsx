import { Card } from "@/components/ui/card"
import { User, Wrench, Brain, Music } from "lucide-react"

const traits = [
  {
    icon: User,
    label: "ISTP (Wirtuoz)",
    description: "Praktyk, który woli działanie od teorii. Myers-Briggs: ISTP-A.",
  },
  {
    icon: Brain,
    label: "Introwertyk + AQ",
    description: "Wewnętrzna motywacja, głęboka koncentracja i analityczne podejście do problemów.",
  },
  {
    icon: Music,
    label: "Muzyk / Terapeuta",
    description: "Łączenie muzyki z terapią dźwiękiem i technologią generatywną.",
  },
  {
    icon: Wrench,
    label: "AI-tool enthusiast",
    description: "Automatyzacja workflow przy pomocy AI, Python, Dockera, ffmpeg i narzędzi danych.",
  },
]

export function AboutMe() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">O mnie</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Muzyk, terapeuta i entuzjasta narzędzi AI w średnim wieku
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <Card className="bg-card p-8 lg:p-12 mb-8">
            <p className="text-muted-foreground leading-relaxed text-lg">
              Jestem introwertykiem ISTP-A (Wirtuoz) w średnim wieku, który łączy pasję do muzyki z fascynacją narzędziami AI. Pracuję
              jako terapeuta, a w wolnym czasie eksploruję generatywne audio i automatyzację workflow. Moje podejście
              jest praktyczne i analityczne — wolę działający prototyp od długich dyskusji.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Ten projekt sprawdza, czy powtarzalny pipeline może przekształcić źródłowe audio w gotowe assety przy
              użyciu kodu i automatyzacji. Odpowiedź: tak — kod jest open source.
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
