export type EquipmentStatus = "DISPONIBLE" | "PRESTAMO" | "MANTENIMIENTO"

export type DeviceType = "Shared" | "Personal" | "VIP"

export type ContractType = "SIN CONTRATO" | "LEASING" | "COMPRA"

export interface Equipment {
  id: string
  idPc: string
  localidad: string
  activa: "SI" | "NO"
  estado: string
  deviceType: DeviceType
  numControl: string
  email: string
  usuario: string
  ubicacion: string
  departamento: string
  contratoLeasing: ContractType
  renovacionCompraLeasing: string
  tipo: string
  modelo: string
  marca: string
  serie: string
  garantiaInicio: string
  garantiaFin: string
  oc: string
  leasingInicio: string
  leasingFin: string
  montoLeasingUsd: string
  userNexthink: string
  statusPrestamo: EquipmentStatus
}

export interface LoanRecord {
  id: string
  numeroSolicitud: string
  equipmentId: string
  solicitante: string
  numControl: string
  usuario: string
  cuentaWindows: string
  numeroTicket: string
  fechaPrestamo: string
  fechaLimiteDevolucion: string
  fechaDevolucion: string | null
  area: string
  status: "ACTIVO" | "DEVUELTO" | "VENCIDO"
}

export interface AreaConfig {
  id: string
  nombre: string
  limiteEquipos: number
  equiposAsignados: number
}

export interface WaitlistEntry {
  id: string
  solicitante: string
  numControl: string
  email: string
  area: string
  fechaSolicitud: string
  status: "PENDIENTE" | "NOTIFICADO" | "CANCELADO"
}
