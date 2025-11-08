import React from 'react';
import type { Ingreso, Egreso } from '../types';
import './TransaccionList.css';

interface TransaccionListProps {
  tipo: 'ingreso' | 'egreso';
  items: (Ingreso | Egreso)[];
  onEdit: (item: Ingreso | Egreso) => void;
  onDelete: (id: string) => void;
  loading?: boolean;
}

const TransaccionList: React.FC<TransaccionListProps> = ({
  tipo,
  items,
  onEdit,
  onDelete,
  loading = false,
}) => {
  if (loading) {
    return (
      <div className="transaccion-list">
        <div className="transaccion-loading">Cargando...</div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="transaccion-list">
        <div className="transaccion-empty">
          No hay {tipo === 'ingreso' ? 'ingresos' : 'egresos'} registrados
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="transaccion-list">
      <h3 className="transaccion-list-title">
        {tipo === 'ingreso' ? 'Ingresos' : 'Egresos'} ({items.length})
      </h3>
      <div className="transaccion-items">
        {items.map((item) => (
          <div
            key={item._id}
            className={`transaccion-item ${tipo === 'ingreso' ? 'item-ingreso' : 'item-egreso'}`}
          >
            <div className="transaccion-content">
              <div className="transaccion-main">
                <span className="transaccion-motivo">{item.motivo}</span>
                <span
                  className={`transaccion-monto ${tipo === 'ingreso' ? 'monto-positive' : 'monto-negative'}`}
                >
                  {tipo === 'ingreso' ? '+' : '-'}$
                  {item.monto.toLocaleString('es-MX', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div className="transaccion-meta">
                <span className="transaccion-fecha">{formatDate(item.fecha)}</span>
              </div>
            </div>
            <div className="transaccion-actions">
              <button
                className="btn-icon btn-edit"
                onClick={() => onEdit(item)}
                aria-label={`Editar ${tipo}`}
              >
                ✏️
              </button>
              <button
                className="btn-icon btn-delete"
                onClick={() => {
                  if (window.confirm(`¿Estás seguro de eliminar este ${tipo}?`)) {
                    onDelete(item._id);
                  }
                }}
                aria-label={`Eliminar ${tipo}`}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransaccionList;

