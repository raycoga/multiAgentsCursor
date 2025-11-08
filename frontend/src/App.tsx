import React, { useState, useEffect, useCallback } from "react";
import type {
  Ingreso,
  Egreso,
  Totales,
  CreateIngresoDto,
  CreateEgresoDto,
} from "./types";
import {
  ingresosService,
  egresosService,
  totalesService,
} from "./services/api";
import TotalesCard from "./components/TotalesCard";
import IngresoForm from "./components/IngresoForm";
import EgresoForm from "./components/EgresoForm";
import TransaccionList from "./components/TransaccionList";
import DateFilter, { DateFilterValues } from "./components/DateFilter";
import Loading from "./components/Loading";
import Toast from "./components/Toast";
import "./App.css";

interface ToastState {
  message: string;
  type: "success" | "error" | "info";
}

const App: React.FC = () => {
  const [ingresos, setIngresos] = useState<Ingreso[]>([]);
  const [egresos, setEgresos] = useState<Egreso[]>([]);
  const [totales, setTotales] = useState<Totales | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingIngreso, setEditingIngreso] = useState<Ingreso | null>(null);
  const [editingEgreso, setEditingEgreso] = useState<Egreso | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [dateFilters, setDateFilters] = useState<DateFilterValues | null>(null);

  const showToast = useCallback(
    (message: string, type: "success" | "error" | "info") => {
      setToast({ message, type });
    },
    []
  );

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const fechaDesde = dateFilters?.fechaDesde;
      const fechaHasta = dateFilters?.fechaHasta;

      const [ingresosData, egresosData, totalesData] = await Promise.all([
        ingresosService.getAll(fechaDesde, fechaHasta),
        egresosService.getAll(fechaDesde, fechaHasta),
        totalesService.getTotales(fechaDesde, fechaHasta),
      ]);
      setIngresos(ingresosData);
      setEgresos(egresosData);
      setTotales(totalesData);
    } catch (error) {
      console.error("Error loading data:", error);
      showToast("Error al cargar los datos", "error");
    } finally {
      setLoading(false);
    }
  }, [showToast, dateFilters]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCreateIngreso = async (data: CreateIngresoDto) => {
    try {
      setSubmitting(true);
      const nuevoIngreso = await ingresosService.create(data);
      setIngresos([nuevoIngreso, ...ingresos]);
      await loadData();
      showToast("Ingreso creado exitosamente", "success");
      setEditingIngreso(null);
    } catch (error) {
      console.error("Error creating ingreso:", error);
      showToast("Error al crear el ingreso", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateIngreso = async (data: CreateIngresoDto) => {
    if (!editingIngreso) return;
    try {
      setSubmitting(true);
      const updatedIngreso = await ingresosService.update(
        editingIngreso._id,
        data
      );
      setIngresos(
        ingresos.map((i) => (i._id === updatedIngreso._id ? updatedIngreso : i))
      );
      await loadData();
      showToast("Ingreso actualizado exitosamente", "success");
      setEditingIngreso(null);
    } catch (error) {
      console.error("Error updating ingreso:", error);
      showToast("Error al actualizar el ingreso", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteIngreso = async (id: string) => {
    try {
      await ingresosService.delete(id);
      setIngresos(ingresos.filter((i) => i._id !== id));
      await loadData();
      showToast("Ingreso eliminado exitosamente", "success");
    } catch (error) {
      console.error("Error deleting ingreso:", error);
      showToast("Error al eliminar el ingreso", "error");
    }
  };

  const handleCreateEgreso = async (data: CreateEgresoDto) => {
    try {
      setSubmitting(true);
      const nuevoEgreso = await egresosService.create(data);
      setEgresos([nuevoEgreso, ...egresos]);
      await loadData();
      showToast("Egreso creado exitosamente", "success");
      setEditingEgreso(null);
    } catch (error) {
      console.error("Error creating egreso:", error);
      showToast("Error al crear el egreso", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateEgreso = async (data: CreateEgresoDto) => {
    if (!editingEgreso) return;
    try {
      setSubmitting(true);
      const updatedEgreso = await egresosService.update(
        editingEgreso._id,
        data
      );
      setEgresos(
        egresos.map((e) => (e._id === updatedEgreso._id ? updatedEgreso : e))
      );
      await loadData();
      showToast("Egreso actualizado exitosamente", "success");
      setEditingEgreso(null);
    } catch (error) {
      console.error("Error updating egreso:", error);
      showToast("Error al actualizar el egreso", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteEgreso = async (id: string) => {
    try {
      await egresosService.delete(id);
      setEgresos(egresos.filter((e) => e._id !== id));
      await loadData();
      showToast("Egreso eliminado exitosamente", "success");
    } catch (error) {
      console.error("Error deleting egreso:", error);
      showToast("Error al eliminar el egreso", "error");
    }
  };

  const handleFilterChange = useCallback((filters: DateFilterValues | null) => {
    setDateFilters(filters);
  }, []);

  if (loading) {
    return (
      <div className="app">
        <Loading />
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">💰 Finanzas Personales</h1>
        <p className="app-subtitle">Administra tus ingresos y egresos</p>
      </header>

      <main className="app-main">
        <TotalesCard totales={totales} loading={loading} />
        <DateFilter onFilterChange={handleFilterChange} loading={loading} />

        <div className="app-content">
          <div className="app-section">
            <h2 className="section-title">Ingresos</h2>
            <IngresoForm
              onSubmit={
                editingIngreso ? handleUpdateIngreso : handleCreateIngreso
              }
              onCancel={
                editingIngreso ? () => setEditingIngreso(null) : undefined
              }
              initialData={editingIngreso}
              loading={submitting}
            />
            <TransaccionList
              tipo="ingreso"
              items={ingresos}
              onEdit={setEditingIngreso}
              onDelete={handleDeleteIngreso}
            />
          </div>

          <div className="app-section">
            <h2 className="section-title">Egresos</h2>
            <EgresoForm
              onSubmit={editingEgreso ? handleUpdateEgreso : handleCreateEgreso}
              onCancel={
                editingEgreso ? () => setEditingEgreso(null) : undefined
              }
              initialData={editingEgreso}
              loading={submitting}
            />
            <TransaccionList
              tipo="egreso"
              items={egresos}
              onEdit={setEditingEgreso}
              onDelete={handleDeleteEgreso}
            />
          </div>
        </div>
      </main>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default App;
