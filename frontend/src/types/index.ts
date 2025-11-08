export interface Ingreso {
  _id: string;
  monto: number;
  motivo: string;
  fecha: string;
  createdAt: string;
  updatedAt: string;
}

export interface Egreso {
  _id: string;
  monto: number;
  motivo: string;
  fecha: string;
  createdAt: string;
  updatedAt: string;
}

export interface Totales {
  totalIngresos: number;
  totalEgresos: number;
  balance: number;
  cantidadIngresos: number;
  cantidadEgresos: number;
}

export interface CreateIngresoDto {
  monto: number;
  motivo: string;
  fecha: string;
}

export interface CreateEgresoDto {
  monto: number;
  motivo: string;
  fecha: string;
}

