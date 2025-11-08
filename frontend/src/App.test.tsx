import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import App from './App';
import * as api from './services/api';

// Mock del servicio de API
vi.mock('./services/api', () => ({
  ingresosService: {
    getAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
  egresosService: {
    getAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
  totalesService: {
    getTotales: vi.fn(),
  },
}));

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debe renderizar el componente principal', async () => {
    (api.ingresosService.getAll as any).mockResolvedValue([]);
    (api.egresosService.getAll as any).mockResolvedValue([]);
    (api.totalesService.getTotales as any).mockResolvedValue({
      totalIngresos: 0,
      totalEgresos: 0,
      balance: 0,
      cantidadIngresos: 0,
      cantidadEgresos: 0,
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('💰 Finanzas Personales')).toBeInTheDocument();
    });

    expect(screen.getByText('Administra tus ingresos y egresos')).toBeInTheDocument();
  });

  it('debe mostrar los totales cuando se cargan los datos', async () => {
    (api.ingresosService.getAll as any).mockResolvedValue([]);
    (api.egresosService.getAll as any).mockResolvedValue([]);
    (api.totalesService.getTotales as any).mockResolvedValue({
      totalIngresos: 1000,
      totalEgresos: 500,
      balance: 500,
      cantidadIngresos: 1,
      cantidadEgresos: 1,
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Resumen Financiero')).toBeInTheDocument();
    });

    expect(screen.getByText(/Total Ingresos/i)).toBeInTheDocument();
    expect(screen.getByText(/Total Egresos/i)).toBeInTheDocument();
    expect(screen.getByText(/Balance/i)).toBeInTheDocument();
  });

  it('debe mostrar formularios para ingresos y egresos', async () => {
    (api.ingresosService.getAll as any).mockResolvedValue([]);
    (api.egresosService.getAll as any).mockResolvedValue([]);
    (api.totalesService.getTotales as any).mockResolvedValue({
      totalIngresos: 0,
      totalEgresos: 0,
      balance: 0,
      cantidadIngresos: 0,
      cantidadEgresos: 0,
    });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Nuevo Ingreso')).toBeInTheDocument();
      expect(screen.getByText('Nuevo Egreso')).toBeInTheDocument();
    });
  });
});

