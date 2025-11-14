"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Calendar, Heart } from "lucide-react"
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"

interface WardrobeItem {
  id: string
  name: string
  category: string
  color?: string
  material?: string
  brand?: string
  image_url?: string
}

interface Outfit {
  id: string
  items: string[]
  score: number
  occasion: string
  weather_condition: string
  temperature?: number
}

export default function DemoPage() {
  const { toast } = useToast()
  const [wardrobe, setWardrobe] = useState<WardrobeItem[]>([])
  const [outfits, setOutfits] = useState<Outfit[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedOutfit, setSelectedOutfit] = useState<string | null>(null)

  const getItemImage = (item: WardrobeItem) => {
    const imageMap: Record<string, string> = {
      w1: "/images/cappotto_grigio.jpg",
      w2: "/images/jeans_blu.jpg",
      w3: "/images/tshirt_bianca.jpg",
      w4: "/images/camicia_azzurra.jpg",
      w5: "/images/giacca_nera.jpg",
      w6: "/images/chino_beige.jpg",
      w7: "/images/sneakers_bianche.jpg",
      w8: "/images/maglione_navy.jpg",
    }
    return imageMap[item.id] || item.image_url || "/placeholder.svg?height=200&width=200"
  }

  useEffect(() => {
    fetchWardrobe()
    fetchOutfits()
  }, [])

  const fetchWardrobe = async () => {
    try {
      const response = await fetch("/api/wardrobe")
      const data = await response.json()
      setWardrobe(data.items || [])
    } catch (error) {
      console.error("Error fetching wardrobe:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchOutfits = async () => {
    try {
      const response = await fetch("/api/outfits")
      const data = await response.json()
      setOutfits(data.outfits || [])
    } catch (error) {
      console.error("Error fetching outfits:", error)
    }
  }

  const handleDemoRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
    }

    toast({
      title: "Richiesta inviata!",
      description: "Ti contatteremo presto per organizzare la demo.",
    })
  }

  const getItemById = (id: string) => {
    return wardrobe.find((item) => item.id === id)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Caricamento demo...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Demo Interattiva VESTIMI</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Esplora il tuo guardaroba digitale e ricevi suggerimenti personalizzati per i tuoi outfit
          </p>
        </div>

        {/* Guardaroba Digitale */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-primary" />
            Il Tuo Guardaroba Digitale
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {wardrobe.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square relative bg-muted">
                  <Image src={getItemImage(item) || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                  <p className="text-xs text-muted-foreground">{item.brand}</p>
                  <Badge variant="secondary" className="mt-2 text-xs">
                    {item.category}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Outfit Suggeriti */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
            <Calendar className="h-8 w-8 text-primary" />
            Outfit Suggeriti per Oggi
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {outfits.map((outfit) => (
              <Card key={outfit.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{outfit.occasion}</span>
                    <Badge variant="default" className="ml-2">
                      Score: {outfit.score}%
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {outfit.items.map((itemId) => {
                      const item = getItemById(itemId)
                      if (!item) return null
                      return (
                        <div key={itemId} className="aspect-square relative bg-muted rounded-lg overflow-hidden">
                          <Image
                            src={getItemImage(item) || "/placeholder.svg"}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )
                    })}
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>☀️ {outfit.weather_condition}</span>
                    {outfit.temperature && <span>{outfit.temperature}°C</span>}
                  </div>
                  <Button
                    className="w-full mt-4"
                    variant={selectedOutfit === outfit.id ? "default" : "outline"}
                    onClick={() => setSelectedOutfit(outfit.id)}
                  >
                    <Heart className={`h-4 w-4 mr-2 ${selectedOutfit === outfit.id ? "fill-current" : ""}`} />
                    {selectedOutfit === outfit.id ? "Selezionato" : "Seleziona Outfit"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Demo Live */}
        <section className="text-center">
          <Card className="max-w-2xl mx-auto bg-primary/5 border-primary/20">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4">Vuoi provare VESTIMI dal vivo?</h2>
              <p className="text-muted-foreground mb-6">
                Prenota una demo personalizzata con il nostro team e scopri tutte le funzionalità
              </p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="text-lg px-8">
                    Prenota Demo Live
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Prenota la tua Demo</DialogTitle>
                    <DialogDescription>
                      Compila il form e ti contatteremo per organizzare una demo personalizzata
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleDemoRequest} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Nome Completo</Label>
                      <Input id="name" name="name" required />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" required />
                    </div>
                    <div>
                      <Label htmlFor="phone">Telefono</Label>
                      <Input id="phone" name="phone" type="tel" required />
                    </div>
                    <Button type="submit" className="w-full">
                      Invia Richiesta
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
