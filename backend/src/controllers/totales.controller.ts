import { Request, Response } from 'express';
import Ingreso from '../models/Ingreso';
import Egreso from '../models/Egreso';

const TotalesController = {
  getTotales: async (req: Request, res: Response): Promise<void> => {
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

      const ingresos = await Ingreso.find(query);
      const egresos = await Egreso.find(query);

      const totalIngresos = ingresos.reduce(
        (sum, ingreso) => sum + ingreso.monto,
        0
      );
      const totalEgresos = egresos.reduce(
        (sum, egreso) => sum + egreso.monto,
        0
      );
      const balance = totalIngresos - totalEgresos;

      res.json({
        totalIngresos,
        totalEgresos,
        balance,
        cantidadIngresos: ingresos.length,
        cantidadEgresos: egresos.length,
      });
    } catch (error) {
      res.status(500).json({ error: 'Error al calcular los totales' });
    }
  },
};

export default TotalesController;

