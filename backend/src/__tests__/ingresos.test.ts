import request from 'supertest';
import mongoose from 'mongoose';
import app from '../server';
import Ingreso from '../models/Ingreso';
import { connectDatabase, disconnectDatabase } from '../config/database';

describe('Ingresos API', () => {
  beforeAll(async () => {
    // Conectar a base de datos de prueba
    await connectDatabase();
    // Limpiar colección antes de las pruebas
    await Ingreso.deleteMany({});
  });

  afterAll(async () => {
    await Ingreso.deleteMany({});
    await disconnectDatabase();
  });

  beforeEach(async () => {
    // Limpiar entre pruebas
    await Ingreso.deleteMany({});
  });

  describe('POST /api/ingresos', () => {
    it('debe crear un ingreso exitosamente', async () => {
      const nuevoIngreso = {
        monto: 1000,
        motivo: 'Salario',
        fecha: '2024-01-15',
      };

      const response = await request(app)
        .post('/api/ingresos')
        .send(nuevoIngreso)
        .expect(201);

      expect(response.body).toHaveProperty('_id');
      expect(response.body.monto).toBe(nuevoIngreso.monto);
      expect(response.body.motivo).toBe(nuevoIngreso.motivo);
    });

    it('debe retornar error si faltan campos requeridos', async () => {
      const response = await request(app)
        .post('/api/ingresos')
        .send({ monto: 1000 })
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });

    it('debe retornar error si el monto es menor o igual a 0', async () => {
      const response = await request(app)
        .post('/api/ingresos')
        .send({
          monto: -100,
          motivo: 'Test',
          fecha: '2024-01-15',
        })
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });

    it('debe retornar error si el motivo está vacío', async () => {
      const response = await request(app)
        .post('/api/ingresos')
        .send({
          monto: 1000,
          motivo: '',
          fecha: '2024-01-15',
        })
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /api/ingresos', () => {
    it('debe obtener todos los ingresos', async () => {
      // Crear ingresos de prueba
      await Ingreso.create([
        {
          monto: 1000,
          motivo: 'Salario',
          fecha: new Date('2024-01-15'),
        },
        {
          monto: 500,
          motivo: 'Freelance',
          fecha: new Date('2024-01-20'),
        },
      ]);

      const response = await request(app)
        .get('/api/ingresos')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(2);
    });

    it('debe retornar array vacío si no hay ingresos', async () => {
      const response = await request(app)
        .get('/api/ingresos')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(0);
    });
  });

  describe('GET /api/ingresos/:id', () => {
    it('debe obtener un ingreso por ID', async () => {
      const ingreso = await Ingreso.create({
        monto: 1000,
        motivo: 'Salario',
        fecha: new Date('2024-01-15'),
      });

      const response = await request(app)
        .get(`/api/ingresos/${ingreso._id}`)
        .expect(200);

      expect(response.body._id).toBe(ingreso._id.toString());
      expect(response.body.monto).toBe(1000);
    });

    it('debe retornar 404 si el ingreso no existe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app)
        .get(`/api/ingresos/${fakeId}`)
        .expect(404);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('PUT /api/ingresos/:id', () => {
    it('debe actualizar un ingreso exitosamente', async () => {
      const ingreso = await Ingreso.create({
        monto: 1000,
        motivo: 'Salario',
        fecha: new Date('2024-01-15'),
      });

      const response = await request(app)
        .put(`/api/ingresos/${ingreso._id}`)
        .send({ monto: 1500 })
        .expect(200);

      expect(response.body.monto).toBe(1500);
      expect(response.body.motivo).toBe('Salario'); // No cambió
    });

    it('debe retornar 404 si el ingreso no existe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app)
        .put(`/api/ingresos/${fakeId}`)
        .send({ monto: 1500 })
        .expect(404);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('DELETE /api/ingresos/:id', () => {
    it('debe eliminar un ingreso exitosamente', async () => {
      const ingreso = await Ingreso.create({
        monto: 1000,
        motivo: 'Salario',
        fecha: new Date('2024-01-15'),
      });

      const response = await request(app)
        .delete(`/api/ingresos/${ingreso._id}`)
        .expect(200);

      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toContain('eliminado');

      // Verificar que fue eliminado
      const deleted = await Ingreso.findById(ingreso._id);
      expect(deleted).toBeNull();
    });

    it('debe retornar 404 si el ingreso no existe', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const response = await request(app)
        .delete(`/api/ingresos/${fakeId}`)
        .expect(404);

      expect(response.body).toHaveProperty('error');
    });
  });
});

