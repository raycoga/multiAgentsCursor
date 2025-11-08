import request from 'supertest';
import mongoose from 'mongoose';
import app from '../server';
import Egreso from '../models/Egreso';
import { connectDatabase, disconnectDatabase } from '../config/database';

describe('Egresos API', () => {
  beforeAll(async () => {
    await connectDatabase();
    await Egreso.deleteMany({});
  });

  afterAll(async () => {
    await Egreso.deleteMany({});
    await disconnectDatabase();
  });

  beforeEach(async () => {
    await Egreso.deleteMany({});
  });

  describe('POST /api/egresos', () => {
    it('debe crear un egreso exitosamente', async () => {
      const nuevoEgreso = {
        monto: 500,
        motivo: 'Comida',
        fecha: '2024-01-15',
      };

      const response = await request(app)
        .post('/api/egresos')
        .send(nuevoEgreso)
        .expect(201);

      expect(response.body).toHaveProperty('_id');
      expect(response.body.monto).toBe(nuevoEgreso.monto);
      expect(response.body.motivo).toBe(nuevoEgreso.motivo);
    });

    it('debe retornar error si faltan campos requeridos', async () => {
      const response = await request(app)
        .post('/api/egresos')
        .send({ monto: 500 })
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });

    it('debe retornar error si el monto es menor o igual a 0', async () => {
      const response = await request(app)
        .post('/api/egresos')
        .send({
          monto: -50,
          motivo: 'Test',
          fecha: '2024-01-15',
        })
        .expect(400);

      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /api/egresos', () => {
    it('debe obtener todos los egresos', async () => {
      await Egreso.create([
        {
          monto: 500,
          motivo: 'Comida',
          fecha: new Date('2024-01-15'),
        },
        {
          monto: 200,
          motivo: 'Transporte',
          fecha: new Date('2024-01-20'),
        },
      ]);

      const response = await request(app)
        .get('/api/egresos')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(2);
    });
  });

  describe('GET /api/egresos/:id', () => {
    it('debe obtener un egreso por ID', async () => {
      const egreso = await Egreso.create({
        monto: 500,
        motivo: 'Comida',
        fecha: new Date('2024-01-15'),
      });

      const response = await request(app)
        .get(`/api/egresos/${egreso._id}`)
        .expect(200);

      expect(response.body._id).toBe(egreso._id.toString());
      expect(response.body.monto).toBe(500);
    });
  });

  describe('PUT /api/egresos/:id', () => {
    it('debe actualizar un egreso exitosamente', async () => {
      const egreso = await Egreso.create({
        monto: 500,
        motivo: 'Comida',
        fecha: new Date('2024-01-15'),
      });

      const response = await request(app)
        .put(`/api/egresos/${egreso._id}`)
        .send({ monto: 600 })
        .expect(200);

      expect(response.body.monto).toBe(600);
    });
  });

  describe('DELETE /api/egresos/:id', () => {
    it('debe eliminar un egreso exitosamente', async () => {
      const egreso = await Egreso.create({
        monto: 500,
        motivo: 'Comida',
        fecha: new Date('2024-01-15'),
      });

      const response = await request(app)
        .delete(`/api/egresos/${egreso._id}`)
        .expect(200);

      expect(response.body).toHaveProperty('message');

      const deleted = await Egreso.findById(egreso._id);
      expect(deleted).toBeNull();
    });
  });
});

