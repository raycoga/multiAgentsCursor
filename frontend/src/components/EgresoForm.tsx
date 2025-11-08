import React, { useState } from 'react';
import type { CreateEgresoDto, Egreso } from '../types';
import './Form.css';

interface EgresoFormProps {
  onSubmit: (data: CreateEgresoDto) => Promise<void>;
  onCancel?: () => void;
  initialData?: Egreso | null;
  loading?: boolean;
}

const EgresoForm: React.FC<EgresoFormProps> = ({
  onSubmit,
  onCancel,
  initialData,
  loading = false,
}) => {
  const [formData, setFormData] = useState<CreateEgresoDto>({
    monto: initialData?.monto || 0,
    motivo: initialData?.motivo || '',
    fecha: initialData
      ? new Date(initialData.fecha).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0],
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (formData.monto <= 0 || !formData.motivo.trim()) {
      return;
    }
    
    try {
      await onSubmit(formData);
      if (!initialData) {
        setFormData({
          monto: 0,
          motivo: '',
          fecha: new Date().toISOString().split('T')[0],
        });
      }
    } catch (error) {
      console.error('Error en handleSubmit:', error);
      // El error ya se maneja en App.tsx, pero prevenimos cualquier recarga adicional
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h3 className="form-title">
        {initialData ? 'Editar Egreso' : 'Nuevo Egreso'}
      </h3>
      <div className="form-group">
        <label htmlFor="egreso-monto" className="form-label">
          Monto *
        </label>
        <input
          id="egreso-monto"
          type="number"
          step="0.01"
          min="0.01"
          className="form-input"
          value={formData.monto || ''}
          onChange={(e) =>
            setFormData({ ...formData, monto: parseFloat(e.target.value) || 0 })
          }
          required
          disabled={loading}
        />
      </div>
      <div className="form-group">
        <label htmlFor="egreso-motivo" className="form-label">
          Motivo *
        </label>
        <input
          id="egreso-motivo"
          type="text"
          className="form-input"
          value={formData.motivo}
          onChange={(e) => setFormData({ ...formData, motivo: e.target.value })}
          required
          disabled={loading}
          placeholder="Ej: Comida, Transporte, etc."
        />
      </div>
      <div className="form-group">
        <label htmlFor="egreso-fecha" className="form-label">
          Fecha *
        </label>
        <input
          id="egreso-fecha"
          type="date"
          className="form-input"
          value={formData.fecha}
          onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
          required
          disabled={loading}
        />
      </div>
      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={loading}
          >
            Cancelar
          </button>
        )}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading || formData.monto <= 0 || !formData.motivo.trim()}
        >
          {loading ? 'Guardando...' : initialData ? 'Actualizar' : 'Guardar'}
        </button>
      </div>
    </form>
  );
};

export default EgresoForm;

