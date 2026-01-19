"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { mockAreaConfig } from "@/lib/mock-data"
import { Progress } from "@/components/ui/progress"

export function ConfigurationPanel() {
  const [areas, setAreas] = useState(mockAreaConfig)
  const [maxLoanDays, setMaxLoanDays] = useState("90")
  const [autoNotifications, setAutoNotifications] = useState(true)
  const [daysBeforeExpiry, setDaysBeforeExpiry] = useState("7")
  const [allowMultipleLoans, setAllowMultipleLoans] = useState(false)

  return (
    <div className="space-y-6">
      {/* General Settings */}
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-foreground">Configuracion General</CardTitle>
          <CardDescription>Parametros generales del sistema de prestamos</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="maxLoanDays">Duracion Maxima de Prestamo (dias)</Label>
              <Input
                id="maxLoanDays"
                type="number"
                value={maxLoanDays}
                onChange={(e) => setMaxLoanDays(e.target.value)}
                className="bg-secondary border-border"
              />
              <p className="text-xs text-muted-foreground">
                Tiempo maximo que un equipo puede estar en prestamo
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="daysBeforeExpiry">Dias de Anticipacion para Alertas</Label>
              <Input
                id="daysBeforeExpiry"
                type="number"
                value={daysBeforeExpiry}
                onChange={(e) => setDaysBeforeExpiry(e.target.value)}
                className="bg-secondary border-border"
              />
              <p className="text-xs text-muted-foreground">
                Dias antes del vencimiento para enviar notificaciones
              </p>
            </div>
          </div>

          <Separator className="bg-border" />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notificaciones Automaticas</Label>
                <p className="text-xs text-muted-foreground">
                  Enviar alertas automaticas por email antes del vencimiento
                </p>
              </div>
              <Switch
                checked={autoNotifications}
                onCheckedChange={setAutoNotifications}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Permitir Multiples Prestamos</Label>
                <p className="text-xs text-muted-foreground">
                  Permitir que un usuario tenga mas de un equipo en prestamo
                </p>
              </div>
              <Switch
                checked={allowMultipleLoans}
                onCheckedChange={setAllowMultipleLoans}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Button>
              <Save className="mr-2 h-4 w-4" />
              Guardar Cambios
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Area Limits Configuration */}
      <Card className="border-border bg-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-foreground">Limites por Area</CardTitle>
            <CardDescription>
              Configure el numero maximo de equipos en prestamo por cada area
            </CardDescription>
          </div>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Agregar Area
          </Button>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground font-medium">Area</TableHead>
                  <TableHead className="text-muted-foreground font-medium">Limite</TableHead>
                  <TableHead className="text-muted-foreground font-medium">Asignados</TableHead>
                  <TableHead className="text-muted-foreground font-medium">Disponibles</TableHead>
                  <TableHead className="text-muted-foreground font-medium">Uso</TableHead>
                  <TableHead className="text-muted-foreground font-medium w-[100px]">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {areas.map((area) => {
                  const usagePercent = (area.equiposAsignados / area.limiteEquipos) * 100
                  const disponibles = area.limiteEquipos - area.equiposAsignados
                  return (
                    <TableRow key={area.id} className="border-border hover:bg-secondary/50">
                      <TableCell className="font-medium">{area.nombre}</TableCell>
                      <TableCell>{area.limiteEquipos}</TableCell>
                      <TableCell>{area.equiposAsignados}</TableCell>
                      <TableCell>{disponibles}</TableCell>
                      <TableCell className="w-[200px]">
                        <div className="flex items-center gap-3">
                          <Progress value={usagePercent} className="h-2" />
                          <span className="text-xs text-muted-foreground w-12">
                            {usagePercent.toFixed(0)}%
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Equipment Types */}
      <Card className="border-border bg-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-foreground">Tipos de Equipo</CardTitle>
            <CardDescription>
              Administre los tipos de equipos disponibles para prestamo
            </CardDescription>
          </div>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Agregar Tipo
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-3">
            {["LAPTOP", "DESKTOP", "TABLET", "MONITOR", "PERIFERICOS"].map((tipo) => (
              <div
                key={tipo}
                className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-3"
              >
                <span className="font-medium">{tipo}</span>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7">
                    <Pencil className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Locations */}
      <Card className="border-border bg-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-foreground">Localidades</CardTitle>
            <CardDescription>
              Administre las localidades disponibles en el sistema
            </CardDescription>
          </div>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Agregar Localidad
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-3">
            {["Planta Norte", "Planta Sur", "Corporativo", "Almacen Central", "Oficina Remota"].map((localidad) => (
              <div
                key={localidad}
                className="flex items-center justify-between rounded-lg border border-border bg-secondary/30 p-3"
              >
                <span className="font-medium">{localidad}</span>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-7 w-7">
                    <Pencil className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
