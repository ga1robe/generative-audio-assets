import { Card } from "@/components/ui/card"
import { BookOpen, Table, MessageCircle } from "lucide-react"

const integrations = [
  {
    icon: BookOpen,
    name: "Notion",
    role: "Baza wiedzy",
    description:
      "Opcjonalne miejsce na dokumentację pipeline, notatki z eksperymentów, szablony promptów i referencje techniczne.",
    status: "Rozważana",
  },
  {
    icon: Table,
    name: "Google Sheets",
    role: "Tracking assetow",
    description:
      "Opcjonalny rejestr nazwy pliku, typu sceny, etapu pipeline, formatu wyjściowego i daty modyfikacji; skrypty mogą aktualizować wiersze z manifestu.",
    status: "Rozważana",
  },
  {
    icon: MessageCircle,
    name: "Discord",
    role: "Alerty i notyfikacje",
    description:
      "Opcjonalne powiadomienia przez webhook o zakończeniu renderowania, błędach pipeline i nowych assetach. Możliwa integracja przez mały skrypt, n8n lub Make.",
    status: "Rozważana",
  },
]

export function Integrations() {
  return (
    <section id="integrations" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Integracje i automatyzacja
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Opcjonalne integracje oparte na wygenerowanym pliku manifest.json
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="grid gap-6">
            {integrations.map((integration, index) => (
              <Card key={index} className="bg-card p-8">
                <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                  <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-accent/10 text-accent flex-shrink-0">
                    <integration.icon className="h-7 w-7" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-card-foreground">{integration.name}</h3>
                      <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-0.5 text-xs font-medium text-accent">
                        {integration.role}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                        {integration.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{integration.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-12 rounded-lg border border-border bg-card p-8">
            <h3 className="text-lg font-semibold text-card-foreground mb-4">Przepływ danych</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <a
                href="https://github.com/ga1robe/audio-automation-toolkit"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-4 hover:text-accent/80"
              >
                Audio automation toolkit
              </a>{" "}
              tworzy plik <code>manifest.json</code>. Lokalne skrypty Python mogą użyć go do dokumentacji w Notion,
              śledzenia assetów w Google Sheets i powiadomień Discord. Wszystkie integracje pozostają opcjonalne i są
              rozważane.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
