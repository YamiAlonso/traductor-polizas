import { BookOpen, Car, House, Plane, type LucideIcon } from 'lucide-react'
import type { CategoriaTermino } from '../../types'

/** Los íconos son decisión visual, por eso viven en componentes y no en `/data`. */
export const ICONO_CATEGORIA: Record<CategoriaTermino, LucideIcon> = {
  auto: Car,
  hogar: House,
  viaje: Plane,
  general: BookOpen,
}
