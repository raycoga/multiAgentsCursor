import request from 'supertest';
import app from '../server';
import Ingreso from '../models/Ingreso';
import Egreso from '../models/Egreso';
import { connectDatabase, disconnectDatabase } from '../config/database';

describe('Totales API', () => {
  beforeAll(async () => {
    await connectDatabase();
    await Ingreso.deleteMany({});
    await Egreso.deleteMany({});
  });

  afterAll(async () => {
    await Ingreso.deleteMany({});
    await Egreso.deleteMany({});
    await disconnectDatabase();
  });

  beforeEach(async () => {
    await Ingreso.deleteMany({});
    await Egreso.deleteMany({});
  });

  describe('GET /api/totales', () => {
    it('debe calcular totales correctamente', async () => {
      // Crear datos de prueba
      await Ingreso.create([
        { monto: 1000, motivo: 'Salario', fecha: new Date('2024-01-15') },
        { monto: 500, motivo: 'Freelance', fecha: new Date('2024-01-20') },
      ]);

      await Egreso.create([
        { monto: 300, motivo: 'Comida', fecha: new Date('2024-01-15') },
        { monto: 200, motivo: 'Transporte', fecha: new Date('2024-01-20') },
      ]);

      const response = await request(app)
        .get('/api/totales')
        .expect(200);

      expect(response.body.totalIngresos).toBe(1500);
      expect(response.body.totalEgresos).toBe(500);
      expect(response.body.balance).toBe(1000);
      expect(response.body.cantidadIngresos).toBe(2);
      expect(response.body.cantidadEgresos).toBe(2);
    });

    it('debe retornar ceros si no hay datos', async () => {
      const response = await request(app)
        .get('/api/totales')
        .expect(200);

      expect(response.body.totalIngresos).toBe(0);
      expect(response.body.totalEgresos).toBe(0);
      expect(response.body.balance).toBe(0);
    });
  });
});

