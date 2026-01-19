"use client"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import type { Equipment, EquipmentStatus } from "@/lib/types"

interface EquipmentDetailModalProps {
  equipment: Equipment | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

function getStatusBadge(status: EquipmentStatus) {
  switch (status) {
    case "DISPONIBLE":
      return <Badge className="bg-success/20 text-success hover:bg-success/30 border-0">Disponible</Badge>
    case "PRESTAMO":
      return <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-0">Prestamo</Badge>
    case "MANTENIMIENTO":
      return <Badge className="bg-warning/20 text-warning hover:bg-warning/30 border-0">Mantenimiento</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

function DetailRow({ label, value }: { label: string; value: string | undefined }) {
  return (
    <div className="flex justify-between py-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value || "-"}</span>
    </div>
  )
}

export function EquipmentDetailModal({ equipment, open, onOpenChange }: EquipmentDetailModalProps) {
  if (!equipment) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span>Detalle del Equipo</span>
            <span className="font-mono text-muted-foreground">{equipment.idPc}</span>
            {getStatusBadge(equipment.statusPrestamo)}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 pt-4">
          {/* Información del Equipo */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Informacion del Equipo</h3>
            <div className="rounded-lg border border-border bg-secondary/30 p-4">
              <DetailRow label="Tipo" value={equipment.tipo} />
              <Separator className="bg-border" />
              <DetailRow label="Marca" value={equipment.marca} />
              <Separator className="bg-border" />
              <DetailRow label="Modelo" value={equipment.modelo} />
              <Separator className="bg-border" />
              <DetailRow label="Numero de Serie" value={equipment.serie} />
              <Separator className="bg-border" />
              <DetailRow label="Device Type" value={equipment.deviceType} />
            </div>
          </div>

          {/* Ubicación */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Ubicacion</h3>
            <div className="rounded-lg border border-border bg-secondary/30 p-4">
              <DetailRow label="Localidad" value={equipment.localidad} />
              <Separator className="bg-border" />
              <DetailRow label="Ubicacion" value={equipment.ubicacion} />
              <Separator className="bg-border" />
              <DetailRow label="Departamento" value={equipment.departamento} />
              <Separator className="bg-border" />
              <DetailRow label="Estado" value={equipment.estado} />
              <Separator className="bg-border" />
              <DetailRow label="Activa" value={equipment.activa} />
            </div>
          </div>

          {/* Usuario Asignado */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Usuario Asignado</h3>
            <div className="rounded-lg border border-border bg-secondary/30 p-4">
              <DetailRow label="Usuario" value={equipment.usuario} />
              <Separator className="bg-border" />
              <DetailRow label="Numero de Control" value={equipment.numControl} />
              <Separator className="bg-border" />
              <DetailRow label="Email" value={equipment.email} />
              <Separator className="bg-border" />
              <DetailRow label="User Nexthink" value={equipment.userNexthink} />
            </div>
          </div>

          {/* Contrato y Garantía */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">Contrato y Garantia</h3>
            <div className="rounded-lg border border-border bg-secondary/30 p-4">
              <DetailRow label="Contrato Leasing" value={equipment.contratoLeasing} />
              <Separator className="bg-border" />
              <DetailRow label="Renovacion/Compra/Leasing" value={equipment.renovacionCompraLeasing} />
              <Separator className="bg-border" />
              <DetailRow label="Orden de Compra" value={equipment.oc} />
              <Separator className="bg-border" />
              <DetailRow label="Garantia Inicio" value={equipment.garantiaInicio} />
              <Separator className="bg-border" />
              <DetailRow label="Garantia Fin" value={equipment.garantiaFin} />
              <Separator className="bg-border" />
              <DetailRow label="Leasing Inicio" value={equipment.leasingInicio} />
              <Separator className="bg-border" />
              <DetailRow label="Leasing Fin" value={equipment.leasingFin} />
              <Separator className="bg-border" />
              <DetailRow label="Monto Leasing (USD)" value={equipment.montoLeasingUsd} />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
