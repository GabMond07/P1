"use client"

import { useState } from "react"
import {
  Search,
  Filter,
  Download,
  Plus,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { mockEquipment } from "@/lib/mock-data"
import type { Equipment, EquipmentStatus } from "@/lib/types"
import { EquipmentDetailModal } from "./equipment-detail-modal"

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

export function InventoryTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredEquipment = mockEquipment.filter((equipment) => {
    const matchesSearch =
      equipment.idPc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      equipment.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
      equipment.serie.toLowerCase().includes(searchTerm.toLowerCase()) ||
      equipment.modelo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      equipment.departamento.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || equipment.statusPrestamo === statusFilter

    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredEquipment.length / itemsPerPage)
  const paginatedEquipment = filteredEquipment.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleViewDetails = (equipment: Equipment) => {
    setSelectedEquipment(equipment)
    setIsDetailModalOpen(true)
  }

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por ID, usuario, serie, modelo..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 bg-secondary border-border"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px] bg-secondary border-border">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los estados</SelectItem>
              <SelectItem value="DISPONIBLE">Disponible</SelectItem>
              <SelectItem value="PRESTAMO">Prestamo</SelectItem>
              <SelectItem value="MANTENIMIENTO">Mantenimiento</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-border bg-transparent">
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
          <Button size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Agregar Equipo
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground font-medium">ID PC</TableHead>
                <TableHead className="text-muted-foreground font-medium">Localidad</TableHead>
                <TableHead className="text-muted-foreground font-medium">Tipo</TableHead>
                <TableHead className="text-muted-foreground font-medium">Marca</TableHead>
                <TableHead className="text-muted-foreground font-medium">Modelo</TableHead>
                <TableHead className="text-muted-foreground font-medium">Serie</TableHead>
                <TableHead className="text-muted-foreground font-medium">Usuario</TableHead>
                <TableHead className="text-muted-foreground font-medium">Departamento</TableHead>
                <TableHead className="text-muted-foreground font-medium">Status</TableHead>
                <TableHead className="text-muted-foreground font-medium w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedEquipment.map((equipment) => (
                <TableRow key={equipment.id} className="border-border hover:bg-secondary/50">
                  <TableCell className="font-mono text-sm">{equipment.idPc}</TableCell>
                  <TableCell>{equipment.localidad}</TableCell>
                  <TableCell>{equipment.tipo}</TableCell>
                  <TableCell>{equipment.marca}</TableCell>
                  <TableCell>{equipment.modelo}</TableCell>
                  <TableCell className="font-mono text-sm">{equipment.serie}</TableCell>
                  <TableCell>{equipment.usuario || "-"}</TableCell>
                  <TableCell className="max-w-[150px] truncate">{equipment.departamento}</TableCell>
                  <TableCell>{getStatusBadge(equipment.statusPrestamo)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewDetails(equipment)}>
                          <Eye className="mr-2 h-4 w-4" />
                          Ver Detalles
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Pencil className="mr-2 h-4 w-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-sm text-muted-foreground">
            Mostrando {((currentPage - 1) * itemsPerPage) + 1} a {Math.min(currentPage * itemsPerPage, filteredEquipment.length)} de {filteredEquipment.length} equipos
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 border-border bg-transparent"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm text-muted-foreground">
              Pagina {currentPage} de {totalPages || 1}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 border-border bg-transparent"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      <EquipmentDetailModal
        equipment={selectedEquipment}
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
      />
    </div>
  )
}
