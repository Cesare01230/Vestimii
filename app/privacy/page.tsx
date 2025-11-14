import { Card, CardContent } from "@/components/ui/card"
import { Shield, Lock, Eye, Trash2, Server, UserCheck } from "lucide-react"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6">Privacy e Sicurezza</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            La tua privacy è la nostra priorità. VESTIMI è progettato con la sicurezza dei dati al centro.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8 mb-16">
          <Card className="bg-accent/10 border-accent">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Shield className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
                <div>
                  <h2 className="text-2xl font-bold mb-4">Nota importante - Demo</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Questa demo non processa immagini reali. Tutti i dati mostrati sono simulati a scopo illustrativo.
                    Il prodotto finale implementerà tutte le misure di sicurezza descritte in questa pagina.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Misure di sicurezza</h2>

            <Card className="bg-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Server className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Processing on-device</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Il riconoscimento dei capi avviene principalmente sul dispositivo locale. Le immagini non vengono
                      inviate ai server cloud a meno che tu non lo richieda esplicitamente per funzionalità avanzate.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Lock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Crittografia end-to-end</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Tutti i dati sincronizzati con il cloud sono cifrati con standard AES-256. Solo tu hai accesso
                      alle chiavi di decrittazione.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Trash2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Controllo totale sui dati</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Puoi eliminare qualsiasi immagine o dato in qualsiasi momento. La cancellazione è immediata e
                      permanente sia dal dispositivo che dal cloud.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <UserCheck className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Consenso esplicito</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      L'accesso alla fotocamera e la raccolta di dati richiedono sempre il tuo consenso esplicito. Puoi
                      revocare i permessi in qualsiasi momento dalle impostazioni.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Eye className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Nessuna condivisione con terze parti</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      I tuoi dati personali e le immagini del tuo guardaroba non vengono mai venduti o condivisi con
                      terze parti per scopi pubblicitari o di marketing.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6 mt-12">
            <h2 className="text-3xl font-bold">Conformità GDPR</h2>
            <Card className="bg-card">
              <CardContent className="p-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  VESTIMI è progettato per essere completamente conforme al Regolamento Generale sulla Protezione dei
                  Dati (GDPR) dell'Unione Europea. Questo include:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Diritto all'accesso: puoi richiedere una copia di tutti i tuoi dati</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Diritto alla rettifica: puoi correggere dati inesatti</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Diritto alla cancellazione: puoi richiedere l'eliminazione completa dei tuoi dati</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Diritto alla portabilità: puoi esportare i tuoi dati in formato standard</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Diritto di opposizione: puoi opporti al trattamento dei tuoi dati</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6 mt-12">
            <h2 className="text-3xl font-bold">Dati raccolti</h2>
            <Card className="bg-card">
              <CardContent className="p-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  VESTIMI raccoglie solo i dati necessari per fornire il servizio:
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Immagini dei capi d'abbigliamento (processate localmente quando possibile)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Metadati dei capi (categoria, colore, brand, materiale)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Preferenze di stile e feedback sugli outfit</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Dati di utilizzo anonimi per migliorare il servizio</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="bg-primary/10 rounded-lg p-8 text-center mt-12">
            <h3 className="text-2xl font-bold mb-4">Domande sulla privacy?</h3>
            <p className="text-muted-foreground mb-6">
              Se hai domande o dubbi sulla nostra politica sulla privacy, non esitare a contattarci.
            </p>
            <p className="text-sm text-muted-foreground">
              Email: Vestimi@gmail.com
              <br />
              Ultimo aggiornamento: 5 Novembre 2025
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
