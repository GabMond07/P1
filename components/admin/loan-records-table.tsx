"use client"

import { useState } from "react"
import { Search, Filter, Download, MoreHorizontal, Eye, FileText, ChevronLeft, ChevronRight } from "lucide-react"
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
import { mockLoanRecords, mockEquipment } from "@/lib/mock-data"

function getStatusBadge(status: string) {
  switch (status) {
    case "ACTIVO":
      return <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-0">Activo</Badge>
    case "DEVUELTO":
      return <Badge className="bg-success/20 text-success hover:bg-success/30 border-0">Devuelto</Badge>
    case "VENCIDO":
      return <Badge className="bg-destructive/20 text-destructive hover:bg-destructive/30 border-0">Vencido</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export function LoanRecordsTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const loansWithEquipment = mockLoanRecords.map((loan) => {
    const equipment = mockEquipment.find((e) => e.id === loan.equipmentId)
    return { ...loan, equipment }
  })

  const filteredLoans = loansWithEquipment.filter((loan) => {
    const matchesSearch =
      loan.numeroSolicitud.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loan.solicitante.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loan.numControl.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loan.area.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || loan.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredLoans.length / itemsPerPage)
  const paginatedLoans = filteredLoans.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar por solicitud, solicitante, num. control..."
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
              <SelectItem value="ACTIVO">Activo</SelectItem>
              <SelectItem value="DEVUELTO">Devuelto</SelectItem>
              <SelectItem value="VENCIDO">Vencido</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="border-border bg-transparent">
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground font-medium">No. Solicitud</TableHead>
                <TableHead className="text-muted-foreground font-medium">Solicitante</TableHead>
                <TableHead className="text-muted-foreground font-medium">Num. Control</TableHead>
                <TableHead className="text-muted-foreground font-medium">Equipo</TableHead>
                <TableHead className="text-muted-foreground font-medium">Area</TableHead>
                <TableHead className="text-muted-foreground font-medium">Fecha Prestamo</TableHead>
                <TableHead className="text-muted-foreground font-medium">Fecha Limite</TableHead>
                <TableHead className="text-muted-foreground font-medium">Fecha Devolucion</TableHead>
                <TableHead className="text-muted-foreground font-medium">Status</TableHead>
                <TableHead className="text-muted-foreground font-medium w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedLoans.map((loan) => (
                <TableRow key={loan.id} className="border-border hover:bg-secondary/50">
                  <TableCell className="font-mono text-sm font-medium">{loan.numeroSolicitud}</TableCell>
                  <TableCell>{loan.solicitante}</TableCell>
                  <TableCell className="font-mono text-sm">{loan.numControl}</TableCell>
                  <TableCell>
                    {loan.equipment ? (
                      <span className="text-sm">
                        {loan.equipment.marca} {loan.equipment.modelo}
                      </span>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                  <TableCell className="max-w-[150px] truncate">{loan.area}</TableCell>
                  <TableCell>{loan.fechaPrestamo}</TableCell>
                  <TableCell>{loan.fechaLimiteDevolucion}</TableCell>
                  <TableCell>{loan.fechaDevolucion || "-"}</TableCell>
                  <TableCell>{getStatusBadge(loan.status)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          Ver Detalles
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <FileText className="mr-2 h-4 w-4" />
                          Generar Responsiva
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
            Mostrando {((currentPage - 1) * itemsPerPage) + 1} a {Math.min(currentPage * itemsPerPage, filteredLoans.length)} de {filteredLoans.length} registros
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
    </div>
  )
}
