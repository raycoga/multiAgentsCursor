import React from 'react';
import type { Totales } from '../types';
import './TotalesCard.css';

interface TotalesCardProps {
  totales: Totales | null;
  loading: boolean;
}

const TotalesCard: React.FC<TotalesCardProps> = ({ totales, loading }) => {
  if (loading) {
    return (
      <div className="totales-card">
        <div className="totales-loading">Cargando totales...</div>
      </div>
    );
  }

  if (!totales) {
    return null;
  }

  const isPositive = totales.balance >= 0;

  return (
    <div className="totales-card">
      <h2 className="totales-title">Resumen Financiero</h2>
      <div className="totales-grid">
        <div className="totales-item totales-ingresos">
          <span className="totales-label">Total Ingresos</span>
          <span className="totales-value totales-value-positive">
            ${totales.totalIngresos.toLocaleString('es-MX', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
          <span className="totales-count">
            {totales.cantidadIngresos} registro{totales.cantidadIngresos !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="totales-item totales-egresos">
          <span className="totales-label">Total Egresos</span>
          <span className="totales-value totales-value-negative">
            ${totales.totalEgresos.toLocaleString('es-MX', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
          <span className="totales-count">
            {totales.cantidadEgresos} registro{totales.cantidadEgresos !== 1 ? 's' : ''}
          </span>
        </div>
        <div className={`totales-item totales-balance ${isPositive ? 'balance-positive' : 'balance-negative'}`}>
          <span className="totales-label">Balance</span>
          <span className={`totales-value ${isPositive ? 'totales-value-positive' : 'totales-value-negative'}`}>
            ${totales.balance.toLocaleString('es-MX', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TotalesCard;

