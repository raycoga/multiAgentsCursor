import mongoose from 'mongoose';

export const connectDatabase = async (): Promise<void> => {
  try {
    const user = process.env.MONGODB_USER;
    const password = process.env.MONGODB_PASSWORD;
    const url = process.env.MONGODB_URL;

    if (!user || !password || !url) {
      throw new Error('Variables de entorno de MongoDB no configuradas');
    }

    // Reemplazar <db_password> con el password real
    const connectionString = url.replace('<db_password>', password);

    await mongoose.connect(connectionString);
    console.log('✅ Conectado a MongoDB exitosamente');
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error);
    throw error;
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log('✅ Desconectado de MongoDB');
  } catch (error) {
    console.error('❌ Error al desconectar de MongoDB:', error);
    throw error;
  }
};

