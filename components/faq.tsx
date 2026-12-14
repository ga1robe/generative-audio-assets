import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Is the project open source?",
    answer:
      "Yes. The source code, scripts, and pipeline configuration are available on GitHub under the MIT license. The code license does not cover audio, MIDI, graphics, video, or other creative materials.",
  },
  {
    question: "Which file formats are included?",
    answer:
      "Demo: MP3. Standard: MP3/WAV. Pro: MP3/WAV + MP4, with an optional LMMS project.",
  },
  {
    question: "How does the audio pipeline work?",
    answer:
      "Demucs separates audio into stems. Analysis can create vocal transcripts in .txt, .json, and .srt formats, and optionally create spectrogram images for each stem. Basic Pitch converts melodies to MIDI, LMMS is used for production, and Astrofox creates visualizations in the Pro package.",
  },
  {
    question: "What are audio loops and scene types?",
    answer:
      "Each asset is an audio loop longer than 150 seconds, prepared for repeat playback. The three scene types are Explorer (exploration, calm pacing), Battle (combat, dynamic), and Ambient (environment, atmospheric).",
  },
  {
    question: "How do the Notion / Google Sheets / Discord integrations work?",
    answer:
      "These integrations are optional and under consideration. Notion can store documentation, Google Sheets can track assets, and Discord can send notifications through a webhook. The shared data record can be manifest.json.",
  },
  {
    question: "Can I use the assets commercially?",
    answer:
      "Commercial terms are defined by the license for the selected package. Assets may not be resold as standalone products or redistributed as an asset pack. The MIT license applies to the code and scripts.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">Find answers to common questions</p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-lg bg-card px-6"
              >
                <AccordionTrigger className="text-left text-card-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
