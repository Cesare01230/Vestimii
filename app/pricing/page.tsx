"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Check, TrendingUp, Users } from "lucide-react"

export default function PricingPage() {
  const plans = [
    {
      name: "Basic",
      price: "€4.99",
      period: "/mese",
      description: "Perfetto per iniziare con VESTIMI",
      features: [
        "Catalogo digitale completo",
        "Suggerimenti outfit base",
        "Integrazione meteo",
        "App mobile",
        "Backup cloud (5GB)",
        "Supporto email",
      ],
      cta: "Scegli Basic",
      popular: false,
    },
    {
      name: "Pro",
      price: "€9.99",
      period: "/mese",
      description: "Per chi vuole il massimo da VESTIMI",
      features: [
        "Tutto in Basic",
        "Suggerimenti AI avanzati",
        "Integrazione calendario",
        "Virtual try-on illimitato",
        "Priorità cloud (50GB)",
        "Integrazione shopping",
        "Statistiche avanzate",
        "Supporto prioritario",
      ],
      cta: "Scegli Pro",
      popular: true,
    },
  ]

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Prezzo e abbonamenti</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Scegli il piano più adatto alle tue esigenze. Hardware e software progettati per lavorare insieme.
          </p>
        </div>

        {/* Hardware Pricing */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="bg-gradient-to-br from-primary/20 to-accent/20 border-primary">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold mb-2">VESTIMI Smart Mirror</h2>
                  <p className="text-muted-foreground mb-4">
                    Hardware completo con specchio smart, display HD integrato, fotocamera e sensori avanzati
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold text-primary">€1.500+</span>
                    <span className="text-muted-foreground">prezzo stimato</span>
                  </div>
                </div>
                <div>
                  <Button asChild size="lg" className="text-lg">
                    <Link href="/preorder">Pre-order ora</Link>
                  </Button>
                  <p className="text-xs text-muted-foreground mt-2 text-center">Validità prezzo soggetta a conferma</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Software Plans */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Piani software</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <Card key={index} className={`relative ${plan.popular ? "border-primary border-2" : "bg-card"}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                      Più popolare
                    </span>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <p className="text-muted-foreground">{plan.description}</p>
                  <div className="flex items-baseline gap-1 mt-4">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full bg-transparent" variant="outline" asChild>
                    <Link href="/preorder">{plan.cta}</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Market Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          <Card className="bg-primary/10 border-primary">
            <CardContent className="p-8 text-center">
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
              <p className="text-4xl font-bold text-primary mb-2">$205B</p>
              <p className="text-muted-foreground">Mercato smart home proiettato entro il 2026</p>
            </CardContent>
          </Card>

          <Card className="bg-accent/10 border-accent">
            <CardContent className="p-8 text-center">
              <Users className="h-12 w-12 text-accent mx-auto mb-4" />
              <p className="text-4xl font-bold text-accent mb-2">55.6%</p>
              <p className="text-muted-foreground">degli utenti disposti a spendere oltre €1.500 per questo prodotto</p>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Domande frequenti</h2>
          <div className="space-y-4">
            <Card className="bg-card">
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">L'abbonamento software è obbligatorio?</h3>
                <p className="text-muted-foreground text-sm">
                  No, il piano Basic è gratuito per i primi 6 mesi. Dopo puoi scegliere se continuare gratis con
                  funzionalità limitate o passare a Pro.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Posso cambiare piano in qualsiasi momento?</h3>
                <p className="text-muted-foreground text-sm">
                  Sì, puoi fare upgrade o downgrade del tuo piano in qualsiasi momento. Le modifiche saranno effettive
                  dal ciclo di fatturazione successivo.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Cosa include il prezzo dell'hardware?</h3>
                <p className="text-muted-foreground text-sm">
                  Lo specchio smart completo, installazione guidata, garanzia 2 anni e 6 mesi di abbonamento Pro
                  gratuito.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
