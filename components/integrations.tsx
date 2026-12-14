import { Card } from "@/components/ui/card"
import { BookOpen, Table, MessageCircle } from "lucide-react"

const integrations = [
  {
    icon: BookOpen,
    name: "Notion",
    role: "Knowledge Base",
    description:
      "An optional place for pipeline documentation, experiment notes, prompt templates, and technical references.",
    status: "Under consideration",
  },
  {
    icon: Table,
    name: "Google Sheets",
    role: "Asset Tracking",
    description:
      "An optional record of file name, scene type, pipeline stage, output format, and modification date; scripts can update rows from the manifest.",
    status: "Under consideration",
  },
  {
    icon: MessageCircle,
    name: "Discord",
    role: "Alerts and Notifications",
    description:
      "Optional webhook notifications for completed renders, pipeline errors, and new assets. Integration could use a small script, n8n, or Make.",
    status: "Under consideration",
  },
]

export function Integrations() {
  return (
    <section id="integrations" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Integrations and Automation
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Optional integrations based on the generated manifest.json file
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
            <h3 className="text-lg font-semibold text-card-foreground mb-4">Data Flow</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              <a
                href="https://github.com/ga1robe/audio-automation-toolkit"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline underline-offset-4 hover:text-accent/80"
              >
                Audio automation toolkit
              </a>{" "}
              creates a <code>manifest.json</code> file. Local Python scripts can use it for Notion documentation,
              asset tracking in Google Sheets, and Discord notifications. All integrations remain optional and are
              under consideration.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
