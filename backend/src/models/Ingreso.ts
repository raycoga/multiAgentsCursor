import mongoose, { Document, Schema } from 'mongoose';

export interface IIngreso extends Document {
  monto: number;
  motivo: string;
  fecha: Date;
  createdAt: Date;
  updatedAt: Date;
}

const IngresoSchema: Schema = new Schema(
  {
    monto: {
      type: Number,
      required: [true, 'El monto es requerido'],
      min: [0.01, 'El monto debe ser mayor a 0'],
    },
    motivo: {
      type: String,
      required: [true, 'El motivo es requerido'],
      trim: true,
      minlength: [1, 'El motivo no puede estar vacío'],
    },
    fecha: {
      type: Date,
      required: [true, 'La fecha es requerida'],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IIngreso>('Ingreso', IngresoSchema);

