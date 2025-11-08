import { Request, Response } from 'express';
import Ingreso from '../models/Ingreso';

const IngresoController = {
  create: async (req: Request, res: Response): Promise<void> => {
    try {
      const { monto, motivo, fecha } = req.body;

      if (!monto || !motivo || !fecha) {
        res.status(400).json({
          error: 'Faltan campos requeridos: monto, motivo, fecha',
        });
        return;
      }

      if (typeof monto !== 'number' || monto <= 0) {
        res.status(400).json({
          error: 'El monto debe ser un número mayor a 0',
        });
        return;
      }

      if (typeof motivo !== 'string' || motivo.trim().length === 0) {
        res.status(400).json({
          error: 'El motivo no puede estar vacío',
        });
        return;
      }

      const fechaDate = new Date(fecha);
      if (isNaN(fechaDate.getTime())) {
        res.status(400).json({
          error: 'La fecha no es válida',
        });
        return;
      }

      const ingreso = new Ingreso({
        monto,
        motivo: motivo.trim(),
        fecha: fechaDate,
      });

      const savedIngreso = await ingreso.save();
      res.status(201).json(savedIngreso);
    } catch (error: any) {
      if (error.name === 'ValidationError') {
        res.status(400).json({ error: error.message });
        return;
      }
      res.status(500).json({ error: 'Error al crear el ingreso' });
    }
  },

  getAll: async (req: Request, res: Response): Promise<void> => {
    try {
      const { fechaDesde, fechaHasta } = req.query;

      const query: any = {};

      if (fechaDesde || fechaHasta) {
        query.fecha = {};

        if (fechaDesde) {
          const fechaDesdeDate = new Date(fechaDesde as string);
          if (isNaN(fechaDesdeDate.getTime())) {
            res.status(400).json({
              error: 'La fechaDesde no es válida',
            });
            return;
          }
          // Inicio del día
          fechaDesdeDate.setHours(0, 0, 0, 0);
          query.fecha.$gte = fechaDesdeDate;
        }

        if (fechaHasta) {
          const fechaHastaDate = new Date(fechaHasta as string);
          if (isNaN(fechaHastaDate.getTime())) {
            res.status(400).json({
              error: 'La fechaHasta no es válida',
            });
            return;
          }
          // Fin del día
          fechaHastaDate.setHours(23, 59, 59, 999);
          query.fecha.$lte = fechaHastaDate;
        }
      }

      const ingresos = await Ingreso.find(query).sort({ fecha: -1 });
      res.json(ingresos);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener los ingresos' });
    }
  },

  getById: async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const ingreso = await Ingreso.findById(id);

      if (!ingreso) {
        res.status(404).json({ error: 'Ingreso no encontrado' });
        return;
      }

      res.json(ingreso);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener el ingreso' });
    }
  },

  update: async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const { monto, motivo, fecha } = req.body;

      const updateData: any = {};

      if (monto !== undefined) {
        if (typeof monto !== 'number' || monto <= 0) {
          res.status(400).json({
            error: 'El monto debe ser un número mayor a 0',
          });
          return;
        }
        updateData.monto = monto;
      }

      if (motivo !== undefined) {
        if (typeof motivo !== 'string' || motivo.trim().length === 0) {
          res.status(400).json({
            error: 'El motivo no puede estar vacío',
          });
          return;
        }
        updateData.motivo = motivo.trim();
      }

      if (fecha !== undefined) {
        const fechaDate = new Date(fecha);
        if (isNaN(fechaDate.getTime())) {
          res.status(400).json({
            error: 'La fecha no es válida',
          });
          return;
        }
        updateData.fecha = fechaDate;
      }

      const ingreso = await Ingreso.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      });

      if (!ingreso) {
        res.status(404).json({ error: 'Ingreso no encontrado' });
        return;
      }

      res.json(ingreso);
    } catch (error: any) {
      if (error.name === 'ValidationError') {
        res.status(400).json({ error: error.message });
        return;
      }
      res.status(500).json({ error: 'Error al actualizar el ingreso' });
    }
  },

  delete: async (req: Request, res: Response): Promise<void> => {
    try {
      const { id } = req.params;
      const ingreso = await Ingreso.findByIdAndDelete(id);

      if (!ingreso) {
        res.status(404).json({ error: 'Ingreso no encontrado' });
        return;
      }

      res.json({ message: 'Ingreso eliminado exitosamente', ingreso });
    } catch (error) {
      res.status(500).json({ error: 'Error al eliminar el ingreso' });
    }
  },
};

export default IngresoController;

