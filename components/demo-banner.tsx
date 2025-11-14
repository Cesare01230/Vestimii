import { AlertTriangle } from "lucide-react"

export function DemoBanner() {
  return (
    <div className="bg-accent text-accent-foreground py-2 px-4 text-center text-sm font-medium">
      <div className="container mx-auto flex items-center justify-center gap-2">
        <AlertTriangle className="h-4 w-4" />
        <span>
          DEMO — dati simulati a scopo illustrativo. Questa versione del sito è un concept pitch e non rappresenta il
          prodotto finale.
        </span>
      </div>
    </div>
  )
}
