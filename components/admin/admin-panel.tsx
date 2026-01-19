"use client"

import React from "react"

import { useState } from "react"
import { Package, FileText, Clock, Settings, LayoutDashboard } from "lucide-react"
import { cn } from "@/lib/utils"
import { AdminHeader } from "./admin-header"
import { InventoryTable } from "./inventory-table"
import { LoanRecordsTable } from "./loan-records-table"
import { WaitlistTable } from "./waitlist-table"
import { ConfigurationPanel } from "./configuration-panel"
import { mockEquipment, mockLoanRecords, mockWaitlist } from "@/lib/mock-data"

type TabId = "dashboard" | "inventario" | "bitacora" | "lista-espera" | "configuracion"

interface Tab {
  id: TabId
  label: string
  icon: React.ElementType
  disabled?: boolean
}

const tabs: Tab[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, disabled: true },
  { id: "inventario", label: "Inventario", icon: Package },
  { id: "bitacora", label: "Bitacora de Prestamos", icon: FileText },
  { id: "lista-espera", label: "Lista de Espera", icon: Clock },
  { id: "configuracion", label: "Configuracion", icon: Settings },
]

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState<TabId>("inventario")

  // Stats
  const totalEquipos = mockEquipment.length
  const disponibles = mockEquipment.filter((e) => e.statusPrestamo === "DISPONIBLE").length
  const enPrestamo = mockEquipment.filter((e) => e.statusPrestamo === "PRESTAMO").length
  const enMantenimiento = mockEquipment.filter((e) => e.statusPrestamo === "MANTENIMIENTO").length
  const prestamosActivos = mockLoanRecords.filter((l) => l.status === "ACTIVO").length
  const enListaEspera = mockWaitlist.filter((w) => w.status === "PENDIENTE").length

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      
      <main className="container mx-auto px-4 py-6 max-w-[1600px]">
        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-6 mb-6">
          <StatCard label="Total Equipos" value={totalEquipos} />
          <StatCard label="Disponibles" value={disponibles} variant="success" />
          <StatCard label="En Prestamo" value={enPrestamo} variant="primary" />
          <StatCard label="Mantenimiento" value={enMantenimiento} variant="warning" />
          <StatCard label="Prestamos Activos" value={prestamosActivos} variant="primary" />
          <StatCard label="Lista de Espera" value={enListaEspera} variant="muted" />
        </div>

        {/* Tabs Navigation */}
        <div className="border-b border-border mb-6">
          <nav className="flex gap-1 -mb-px overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => !tab.disabled && setActiveTab(tab.id)}
                  disabled={tab.disabled}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border",
                    tab.disabled && "opacity-50 cursor-not-allowed"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                  {tab.disabled && (
                    <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded">Proximamente</span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === "dashboard" && (
            <div className="flex items-center justify-center h-64 text-muted-foreground">
              Dashboard - Proximamente
            </div>
          )}
          {activeTab === "inventario" && <InventoryTable />}
          {activeTab === "bitacora" && <LoanRecordsTable />}
          {activeTab === "lista-espera" && <WaitlistTable />}
          {activeTab === "configuracion" && <ConfigurationPanel />}
        </div>
      </main>
    </div>
  )
}

interface StatCardProps {
  label: string
  value: number
  variant?: "default" | "success" | "primary" | "warning" | "muted"
}

function StatCard({ label, value, variant = "default" }: StatCardProps) {
  const valueColors = {
    default: "text-foreground",
    success: "text-success",
    primary: "text-primary",
    warning: "text-warning",
    muted: "text-muted-foreground",
  }

  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className={cn("text-2xl font-bold", valueColors[variant])}>{value}</p>
    </div>
  )
}
