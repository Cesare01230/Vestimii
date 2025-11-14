import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Camera, Scan, Sparkles, Smartphone, Monitor, Cloud, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-6">Come funziona VESTIMI</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Dal primo scatto alla creazione del tuo outfit perfetto, scopri come VESTIMI rivoluziona la gestione del tuo guardaroba in 4 semplici step
          </p>
        </div>

<div className="max-w-5xl mx-auto mb-24">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
    {/* Step 1 */}
    <div className="relative">
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8 h-full border-2 border-primary/20 hover:border-primary/40 transition-all">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-primary-foreground mb-6 text-2xl font-bold shadow-lg">
          1
        </div>
        <div className="mb-4">
          <Camera className="h-12 w-12 text-primary mb-3" />
          <h3 className="text-2xl font-bold mb-3">Scatta o Scansiona</h3>
          <p className="text-muted-foreground leading-relaxed">
            Posiziona il capo davanti allo <strong>specchio smart</strong> o usa l'<strong>app mobile</strong>. Un semplice click per fotografare ogni pezzo del tuo guardaroba.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          <span>Riconoscimento automatico</span>
        </div>
      </div>
    </div>

    {/* Step 2 */}
    <div className="relative">
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8 h-full border-2 border-primary/20 hover:border-primary/40 transition-all">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-6 text-2xl font-bold shadow-lg">
          2
        </div>
        <div className="mb-4">
          <Scan className="h-12 w-12 text-primary mb-3" />
          <h3 className="text-2xl font-bold mb-3">AI Analizza e Cataloga</h3>
          <p className="text-muted-foreground leading-relaxed">
            L'intelligenza artificiale <strong>identifica automaticamente</strong> categoria, colore, brand, materiale e stagione. Zero input manuale richiesto.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          <span>Tag intelligenti automatici</span>
        </div>
      </div>
    </div>

    {/* Step 3 */}
    <div className="relative md:col-start-1">
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8 h-full border-2 border-primary/20 hover:border-primary/40 transition-all">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-6 text-2xl font-bold shadow-lg">
          3
        </div>
        <div className="mb-4">
          <Sparkles className="h-12 w-12 text-primary mb-3" />
          <h3 className="text-2xl font-bold mb-3">Suggerimenti Personalizzati</h3>
          <p className="text-muted-foreground leading-relaxed">
            VESTIMI analizza <strong>meteo, calendario e preferenze</strong> per suggerirti outfit perfetti. Ogni mattina un look su misura per te.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          <span>Basato su AI e machine learning</span>
        </div>
      </div>
    </div>

    {/* Step 4 */}
    <div className="relative">
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8 h-full border-2 border-primary/20 hover:border-primary/40 transition-all">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-6 text-2xl font-bold shadow-lg">
          4
        </div>
        <div className="mb-4">
          <Monitor className="h-12 w-12 text-primary mb-3" />
          <h3 className="text-2xl font-bold mb-3">Virtual Try-On</h3>
          <p className="text-muted-foreground leading-relaxed">
            Visualizza come stanno i capi insieme <strong>prima di indossarli</strong>. Salva, condividi e perfeziona i tuoi outfit preferiti.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
          <CheckCircle2 className="h-4 w-4 text-primary" />
          <span>Prova istantanea sullo specchio</span>
        </div>
      </div>
    </div>
  </div>
</div>


        <div className="bg-gradient-to-br from-background to-accent/5 rounded-2xl p-12 mb-16 border border-border">
          <h2 className="text-4xl font-bold mb-4 text-center">La tecnologia dietro VESTIMI</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Un ecosistema completo che unisce hardware di ultima generazione, AI avanzata e cloud sincronizzato
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-primary to-primary/70 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                <Smartphone className="h-10 w-10 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3">Hardware Smart</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Specchio touchscreen HD con fotocamera 4K integrata, sensori di profondità e illuminazione LED adattiva
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-br from-accent to-accent/70 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                <Sparkles className="h-10 w-10 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3">AI Engine</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Modelli di computer vision addestrati su milioni di capi, algoritmi di recommendation e style prediction
              </p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-br from-chart-4 to-chart-4/70 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:scale-110 transition-transform">
                <Cloud className="h-10 w-10 text-white" />
              </div>
              <h3 className="font-bold text-xl mb-3">Cloud Sync</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Sincronizzazione real-time tra app mobile e specchio, backup automatico e accesso da ogni dispositivo
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-12 text-center">Funzionalità avanzate</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Meteo Integrato",
                description: "Suggerimenti basati sulle previsioni locali in tempo reale",
                icon: "☀️"
              },
              {
                title: "Calendario Smart",
                description: "Outfit adeguati ai tuoi impegni della giornata",
                icon: "📅"
              },
              {
                title: "Statistiche Uso",
                description: "Scopri quali capi usi di più e quali dimentichi",
                icon: "📊"
              },
              {
                title: "Shopping Assistant",
                description: "Consigli su cosa acquistare per completare il guardaroba",
                icon: "🛍️"
              },
              {
                title: "Outfit History",
                description: "Cronologia completa dei look indossati",
                icon: "📖"
              },
              {
                title: "Social Sharing",
                description: "Condividi i tuoi outfit preferiti con amici",
                icon: "💬"
              }
            ].map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow bg-card/50 backdrop-blur">
                <CardContent className="p-6">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 rounded-2xl p-12 border border-primary/30">
          <h2 className="text-4xl font-bold mb-4">Pronto a trasformare il tuo guardaroba?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
            Prenota una demo dal vivo per vedere VESTIMI in azione o effettua il pre-order per riceverlo tra i primi
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-lg px-8">
              <Link href="/demo">
                <Camera className="mr-2 h-5 w-5" />
                Prenota Demo Gratuita
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-8">
              <Link href="/preorder">
                <Sparkles className="mr-2 h-5 w-5" />
                Effettua Pre-Order
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
