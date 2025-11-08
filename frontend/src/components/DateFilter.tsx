import React, { useState } from 'react';
import './DateFilter.css';

export interface DateFilterValues {
  fechaDesde: string;
  fechaHasta: string;
}

interface DateFilterProps {
  onFilterChange: (filters: DateFilterValues | null) => void;
  loading?: boolean;
}

const DateFilter: React.FC<DateFilterProps> = ({ onFilterChange, loading = false }) => {
  const [fechaDesde, setFechaDesde] = useState<string>('');
  const [fechaHasta, setFechaHasta] = useState<string>('');

  const handleApplyFilter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (fechaDesde && fechaHasta) {
      if (new Date(fechaDesde) > new Date(fechaHasta)) {
        alert('La fecha desde no puede ser mayor que la fecha hasta');
        return;
      }
      onFilterChange({ fechaDesde, fechaHasta });
    } else if (fechaDesde || fechaHasta) {
      // Si solo hay una fecha, no aplicar filtro
      alert('Por favor, selecciona ambas fechas para aplicar el filtro');
    } else {
      // Si no hay fechas, limpiar filtro
      onFilterChange(null);
    }
  };

  const handleClearFilter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setFechaDesde('');
    setFechaHasta('');
    onFilterChange(null);
  };

  const hasActiveFilter = fechaDesde && fechaHasta;

  return (
    <div className="date-filter">
      <h3 className="date-filter-title">Filtrar por Fecha</h3>
      <div className="date-filter-content">
        <div className="date-filter-group">
          <label htmlFor="fecha-desde" className="date-filter-label">
            Desde
          </label>
          <input
            id="fecha-desde"
            type="date"
            className="date-filter-input"
            value={fechaDesde}
            onChange={(e) => setFechaDesde(e.target.value)}
            disabled={loading}
          />
        </div>
        <div className="date-filter-group">
          <label htmlFor="fecha-hasta" className="date-filter-label">
            Hasta
          </label>
          <input
            id="fecha-hasta"
            type="date"
            className="date-filter-input"
            value={fechaHasta}
            onChange={(e) => setFechaHasta(e.target.value)}
            disabled={loading}
            min={fechaDesde || undefined}
          />
        </div>
        <div className="date-filter-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleApplyFilter}
            disabled={loading || (!fechaDesde && !fechaHasta)}
          >
            Aplicar Filtro
          </button>
          {hasActiveFilter && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClearFilter}
              disabled={loading}
            >
              Limpiar
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DateFilter;

