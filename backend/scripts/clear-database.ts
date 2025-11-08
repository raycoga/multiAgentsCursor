import dotenv from "dotenv";
import { connectDatabase, disconnectDatabase } from "../src/config/database";
import Ingreso from "../src/models/Ingreso";
import Egreso from "../src/models/Egreso";

// Cargar variables de entorno
dotenv.config();

const clearDatabase = async (): Promise<void> => {
  try {
    console.log("🔌 Conectando a MongoDB...");
    await connectDatabase();

    console.log("🗑️  Borrando datos...");

    // Borrar todas las colecciones
    const ingresosResult = await Ingreso.deleteMany({});
    const egresosResult = await Egreso.deleteMany({});

    console.log(`✅ Eliminados ${ingresosResult.deletedCount} ingresos`);
    console.log(`✅ Eliminados ${egresosResult.deletedCount} egresos`);
    console.log("✅ Base de datos limpiada exitosamente");
  } catch (error) {
    console.error("❌ Error al limpiar la base de datos:", error);
    process.exit(1);
  } finally {
    await disconnectDatabase();
    process.exit(0);
  }
};

// Ejecutar el script
clearDatabase();

