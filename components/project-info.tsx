import { Card } from "@/components/ui/card"
import { Code2, Scale } from "lucide-react"

export function ProjectInfo() {
  return (
    <section id="project-info" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Kod i licencje
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Uruchom stronę lokalnie i sprawdź warunki licencji kodu oraz materiałów kreatywnych.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          <Card className="bg-card p-6">
            <Code2 className="mb-4 h-8 w-8 text-accent" />
            <h3 className="mb-3 text-lg font-semibold text-card-foreground">Uruchomienie lokalne</h3>
            <pre className="overflow-x-auto rounded-md border border-border bg-background p-4 text-sm text-foreground">
              <code>{`git clone https://github.com/ga1robe/generative-audio-assets.git
cd generative-audio-assets
npm install
npm run dev`}</code>
            </pre>
            <p className="mt-3 text-sm text-muted-foreground">
              Aplikacja działa domyślnie pod adresem <code>http://localhost:3000</code>.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Next.js 16 (App Router), Tailwind CSS v4, shadcn/ui, TypeScript i Vercel Analytics. Wymagany Node.js 20.9+.
            </p>
          </Card>

          <Card className="bg-card p-6">
            <Scale className="mb-4 h-8 w-8 text-accent" />
            <h3 className="mb-3 text-lg font-semibold text-card-foreground">Warunki licencji</h3>
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
              <p>
                Kod i skrypty są udostępnione na licencji{" "}
                <a
                  href="https://github.com/ga1robe/generative-audio-assets/blob/master/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline underline-offset-4 hover:text-accent/80"
                >
                  MIT
                </a>
                .
              </p>
              <p>
                Licencja MIT nie obejmuje audio, tekstów, grafik, plików MIDI ani projektów muzycznych. Materiały
                kreatywne podlegają osobnym warunkom komercyjnym i nie mogą być odsprzedawane jako samodzielny produkt
                ani redystrybuowane jako paczka assetów.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
