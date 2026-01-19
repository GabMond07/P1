"use client"

import { useState } from "react"
import { Search, MoreHorizontal, Mail, X, ChevronLeft, ChevronRight } from "lucide-react"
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
import { Badge } from "@/components/ui/badge"
import { mockWaitlist } from "@/lib/mock-data"

function getStatusBadge(status: string) {
  switch (status) {
    case "PENDIENTE":
      return <Badge className="bg-warning/20 text-warning hover:bg-warning/30 border-0">Pendiente</Badge>
    case "NOTIFICADO":
      return <Badge className="bg-primary/20 text-primary hover:bg-primary/30 border-0">Notificado</Badge>
    case "CANCELADO":
      return <Badge className="bg-muted text-muted-foreground hover:bg-muted border-0">Cancelado</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export function WaitlistTable() {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredWaitlist = mockWaitlist.filter((entry) => {
    return (
      entry.solicitante.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.numControl.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.area.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })

  const totalPages = Math.ceil(filteredWaitlist.length / itemsPerPage)
  const paginatedWaitlist = filteredWaitlist.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar por solicitante, num. control, area..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 bg-secondary border-border"
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground font-medium">Posicion</TableHead>
                <TableHead className="text-muted-foreground font-medium">Solicitante</TableHead>
                <TableHead className="text-muted-foreground font-medium">Num. Control</TableHead>
                <TableHead className="text-muted-foreground font-medium">Email</TableHead>
                <TableHead className="text-muted-foreground font-medium">Area</TableHead>
                <TableHead className="text-muted-foreground font-medium">Fecha Solicitud</TableHead>
                <TableHead className="text-muted-foreground font-medium">Status</TableHead>
                <TableHead className="text-muted-foreground font-medium w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedWaitlist.map((entry, index) => (
                <TableRow key={entry.id} className="border-border hover:bg-secondary/50">
                  <TableCell className="font-mono text-sm font-medium">#{index + 1}</TableCell>
                  <TableCell>{entry.solicitante}</TableCell>
                  <TableCell className="font-mono text-sm">{entry.numControl}</TableCell>
                  <TableCell className="text-sm">{entry.email}</TableCell>
                  <TableCell>{entry.area}</TableCell>
                  <TableCell>{entry.fechaSolicitud}</TableCell>
                  <TableCell>{getStatusBadge(entry.status)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Mail className="mr-2 h-4 w-4" />
                          Notificar Disponibilidad
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <X className="mr-2 h-4 w-4" />
                          Cancelar Solicitud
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
            Mostrando {((currentPage - 1) * itemsPerPage) + 1} a {Math.min(currentPage * itemsPerPage, filteredWaitlist.length)} de {filteredWaitlist.length} en lista de espera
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
