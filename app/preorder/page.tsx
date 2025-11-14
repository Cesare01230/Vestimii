"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { ShoppingCart, Check, Package } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function PreorderPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderComplete, setOrderComplete] = useState(false)
  const [orderId, setOrderId] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    quantity: "1",
    plan: "pro",
    notes: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: formData.name,
          customer_email: formData.email,
          customer_phone: formData.phone,
          shipping_address: `${formData.address}, ${formData.city}, ${formData.postalCode}`,
          quantity: Number.parseInt(formData.quantity),
          plan: formData.plan,
          notes: formData.notes,
          amount_eur: 1500 * Number.parseInt(formData.quantity),
          product: "Vestimi Mirror (preorder)",
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setOrderId(data.order_id)
        setOrderComplete(true)
        toast({
          title: "Pre-order confermato!",
          description: "Riceverai una email di conferma a breve.",
        })
      } else {
        throw new Error("Errore ordine")
      }
    } catch (error) {
      toast({
        title: "Errore",
        description: "Si è verificato un errore. Riprova più tardi.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Pre-order confermato!</h1>
            <p className="text-xl text-muted-foreground mb-6">
              Grazie per il tuo ordine. Riceverai una email di conferma con tutti i dettagli.
            </p>
            <Card className="bg-card mb-8">
              <CardContent className="p-6">
                <div className="space-y-3 text-left">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Numero ordine:</span>
                    <span className="font-mono font-bold">{orderId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Prodotto:</span>
                    <span className="font-semibold">VESTIMI Smart Mirror</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Quantità:</span>
                    <span className="font-semibold">{formData.quantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Piano software:</span>
                    <span className="font-semibold">{formData.plan === "pro" ? "Pro" : "Basic"}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="text-muted-foreground">Totale stimato:</span>
                    <span className="font-bold text-xl text-primary">
                      €{(1500 * Number.parseInt(formData.quantity)).toLocaleString()}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <p className="text-sm text-muted-foreground mb-6">
              Questa è una demo. Nessun pagamento è stato effettuato. Ti contatteremo per confermare i dettagli reali.
            </p>
            <Button asChild>
              <a href="/">Torna alla home</a>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6">Pre-order VESTIMI</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Sii tra i primi a ricevere lo smart mirror VESTIMI. Prezzo stimato: €1.500+
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Dettagli ordine
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Informazioni personali</h3>

                    <div className="space-y-2">
                      <Label htmlFor="name">Nome completo *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Mario Rossi"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="mario@example.com"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Telefono *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+39 123 456 7890"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Indirizzo di spedizione</h3>

                    <div className="space-y-2">
                      <Label htmlFor="address">Indirizzo *</Label>
                      <Input
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Via Giuseppe Verdi 8 bis"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">Città *</Label>
                        <Input
                          id="city"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Torino"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="postalCode">CAP *</Label>
                        <Input
                          id="postalCode"
                          name="postalCode"
                          value={formData.postalCode}
                          onChange={handleChange}
                          placeholder="10121"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Configurazione prodotto</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="quantity">Quantità *</Label>
                        <Select
                          value={formData.quantity}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, quantity: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 unità</SelectItem>
                            <SelectItem value="2">2 unità</SelectItem>
                            <SelectItem value="3">3 unità</SelectItem>
                            <SelectItem value="4">4+ unità</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="plan">Piano software *</Label>
                        <Select
                          value={formData.plan}
                          onValueChange={(value) => setFormData((prev) => ({ ...prev, plan: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="basic">Basic (€4.99/mese)</SelectItem>
                            <SelectItem value="pro">Pro (€9.99/mese)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Note aggiuntive (opzionale)</Label>
                      <Textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Eventuali richieste speciali o domande..."
                        rows={3}
                      />
                    </div>
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Elaborazione..." : "Conferma pre-order"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Questa è una demo. Nessun pagamento verrà effettuato. Ti contatteremo per confermare i dettagli.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="bg-card sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Riepilogo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">VESTIMI Mirror</span>
                    <span className="font-semibold">€1.500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Quantità</span>
                    <span className="font-semibold">×{formData.quantity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Piano software</span>
                    <span className="font-semibold">{formData.plan === "pro" ? "Pro" : "Basic"}</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between">
                    <span className="font-semibold">Totale stimato</span>
                    <span className="font-bold text-xl text-primary">
                      €{(1500 * Number.parseInt(formData.quantity)).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="bg-primary/10 p-4 rounded-lg space-y-2">
                  <h4 className="font-semibold text-sm">Cosa include:</h4>
                  <ul className="text-xs space-y-1 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                      <span>Specchio smart con display HD</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                      <span>Fotocamera e sensori integrati</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                      <span>Installazione guidata</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                      <span>Garanzia 2 anni</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                      <span>6 mesi piano Pro gratuito</span>
                    </li>
                  </ul>
                </div>

                <p className="text-xs text-muted-foreground">
                  * Prezzo stimato. Validità soggetta a conferma. Spedizione e installazione da definire.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
