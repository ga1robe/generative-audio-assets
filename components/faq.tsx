import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "Czy projekt jest open source?",
    answer:
      "Tak. Kod źródłowy, skrypty i konfiguracja pipeline są dostępne na GitHubie na licencji MIT. Licencja kodu nie obejmuje audio, MIDI, grafik, wideo ani innych materiałów kreatywnych.",
  },
  {
    question: "W jakich formatach dostarczane sa pliki?",
    answer:
      "Demo: MP3. Standard: MP3/WAV. Pro: MP3/WAV + MP4, a projekt LMMS jest opcjonalny.",
  },
  {
    question: "Jak działa pipeline audio?",
    answer:
      "Demucs rozdziela audio na stemsy. Analysis może tworzyć transkrypcje wokali w formatach .txt, .json i .srt, a opcjonalnie obrazy spektrogramów dla każdego stema. Basic Pitch konwertuje melodię na MIDI, LMMS służy do produkcji, a Astrofox tworzy wizualizacje w pakiecie Pro.",
  },
  {
    question: "Czym są pętle audio i typy scen?",
    answer:
      "Każdy asset to pętla audio dłuższa niż 150 sekund, przygotowana do ponownego odtwarzania. Trzy typy scen: Explorer (eksploracja, spokojne tempo), Battle (walka, dynamiczne), Ambient (otoczenie, atmosferyczne).",
  },
  {
    question: "Jak dzialaja integracje Notion / Google Sheets / Discord?",
    answer:
      "To rozważane, opcjonalne integracje. Notion może przechowywać dokumentację, Google Sheets śledzić assety, a Discord wysyłać powiadomienia przez webhook. Wspólnym rekordem danych może być manifest.json.",
  },
  {
    question: "Czy moge uzyc assetow komercyjnie?",
    answer:
      "Warunki komercyjne określa licencja wybranego pakietu. Assetów nie można odsprzedawać jako samodzielnych produktów ani redystrybuować jako paczki. Licencja MIT dotyczy kodu i skryptów.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Najczęściej zadawane pytania
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">Znajdź odpowiedzi na popularne pytania</p>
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
