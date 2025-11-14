import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, Users, TrendingUp, Sparkles, Calendar, ShoppingBag } from "lucide-react"


export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance animate-slide-in">
          VESTIMI — Il tuo guardaroba intelligente
        </h1>
        <p
          className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto text-balance animate-slide-in"
          style={{ animationDelay: "0.1s" }}
        >
          Smart wardrobe con mirror-screen che riconosce i capi e suggerisce outfit basati su meteo, eventi e preferenze
          personali.
        </p>
        <div
        className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slide-in"
        style={{ animationDelay: "0.2s" }}
        >
          <Button asChild size="lg" className="text-lg hover:scale-105 transition-transform duration-300 hover-glow">
            <Link href="/demo">Prenota una demo</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="text-lg bg-transparent hover:scale-105 transition-transform duration-300 hover:bg-primary/10"
         >
            <Link href="/preorder">Pre-order</Link>
          </Button>
        </div>
        <div
          className="relative w-full max-w-4xl mx-auto rounded-lg overflow-hidden shadow-2xl hover-lift animate-slide-in"
          style={{ animationDelay: "0.3s" }}
        >
          <Image
            src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEhUSExIVFhUVFRUVFRUWFRYXFRUVFRUWFhUVFRYYHSggGBolHRUVITEhJSkrLi4uFx8zODMtNygtLisBCgoKDg0NFQ8QFSsZFR0tLSsuKy0rKy0tLi0tLS0tNy0rKy0rKysrKysrLSs4Ky0tKzcrKzIrLTI3LSwrLTcuK//AABEIAKYBMAMBIgACEQEDEQH/xAAbAAACAwEBAQAAAAAAAAAAAAACAwEEBQAGB//EAEUQAAEDAQMHCAUKBgIDAQAAAAEAAgMRBCExBRJBUWFxsQYiMnKBkaHBEzNC0fAHFSNSdIKys8LDFENzkqLhYvElU4Mk/8QAFwEBAQEBAAAAAAAAAAAAAAAAAAECA//EAB0RAQEBAQACAwEAAAAAAAAAAAABEQISIQMxURP/2gAMAwEAAhEDEQA/...TRUNCATED..."
            alt="VESTIMI Smart Mirror"
            width={1200}
            height={675}
            className="w-full h-auto"
            priority
          />
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">Il problema</h2>
            <Card className="bg-destructive/10 border-destructive hover-lift">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center gap-6">
                  <div className="flex-shrink-0 animate-float">
                    <Clock className="h-20 w-20 text-destructive" />
                  </div>
                  <div className="flex-1">
                    <p className="text-lg mb-4">
                      Gli utenti perdono tempo nel scegliere outfit. Armadi disorganizzati. Incertezza per occasioni e
                      meteo.
                    </p>
                    <div className="bg-background/50 p-6 rounded-lg hover:scale-105 transition-transform duration-300">
                      <p className="text-3xl font-bold text-destructive mb-2">77.8%</p>
                      <p className="text-muted-foreground">
                        degli utenti impiega oltre 20 minuti per scegliere l'outfit
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold mb-12 text-center">Funzionalità principali</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-card hover:border-primary transition-all duration-300 hover-lift hover-glow group">
            <CardContent className="p-8 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300 group-hover:scale-110 transition-transform">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Smart Mirror</h3>
              <p className="text-muted-foreground">
                Specchio con display integrato che riconosce automaticamente i tuoi capi d'abbigliamento
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card hover:border-primary transition-all duration-300 hover-lift hover-glow group">
            <CardContent className="p-8 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300 group-hover:scale-110 transition-transform">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">AI Outfit Suggestion</h3>
              <p className="text-muted-foreground">
                Suggerimenti intelligenti basati su meteo, calendario e il tuo stile personale
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card hover:border-primary transition-all duration-300 hover-lift hover-glow group">
            <CardContent className="p-8 text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors duration-300 group-hover:scale-110 transition-transform">
                <ShoppingBag className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Virtual Try-On</h3>
              <p className="text-muted-foreground">
                Prova virtualmente il look prima di indossarlo o acquistarlo online
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Market Stats */}
      <section className="bg-card py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Il mercato</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-primary/10 border-primary hover-lift hover:animate-pulse-glow">
                <CardContent className="p-8 text-center">
                  <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4 animate-float" />
                  <p className="text-5xl font-bold text-primary mb-2">$205B</p>
                  <p className="text-muted-foreground">Mercato smart home proiettato entro il 2026</p>
                </CardContent>
              </Card>

              <Card className="bg-accent/10 border-accent hover-lift hover:animate-pulse-glow">
                <CardContent className="p-8 text-center">
                  <Users
                    className="h-12 w-12 text-accent mx-auto mb-4 animate-float"
                    style={{ animationDelay: "0.5s" }}
                  />
                  <p className="text-5xl font-bold text-accent mb-2">55.6%</p>
                  <p className="text-muted-foreground">
                    degli utenti disposto a spendere oltre €1.500 per questo prodotto
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Quick */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Prezzo stimato</h2>
        <p className="text-3xl font-bold text-primary mb-4 animate-pulse-glow">€1.500+</p>
        <p className="text-muted-foreground mb-8">Aggiornamenti completi disponibili nella pagina prezzi</p>
        <Button asChild size="lg" className="hover:scale-105 transition-transform duration-300 hover-glow">
          <Link href="/pricing">Scopri i piani</Link>
        </Button>
      </section>
    </div>
  )
}
