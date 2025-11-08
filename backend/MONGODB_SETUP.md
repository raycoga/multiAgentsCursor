# 📚 Tutorial Detallado: Configuración de MongoDB para la Aplicación de Finanzas

Este tutorial te guiará paso a paso para configurar MongoDB y conectarlo con la aplicación de finanzas personales.

## 📋 Tabla de Contenidos

1. [Prerequisitos](#prerequisitos)
2. [Crear Cuenta en MongoDB Atlas](#crear-cuenta-en-mongodb-atlas)
3. [Crear un Cluster](#crear-un-cluster)
4. [Configurar Usuario y Contraseña](#configurar-usuario-y-contraseña)
5. [Configurar Acceso a la Red](#configurar-acceso-a-la-red)
6. [Obtener String de Conexión](#obtener-string-de-conexión)
7. [Configurar Variables de Entorno](#configurar-variables-de-entorno)
8. [Verificar Conexión](#verificar-conexión)
9. [Probar la Conexión (Opcional)](#8️⃣-probar-la-conexión-opcional)
10. [Entender MongoDB: Colecciones vs Tablas](#9️⃣-entender-mongodb-colecciones-vs-tablas)
11. [Ver tus Datos en MongoDB Atlas](#🔟-ver-tus-datos-en-mongodb-atlas)
12. [Borrar toda la Data de MongoDB](#🗑️-borrar-toda-la-data-de-mongodb)
13. [Solución de Problemas](#solución-de-problemas)

---

## 🔧 Prerequisitos

Antes de comenzar, asegúrate de tener:

- ✅ Una cuenta de correo electrónico válida
- ✅ Acceso a internet
- ✅ Node.js instalado (versión 16 o superior)
- ✅ El proyecto backend clonado o descargado

---

## 1️⃣ Crear Cuenta en MongoDB Atlas

### Paso 1.1: Registro

1. Ve a [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register)
2. Haz clic en **"Try Free"** o **"Get started free"**
3. Completa el formulario de registro:
   - **First Name**: Tu nombre
   - **Last Name**: Tu apellido
   - **Email**: Tu correo electrónico
   - **Password**: Crea una contraseña segura
4. Acepta los términos y condiciones
5. Haz clic en **"Create your Atlas account"**
6. Verifica tu correo electrónico si es necesario

### Paso 1.2: Seleccionar Tipo de Cuenta

1. Selecciona **"M0 FREE"** (tier gratuito)
2. Haz clic en **"Continue"**

---

## 2️⃣ Crear un Cluster

### Paso 2.1: Seleccionar Proveedor y Región

1. Una vez en el dashboard, verás la opción **"Build a Database"**
2. Selecciona **"M0 FREE"** (tier gratuito)
3. Selecciona un **Cloud Provider**:
   - **AWS** (recomendado)
   - **Google Cloud**
   - **Azure**
4. Selecciona una **Region** cercana a tu ubicación (ejemplo: `us-east-1`)
5. Haz clic en **"Create"**

### Paso 2.2: Nombrar el Cluster

1. Puedes dejar el nombre predeterminado o cambiarlo
2. El proceso de creación tomará aproximadamente **3-5 minutos**
3. Espera a que aparezca el mensaje **"Your cluster has been deployed"**

---

## 3️⃣ Configurar Usuario y Contraseña

### Paso 3.1: Crear Usuario de Base de Datos

1. En la pantalla de bienvenida, verás **"Create Database User"**
2. Elige un método de autenticación:
   - **Password** (más simple)
3. Completa los campos:
   - **Username**: `jcabrita` (o el que prefieras)
   - **Password**: Crea una contraseña segura (guárdala bien, la necesitarás)
   - **Confirm Password**: Repite la contraseña
4. Haz clic en **"Create Database User"**

⚠️ **IMPORTANTE**: Guarda esta contraseña en un lugar seguro. No podrás verla nuevamente.

---

## 4️⃣ Configurar Acceso a la Red

### Paso 4.1: Configurar IP Whitelist

1. En la siguiente pantalla verás **"Where would you like to connect from?"**
2. Selecciona **"My Local Environment"**
3. O haz clic en **"Add My Current IP Address"** para agregar tu IP actual
4. Para desarrollo, puedes seleccionar **"Allow Access from Anywhere"**:
   - Haz clic en **"Add IP Address"**
   - Selecciona **"Allow Access from Anywhere"**
   - Aparecerá `0.0.0.0/0` en la lista
   - Haz clic en **"Finish and Close"**

⚠️ **NOTA DE SEGURIDAD**: Permitir acceso desde cualquier IP (`0.0.0.0/0`) es solo para desarrollo. En producción, usa IPs específicas.

---

## 5️⃣ Obtener String de Conexión

### Paso 5.1: Acceder al String de Conexión

1. Una vez completado el setup, haz clic en **"Go to Databases"**
2. En la lista de clusters, verás tu cluster recién creado
3. Haz clic en el botón **"Connect"** de tu cluster

### Paso 5.2: Seleccionar Método de Conexión

1. Se abrirá un modal con opciones de conexión
2. Selecciona **"Connect your application"**
3. Selecciona **"Node.js"** como driver
4. Selecciona la versión **"5.5 or later"** (o la más reciente)

### Paso 5.3: Copiar el String de Conexión

Verás un string de conexión similar a:

```
mongodb+srv://jcabrita:<password>@testcluster.hbsifti.mongodb.net/?retryWrites=true&w=majority
```

**O si ya tienes uno proporcionado:**

```
mongodb+srv://jcabrita:<db_password>@testcluster.hbsifti.mongodb.net/?appName=TestCluster
```

📋 **Copia este string completo** (lo necesitarás en el siguiente paso)

---

## 6️⃣ Configurar Variables de Entorno

### Paso 6.1: Crear Archivo .env

1. Navega a la carpeta `backend` del proyecto
2. Crea un archivo llamado `.env` (sin extensión)
3. Si ya existe un archivo `.env.example`, puedes copiarlo:

   ```bash
   # En Windows PowerShell
   Copy-Item .env.example .env

   # O en Git Bash / Linux
   cp .env.example .env
   ```

### Paso 6.2: Configurar Variables

Abre el archivo `.env` y configura las siguientes variables:

```env
# MongoDB Configuration
MONGODB_USER=jcabrita
MONGODB_PASSWORD=tu_contraseña_aqui
MONGODB_URL=mongodb+srv://jcabrita:<db_password>@testcluster.hbsifti.mongodb.net/?appName=TestCluster

# Server Configuration
PORT=3000
NODE_ENV=development
```

**Reemplaza:**

- `tu_contraseña_aqui`: La contraseña que creaste en el Paso 3.1
- El string de conexión debe mantener el formato `<db_password>` en la URL (el código lo reemplazará automáticamente)

### Paso 6.3: Verificar el Archivo .env

Tu archivo `.env` debería verse así (con tus valores reales):

```env
MONGODB_USER=jcabrita
MONGODB_PASSWORD=MiPassword123!
MONGODB_URL=mongodb+srv://jcabrita:<db_password>@testcluster.hbsifti.mongodb.net/?appName=TestCluster
PORT=3000
NODE_ENV=development
```

⚠️ **IMPORTANTE**:

- El archivo `.env` contiene información sensible
- **NO** lo subas a Git (debe estar en `.gitignore`)
- **NO** compartas tu contraseña públicamente

---

## 7️⃣ Verificar Conexión

### Paso 7.1: Instalar Dependencias

1. Abre una terminal en la carpeta `backend`
2. Instala las dependencias:

```bash
npm install
```

### Paso 7.2: Iniciar el Servidor

```bash
npm run dev
```

### Paso 7.3: Verificar Mensajes

Deberías ver mensajes como:

```
✅ Conectado a MongoDB exitosamente
🚀 Servidor corriendo en http://localhost:3000
```

Si ves estos mensajes, **¡Felicidades! La conexión está funcionando correctamente.**

Si ves errores, consulta la sección [Solución de Problemas](#solución-de-problemas).

---

## 8️⃣ Probar la Conexión (Opcional)

### Paso 8.1: Probar Endpoint de Health

Abre tu navegador o usa curl:

```bash
curl http://localhost:3000/health
```

Deberías recibir:

```json
{
  "status": "OK",
  "message": "Servidor funcionando correctamente"
}
```

### Paso 8.2: Crear un Ingreso de Prueba

```bash
curl -X POST http://localhost:3000/api/ingresos \
  -H "Content-Type: application/json" \
  -d '{
    "monto": 1000,
    "motivo": "Salario de prueba",
    "fecha": "2024-01-15"
  }'
```

Si recibes una respuesta con el ingreso creado, **¡Todo está funcionando perfectamente!**

---

## 9️⃣ Entender MongoDB: Colecciones vs Tablas

### 🔍 ¿MongoDB tiene "Tablas"?

**No, MongoDB NO tiene "tablas"**. MongoDB es una base de datos **NoSQL** (No Relacional), que funciona de manera diferente a las bases de datos SQL tradicionales como MySQL o PostgreSQL.

### 📊 Comparación: SQL vs MongoDB

| Concepto SQL      | Equivalente en MongoDB     | Descripción                       |
| ----------------- | -------------------------- | --------------------------------- |
| **Base de Datos** | **Database**               | El contenedor principal           |
| **Tabla**         | **Colección (Collection)** | Donde se almacenan los documentos |
| **Fila/Registro** | **Documento (Document)**   | Un objeto JSON con datos          |
| **Columna**       | **Campo (Field)**          | Propiedades dentro del documento  |

### ✨ La Magia de MongoDB: Creación Automática

**¡La buena noticia es que NO necesitas crear nada manualmente!**

MongoDB crea automáticamente:

- ✅ **La base de datos** cuando guardas el primer documento
- ✅ **Las colecciones** cuando guardas el primer documento de ese tipo
- ✅ **Los índices** según la configuración de tus modelos

### 🎯 ¿Cómo Funciona en Este Proyecto?

En tu proyecto ya tienes definidos **2 modelos**:

1. **`Ingreso`** → Se guardará en la colección `ingresos` (Mongoose pluraliza automáticamente)
2. **`Egreso`** → Se guardará en la colección `egresos` (Mongoose pluraliza automáticamente)

**¿Cuándo se crean las colecciones?**

Las colecciones se crean **automáticamente** cuando:

1. Guardas el primer ingreso usando `POST /api/ingresos`
2. Guardas el primer egreso usando `POST /api/egresos`

**No necesitas hacer nada más.** Solo usa la aplicación y MongoDB creará todo por ti.

### 📝 Ejemplo Práctico

Cuando ejecutas este comando:

```bash
curl -X POST http://localhost:3000/api/ingresos \
  -H "Content-Type: application/json" \
  -d '{
    "monto": 1000,
    "motivo": "Salario",
    "fecha": "2024-01-15"
  }'
```

**Lo que sucede internamente:**

1. ✅ La aplicación se conecta a MongoDB (ya configurado)
2. ✅ Mongoose busca la colección `ingresos`
3. ✅ Si no existe, MongoDB la crea automáticamente
4. ✅ Guarda el documento en la colección
5. ✅ Retorna el documento guardado

**¡Todo esto sin que tú tengas que crear nada manualmente!**

### 🔍 Verificar que las Colecciones se Crearon

Si quieres verificar que las colecciones se han creado en MongoDB Atlas:

#### Opción 1: Desde MongoDB Atlas (Recomendado)

1. Ve a [MongoDB Atlas](https://cloud.mongodb.com/)
2. Inicia sesión en tu cuenta
3. Haz clic en **"Browse Collections"** (o "Collections" en el menú lateral)
4. Verás tu cluster y dentro verás:
   - Una base de datos (por defecto puede llamarse `test` o según tu configuración)
   - Dentro de ella, las colecciones:
     - `ingresos` (si has creado al menos un ingreso)
     - `egresos` (si has creado al menos un egreso)

#### Opción 2: Desde el Código (Opcional)

Puedes crear un endpoint temporal para verificar:

```typescript
// Solo para desarrollo - verificar colecciones
app.get("/api/collections", async (req, res) => {
  const db = mongoose.connection.db;
  const collections = await db.listCollections().toArray();
  res.json({ collections: collections.map((c) => c.name) });
});
```

### 📚 Estructura de los Modelos en tu Proyecto

**Modelo: Ingreso**

```typescript
{
  monto: number,        // Ej: 1000
  motivo: string,       // Ej: "Salario"
  fecha: Date,         // Ej: "2024-01-15"
  createdAt: Date,      // Se crea automáticamente
  updatedAt: Date       // Se actualiza automáticamente
}
```

**Modelo: Egreso**

```typescript
{
  monto: number,        // Ej: 500
  motivo: string,       // Ej: "Comida"
  fecha: Date,         // Ej: "2024-01-15"
  createdAt: Date,      // Se crea automáticamente
  updatedAt: Date       // Se actualiza automáticamente
}
```

### 🎓 Conceptos Clave de MongoDB

1. **No necesitas crear estructura previa**: MongoDB es "schema-less" (sin esquema fijo)
2. **Creación bajo demanda**: Todo se crea cuando lo necesitas
3. **Flexibilidad**: Puedes agregar campos nuevos sin modificar la estructura
4. **Mongoose como ORM**: Mongoose (la librería que usas) te ayuda a definir "schemas" para validación, pero MongoDB es flexible

### ✅ Resumen

- ❌ **NO necesitas crear "tablas"** (MongoDB usa colecciones)
- ❌ **NO necesitas crear las colecciones manualmente**
- ❌ **NO necesitas crear índices básicos** (MongoDB lo hace automáticamente)
- ✅ **Solo configura la conexión** (ya lo hiciste)
- ✅ **Usa la aplicación normalmente** (las colecciones se crean solas)
- ✅ **Verifica en MongoDB Atlas** si quieres ver las colecciones creadas

---

## 🔟 Ver tus Datos en MongoDB Atlas

### Paso 10.1: Acceder a Browse Collections

1. Ve a [MongoDB Atlas](https://cloud.mongodb.com/)
2. Inicia sesión
3. Selecciona tu proyecto
4. Haz clic en **"Browse Collections"** en el menú lateral izquierdo

### Paso 10.2: Ver la Base de Datos

1. Verás una lista de bases de datos
2. Por defecto, puede aparecer `test` o según tu configuración
3. Haz clic en la base de datos para ver sus colecciones

### Paso 10.3: Ver las Colecciones

Dentro de la base de datos verás:

- **`ingresos`**: Todos los ingresos que has creado
- **`egresos`**: Todos los egresos que has creado

### Paso 10.4: Ver los Documentos

1. Haz clic en una colección (ej: `ingresos`)
2. Verás todos los documentos guardados
3. Cada documento muestra:
   - `_id`: Identificador único (generado automáticamente)
   - `monto`: El monto del ingreso/egreso
   - `motivo`: El motivo
   - `fecha`: La fecha
   - `createdAt`: Fecha de creación
   - `updatedAt`: Fecha de última actualización

### 💡 Tip: Buscar Documentos

Puedes usar el buscador en MongoDB Atlas para filtrar documentos por cualquier campo.

---

## 🗑️ Borrar toda la Data de MongoDB

Si necesitas borrar toda la información de tu base de datos (por ejemplo, datos de prueba o inicialización), aquí tienes varias opciones:

### Opción 1: Desde MongoDB Atlas (Interfaz Web) - ⭐ Recomendado

#### Paso 1: Acceder a Browse Collections

1. Ve a [MongoDB Atlas](https://cloud.mongodb.com/)
2. Inicia sesión
3. Selecciona tu proyecto y cluster
4. Haz clic en **"Browse Collections"** en el menú lateral

#### Paso 2: Borrar Colecciones Individuales

**Para borrar una colección completa:**

1. Haz clic en la base de datos (ej: `test`)
2. Verás la lista de colecciones (`ingresos`, `egresos`, etc.)
3. Haz clic en el nombre de la colección que quieres borrar
4. Haz clic en el botón **"Delete Collection"** (ícono de papelera o botón "Delete")
5. Escribe el nombre de la colección para confirmar
6. Haz clic en **"Delete"**

**Para borrar documentos específicos:**

1. Haz clic en la colección
2. Selecciona los documentos que quieres borrar (checkbox)
3. Haz clic en **"Delete"** o presiona la tecla `Delete`
4. Confirma la acción

#### Paso 3: Borrar TODA la Base de Datos

Si quieres borrar **toda la base de datos** (todas las colecciones):

1. En "Browse Collections", verás la lista de bases de datos
2. Haz clic en el menú de tres puntos (⋯) junto al nombre de la base de datos
3. Selecciona **"Drop Database"** o **"Delete Database"**
4. Confirma escribiendo el nombre de la base de datos
5. Haz clic en **"Drop Database"**

⚠️ **ADVERTENCIA**: Esto borrará **TODA** la información de esa base de datos permanentemente.

### Opción 2: Desde el Compass (MongoDB GUI Desktop)

Si tienes MongoDB Compass instalado:

1. Conéctate a tu cluster usando el string de conexión
2. Selecciona la base de datos
3. Clic derecho en la colección → **"Drop Collection"**
4. O clic derecho en la base de datos → **"Drop Database"**

### Opción 3: Desde el Código (Script Automático) - ✅ Ya configurado

El proyecto ya incluye un script para limpiar la base de datos automáticamente.

**El script está en: `backend/scripts/clear-database.ts`**

**Cómo usarlo:**

1. Abre una terminal en la carpeta `backend`
2. Ejecuta el comando:

```bash
# Si usas npm
npm run clear:db

# Si usas yarn (recomendado para este proyecto)
yarn clear:db
```

**Qué hace el script:**

- ✅ Se conecta a MongoDB usando tus variables de entorno
- ✅ Borra todos los documentos de la colección `ingresos`
- ✅ Borra todos los documentos de la colección `egresos`
- ✅ Muestra cuántos documentos se eliminaron
- ✅ Se desconecta de MongoDB

**Ejemplo de salida:**

```
🔌 Conectando a MongoDB...
✅ Conectado a MongoDB exitosamente
🗑️  Borrando datos...
✅ Eliminados 15 ingresos
✅ Eliminados 8 egresos
✅ Base de datos limpiada exitosamente
✅ Desconectado de MongoDB
```

⚠️ **IMPORTANTE**: Este script borra **TODOS** los documentos de las colecciones. Las colecciones se mantienen, pero quedan vacías.

### Opción 4: Borrar Colecciones desde la Terminal (mongosh)

Si tienes `mongosh` instalado:

```bash
# Conectarte al cluster
mongosh "mongodb+srv://usuario:password@cluster.mongodb.net"

# Seleccionar la base de datos
use test

# Borrar colecciones
db.ingresos.drop()
db.egresos.drop()

# O borrar toda la base de datos
db.dropDatabase()
```

### ✅ Resumen de Opciones

| Método                | Facilidad  | Control    | Recomendado para   |
| --------------------- | ---------- | ---------- | ------------------ |
| **MongoDB Atlas Web** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐   | Principiantes      |
| **MongoDB Compass**   | ⭐⭐⭐⭐   | ⭐⭐⭐⭐   | Visualización      |
| **Script TypeScript** | ⭐⭐⭐     | ⭐⭐⭐⭐⭐ | Automatización     |
| **mongosh Terminal**  | ⭐⭐       | ⭐⭐⭐⭐⭐ | Usuarios avanzados |

### 🎯 Recomendación

**Para empezar limpio:**

1. Usa **MongoDB Atlas Web** (Opción 1)
2. Borra las colecciones individuales o la base de datos completa
3. La próxima vez que uses la aplicación, se crearán las colecciones vacías automáticamente

**Para automatización:**

- Crea el script de TypeScript (Opción 3) si necesitas limpiar datos frecuentemente

---

## 🔧 Solución de Problemas

### Problema 1: "Error al conectar a MongoDB"

**Causas posibles:**

- Variables de entorno no configuradas correctamente
- Contraseña incorrecta
- IP no está en la whitelist

**Soluciones:**

1. Verifica que el archivo `.env` existe y tiene las variables correctas
2. Verifica que la contraseña es correcta (sin espacios al inicio/final)
3. Ve a MongoDB Atlas → Network Access → Verifica que tu IP está permitida
4. Verifica que el usuario de la base de datos existe y tiene permisos

### Problema 2: "Variables de entorno de MongoDB no configuradas"

**Solución:**

1. Verifica que el archivo `.env` está en la carpeta `backend`
2. Verifica que las variables se llaman exactamente:
   - `MONGODB_USER`
   - `MONGODB_PASSWORD`
   - `MONGODB_URL`
3. Reinicia el servidor después de modificar `.env`

### Problema 3: "Authentication failed"

**Causas posibles:**

- Usuario o contraseña incorrectos
- Usuario no tiene permisos

**Soluciones:**

1. Ve a MongoDB Atlas → Database Access
2. Verifica que el usuario existe
3. Si es necesario, crea un nuevo usuario y actualiza las variables de entorno
4. Asegúrate de que el usuario tiene rol "Atlas admin" o permisos de lectura/escritura

### Problema 4: "Connection timeout"

**Causas posibles:**

- IP no está en la whitelist
- Firewall bloqueando la conexión

**Soluciones:**

1. Ve a MongoDB Atlas → Network Access
2. Agrega tu IP actual o usa `0.0.0.0/0` para desarrollo
3. Espera unos minutos después de agregar la IP
4. Verifica que no hay firewall bloqueando conexiones salientes en el puerto 27017

### Problema 5: Error "MongooseServerSelectionError"

**Solución:**

1. Verifica que el cluster está activo en MongoDB Atlas
2. Verifica que la URL de conexión es correcta
3. Intenta regenerar el string de conexión desde MongoDB Atlas

---

## 📝 Resumen de Pasos

1. ✅ Crear cuenta en MongoDB Atlas
2. ✅ Crear cluster M0 FREE
3. ✅ Crear usuario de base de datos (guardar contraseña)
4. ✅ Configurar acceso de red (IP whitelist)
5. ✅ Obtener string de conexión
6. ✅ Crear archivo `.env` con variables
7. ✅ Instalar dependencias (`npm install`)
8. ✅ Iniciar servidor (`npm run dev`)
9. ✅ Verificar conexión exitosa
10. ✅ **¡Entender que NO necesitas crear tablas/colecciones manualmente!**
11. ✅ Usar la aplicación normalmente (las colecciones se crean automáticamente)
12. ✅ Verificar datos en MongoDB Atlas cuando quieras

---

## 🎉 ¡Listo!

Si has seguido todos los pasos y ves el mensaje de conexión exitosa, **¡tu MongoDB está configurado correctamente!**

Ahora puedes:

- Crear ingresos y egresos
- Ver totales
- Usar todas las funcionalidades de la aplicación

**¿Necesitas ayuda adicional?** Revisa los logs del servidor para más detalles sobre cualquier error.

---

## 📚 Recursos Adicionales

- [Documentación oficial de MongoDB Atlas](https://docs.atlas.mongodb.com/)
- [Guía de conexión de MongoDB](https://docs.mongodb.com/guides/cloud/connectionstring/)
- [Mongoose Documentation](https://mongoosejs.com/docs/)
