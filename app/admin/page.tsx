"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Lock, Users, Package, Sparkles, ShoppingCart, Activity } from "lucide-react"

const ADMIN_PASSWORD = "VestimiAdmin2025!"

export default function AdminPage() {
  const { toast } = useToast()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [demoMode, setDemoMode] = useState(true)
  const [users, setUsers] = useState([])
  const [wardrobe, setWardrobe] = useState([])
  const [outfits, setOutfits] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      fetchData()
      checkDemoMode()
    }
  }, [isAuthenticated])

  const checkDemoMode = async () => {
    try {
      const response = await fetch("/api/health")
      const data = await response.json()
      setDemoMode(data.demoMode)
    } catch (error) {
      console.error("Error checking demo mode:", error)
    }
  }

  const fetchData = async () => {
    setLoading(true)
    try {
      const [usersRes, wardrobeRes, outfitsRes, ordersRes] = await Promise.all([
        fetch("/api/users"),
        fetch("/api/wardrobe"),
        fetch("/api/outfits"),
        fetch("/api/orders"),
      ])

      const usersData = await usersRes.json()
      const wardrobeData = await wardrobeRes.json()
      const outfitsData = await outfitsRes.json()
      const ordersData = await ordersRes.json()

      setUsers(usersData)
      setWardrobe(wardrobeData)
      setOutfits(outfitsData)
      setOrders(ordersData)
    } catch (error) {
      console.error("Error fetching data:", error)
      toast({
        title: "Errore",
        description: "Impossibile caricare i dati",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      toast({
        title: "Accesso effettuato",
        description: "Benvenuto nell'admin panel",
      })
    } else {
      toast({
        title: "Errore",
        description: "Password non corretta",
        variant: "destructive",
      })
    }
  }

  const toggleDemoMode = async () => {
    try {
      const response = await fetch("/api/health", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ demoMode: !demoMode }),
      })

      if (response.ok) {
        setDemoMode(!demoMode)
        toast({
          title: "Demo Mode aggiornato",
          description: `Demo Mode è ora ${!demoMode ? "ON" : "OFF"}`,
        })
      }
    } catch (error) {
      toast({
        title: "Errore",
        description: "Impossibile aggiornare Demo Mode",
        variant: "destructive",
      })
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Admin Login
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Inserisci la password admin"
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Accedi
              </Button>
              <p className="text-xs text-muted-foreground text-center">Password demo: VestimiAdmin2025!</p>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Gestione sistema VESTIMI</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Label htmlFor="demo-mode">Demo Mode</Label>
              <Switch id="demo-mode" checked={demoMode} onCheckedChange={toggleDemoMode} />
            </div>
            <Button variant="outline" onClick={() => setIsAuthenticated(false)}>
              Logout
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Utenti</p>
                  <p className="text-3xl font-bold">{users.length}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Capi totali</p>
                  <p className="text-3xl font-bold">{wardrobe.length}</p>
                </div>
                <Package className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Outfit generati</p>
                  <p className="text-3xl font-bold">{outfits.length}</p>
                </div>
                <Sparkles className="h-8 w-8 text-chart-4" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ordini</p>
                  <p className="text-3xl font-bold">{orders.length}</p>
                </div>
                <ShoppingCart className="h-8 w-8 text-chart-5" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Tables */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList>
            <TabsTrigger value="users">Utenti</TabsTrigger>
            <TabsTrigger value="wardrobe">Guardaroba</TabsTrigger>
            <TabsTrigger value="outfits">Outfit</TabsTrigger>
            <TabsTrigger value="orders">Ordini</TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Utenti registrati</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <p className="text-center text-muted-foreground py-8">Caricamento...</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Nome</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Timezone</TableHead>
                        <TableHead>Demo</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user: any) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-mono text-xs">{user.id}</TableCell>
                          <TableCell>{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>{user.timezone}</TableCell>
                          <TableCell>{user.is_demo && <Badge variant="secondary">Demo</Badge>}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="wardrobe">
            <Card>
              <CardHeader>
                <CardTitle>Capi catalogati</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <p className="text-center text-muted-foreground py-8">Caricamento...</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Nome</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead>Colore</TableHead>
                        <TableHead>Brand</TableHead>
                        <TableHead>Materiale</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {wardrobe.map((item: any) => (
                        <TableRow key={item.id}>
                          <TableCell className="font-mono text-xs">{item.id}</TableCell>
                          <TableCell>{item.name}</TableCell>
                          <TableCell>
                            <Badge variant="outline">{item.category}</Badge>
                          </TableCell>
                          <TableCell>{item.color}</TableCell>
                          <TableCell>{item.brand}</TableCell>
                          <TableCell className="text-xs text-muted-foreground">{item.material}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="outfits">
            <Card>
              <CardHeader>
                <CardTitle>Suggerimenti outfit</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <p className="text-center text-muted-foreground py-8">Caricamento...</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>User ID</TableHead>
                        <TableHead>Capi</TableHead>
                        <TableHead>Score</TableHead>
                        <TableHead>Occasione</TableHead>
                        <TableHead>Meteo</TableHead>
                        <TableHead>Temperatura</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {outfits.map((outfit: any) => (
                        <TableRow key={outfit.id}>
                          <TableCell className="font-mono text-xs">{outfit.id}</TableCell>
                          <TableCell className="font-mono text-xs">{outfit.user_id}</TableCell>
                          <TableCell className="text-xs">{outfit.items.join(", ")}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{(outfit.score * 100).toFixed(0)}%</Badge>
                          </TableCell>
                          <TableCell>{outfit.occasion}</TableCell>
                          <TableCell>{outfit.weather_condition}</TableCell>
                          <TableCell>{outfit.temperature}°C</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Ordini pre-order</CardTitle>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <p className="text-center text-muted-foreground py-8">Caricamento...</p>
                ) : orders.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">Nessun ordine presente</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Cliente</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Prodotto</TableHead>
                        <TableHead>Importo</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Data</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {orders.map((order: any) => (
                        <TableRow key={order.order_id}>
                          <TableCell className="font-mono text-xs">{order.order_id}</TableCell>
                          <TableCell>{order.customer_name}</TableCell>
                          <TableCell className="text-xs">{order.customer_email}</TableCell>
                          <TableCell className="text-xs">{order.product}</TableCell>
                          <TableCell className="font-semibold">€{order.amount_eur.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge variant="secondary">{order.status}</Badge>
                          </TableCell>
                          <TableCell className="text-xs">
                            {new Date(order.created_at).toLocaleDateString("it-IT")}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* System Status */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Stato sistema
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <span className="text-sm">API Status</span>
                <Badge variant="default" className="bg-green-500">
                  Online
                </Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <span className="text-sm">Demo Mode</span>
                <Badge variant={demoMode ? "secondary" : "outline"}>{demoMode ? "ON" : "OFF"}</Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <span className="text-sm">Database</span>
                <Badge variant="default" className="bg-green-500">
                  Connected
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
