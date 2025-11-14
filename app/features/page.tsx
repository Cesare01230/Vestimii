import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera, Database, ShoppingCart, Cloud, Sparkles, Smartphone } from "lucide-react"
import Image from "next/image"

export default function FeaturesPage() {
  const features = [
    {
      icon: Camera,
      title: "Riconoscimento Capi",
      description:
        "Tecnologia di computer vision avanzata che identifica automaticamente i tuoi vestiti. Basta posizionare il capo davanti allo specchio o usare l'app mobile per catalogarlo istantaneamente.",
      details: [
        "Riconoscimento automatico di categoria, colore e brand",
        "Analisi del materiale e delle caratteristiche",
        "Precisione del 92% nel riconoscimento",
        "Supporto per oltre 50 categorie di abbigliamento",
      ],
    },
    {
      icon: Database,
      title: "Catalogo Digitale",
      description:
        "Il tuo guardaroba completo digitalizzato e organizzato in un'unica interfaccia intuitiva. Cerca, filtra e gestisci tutti i tuoi capi con facilità.",
      details: [
        "Organizzazione automatica per categoria, colore, stagione",
        "Tag personalizzabili e note per ogni capo",
        "Storico degli outfit indossati",
        "Sincronizzazione cloud tra dispositivi",
      ],
    },
    {
      icon: ShoppingCart,
      title: "Integrazione Shopping",
      description:
        'Funzionalità "Buy This Look" che ti permette di acquistare capi simili o complementari direttamente dall\'app, con suggerimenti personalizzati.',
      details: [
        "Partnership con i principali brand di moda",
        "Suggerimenti basati sul tuo stile",
        "Confronto prezzi automatico",
        "Notifiche per sconti e offerte",
      ],
    },
    {
      icon: Cloud,
      title: "Integrazione Meteo e Calendario",
      description:
        "Suggerimenti outfit intelligenti basati sulle previsioni meteo e i tuoi impegni in calendario. Mai più outfit inadeguati per l'occasione.",
      details: [
        "Previsioni meteo in tempo reale",
        "Sincronizzazione con Google Calendar",
        "Suggerimenti per occasioni specifiche",
        "Notifiche mattutine con outfit del giorno",
      ],
    },
    {
      icon: Sparkles,
      title: "Virtual Try-On",
      description:
        "Tecnologia AR che ti permette di provare virtualmente gli outfit prima di indossarli. Visualizza come stanno insieme i capi senza doverli fisicamente provare.",
      details: [
        "Rendering 3D realistico dei capi",
        "Prova combinazioni infinite in secondi",
        "Condividi look con amici per feedback",
        "Salva i tuoi outfit preferiti",
      ],
    },
    {
      icon: Smartphone,
      title: "App Mobile Companion",
      description:
        "Accedi al tuo guardaroba ovunque tu sia. Pianifica outfit in anticipo, fai shopping consapevole e gestisci il tuo stile on-the-go.",
      details: [
        "Sincronizzazione in tempo reale con lo specchio",
        "Modalità shopping per evitare acquisti duplicati",
        "Condivisione social degli outfit",
        "Statistiche di utilizzo dei capi",
      ],
    },
  ]

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Funzionalità</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            VESTIMI combina hardware innovativo e intelligenza artificiale per rivoluzionare il modo in cui gestisci il
            tuo guardaroba
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">{feature.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="text-primary mt-1">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-card rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Tecnologia all'avanguardia</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            VESTIMI utilizza le più recenti tecnologie di AI, computer vision e realtà aumentata per offrirti
            un'esperienza unica e personalizzata.
          </p>
          <div className="relative w-full max-w-3xl mx-auto rounded-lg overflow-hidden">
            <Image
              src="/images/feature-ai.jpg"
              alt="AI Technology"
              width={900}
              height={500}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
