# 💰 Aplicación de Finanzas Personales

Aplicación completa desarrollada con **Multi-Agentes** para gestionar ingresos y egresos personales, con almacenamiento persistente en MongoDB.

## 🏗️ Arquitectura del Proyecto

```
multiAgentsCursor/
├── backend/                 # API REST con Node.js + Express + TypeScript + MongoDB
│   ├── src/
│   │   ├── models/          # Modelos de MongoDB (Ingreso, Egreso)
│   │   ├── controllers/     # Controladores de endpoints
│   │   ├── routes/          # Rutas de la API
│   │   ├── config/          # Configuración de base de datos
│   │   ├── __tests__/       # Pruebas unitarias
│   │   └── server.ts        # Servidor principal
│   ├── scripts/             # Scripts de utilidad
│   ├── MONGODB_SETUP.md     # Tutorial detallado de configuración MongoDB
│   ├── package.json
│   ├── tsconfig.json
│   └── jest.config.js
├── frontend/                # SPA con Vite + React + TypeScript
│   ├── src/
│   │   ├── components/      # Componentes React
│   │   ├── services/        # Servicios de API
│   │   ├── types/           # Tipos TypeScript
│   │   ├── test/            # Configuración de tests
│   │   ├── App.tsx          # Componente principal
│   │   └── main.tsx         # Punto de entrada
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── cursor/agents/           # Definiciones de roles de agentes
│   ├── orquestador.md       # Orquestador principal
│   ├── pm.md                # Product Manager
│   ├── backend.md           # Backend Developer
│   └── frontend.md          # Frontend Developer
├── LEGACY/                  # Documentación y trazabilidad de cambios
│   ├── changelogs/          # Changelogs individuales por cambio
│   └── INDEX.md             # Índice de todos los cambios
├── .gitignore               # Configuración de Git
├── .cursorrules             # Reglas de desarrollo para Cursor
└── README.md                # Este archivo
```

## 🚀 Instalación y Ejecución

### Prerequisitos

- Node.js 16 o superior
- Yarn (gestor de paquetes utilizado en el proyecto)
- Cuenta de MongoDB Atlas (ver tutorial en `backend/MONGODB_SETUP.md`)

### Backend

1. **Navegar al directorio backend**:

   ```bash
   cd backend
   ```

2. **Instalar dependencias**:

   ```bash
   yarn install
   ```

3. **Configurar MongoDB**:

   - Sigue el tutorial detallado en `backend/MONGODB_SETUP.md`
   - Crea un archivo `.env` en la raíz del proyecto `backend/` con las variables de entorno:
     ```env
     MONGODB_USER=tu_usuario
     MONGODB_PASSWORD=tu_contraseña
     MONGODB_URL=mongodb+srv://<usuario>:<contraseña>@cluster.mongodb.net/?appName=AppName
     PORT=3000
     NODE_ENV=development
     ```

4. **Ejecutar en modo desarrollo**:

   ```bash
   yarn dev
   ```

5. **Ejecutar pruebas**:

   ```bash
   yarn test
   ```

6. **Compilar para producción**:

   ```bash
   yarn build
   yarn start
   ```

El servidor estará disponible en `http://localhost:3000`

### Frontend

1. **Navegar al directorio frontend**:

   ```bash
   cd frontend
   ```

2. **Instalar dependencias**:

   ```bash
   yarn install
   ```

3. **Configurar variables de entorno** (opcional):

   - Crea un archivo `.env` si necesitas cambiar la URL de la API:
     ```env
     VITE_API_URL=http://localhost:3000
     ```

4. **Ejecutar en modo desarrollo**:

   ```bash
   yarn dev
   ```

5. **Ejecutar pruebas**:

   ```bash
   yarn test              # Ejecutar todas las pruebas
   yarn test:ui           # Con interfaz visual
   yarn test:coverage     # Con cobertura
   ```

6. **Compilar para producción**:

   ```bash
   yarn build
   yarn preview          # Previsualizar build de producción
   ```

La aplicación estará disponible en `http://localhost:5173`

## 📋 Funcionalidades

### ✅ Requerimientos Funcionales Implementados

- **RF-1: Administrar Ingresos**

  - ✅ Crear ingreso (monto, motivo, fecha)
  - ✅ Listar todos los ingresos
  - ✅ Editar ingreso existente
  - ✅ Eliminar ingreso

- **RF-2: Administrar Egresos**

  - ✅ Crear egreso (monto, motivo, fecha)
  - ✅ Listar todos los egresos
  - ✅ Editar egreso existente
  - ✅ Eliminar egreso

- **RF-3: Visualización de Totales**

  - ✅ Total de ingresos
  - ✅ Total de egresos
  - ✅ Balance (ingresos - egresos)
  - ✅ Contador de registros
  - ✅ Filtrado por rango de fechas

- **RF-4: Gestión de Datos**
  - ✅ Almacenamiento persistente en MongoDB
  - ✅ Colecciones separadas: `ingresos` y `egresos`
  - ✅ Validación de datos
  - ✅ Estados de carga y notificaciones Toast

## 🔧 Características Técnicas

### Backend

- ✅ API REST con Express y TypeScript
- ✅ MongoDB con Mongoose
- ✅ Validación de datos
- ✅ Manejo de errores HTTP
- ✅ Pruebas unitarias con Jest
- ✅ TDD (Test-Driven Development)
- ✅ Variables de entorno para configuración
- ✅ Tutorial detallado de configuración MongoDB
- ✅ CORS configurado

### Frontend

- ✅ SPA con Vite + React + TypeScript
- ✅ Componentes funcionales con hooks
- ✅ Estados de carga y notificaciones Toast
- ✅ Diseño responsive y moderno
- ✅ Integración completa con API
- ✅ Pruebas unitarias con Vitest
- ✅ TDD (Test-Driven Development)
- ✅ Manejo de errores y feedback visual
- ✅ Filtrado de transacciones por fecha

## 📊 Estructura de Datos

### Ingreso

```typescript
{
  _id: string;
  monto: number;
  motivo: string;
  fecha: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

### Egreso

```typescript
{
  _id: string;
  monto: number;
  motivo: string;
  fecha: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

## 🔗 Endpoints de la API

| Método   | Endpoint            | Descripción                |
| -------- | ------------------- | -------------------------- |
| `POST`   | `/api/ingresos`     | Crear nuevo ingreso        |
| `GET`    | `/api/ingresos`     | Obtener todos los ingresos |
| `GET`    | `/api/ingresos/:id` | Obtener ingreso por ID     |
| `PUT`    | `/api/ingresos/:id` | Actualizar ingreso         |
| `DELETE` | `/api/ingresos/:id` | Eliminar ingreso           |
| `POST`   | `/api/egresos`      | Crear nuevo egreso         |
| `GET`    | `/api/egresos`      | Obtener todos los egresos  |
| `GET`    | `/api/egresos/:id`  | Obtener egreso por ID      |
| `PUT`    | `/api/egresos/:id`  | Actualizar egreso          |
| `DELETE` | `/api/egresos/:id`  | Eliminar egreso            |
| `GET`    | `/api/totales`      | Obtener totales y balance  |
| `GET`    | `/health`           | Health check               |

## 🎨 Diseño y UX

- **Diseño moderno** con gradientes y sombras
- **Responsive** para móviles y desktop
- **Colores temáticos**:
  - Ingresos: Verde (#10b981)
  - Egresos: Rojo (#ef4444)
- **Estados visuales** claros (carga, error, éxito)
- **Notificaciones Toast** para feedback inmediato
- **Animaciones suaves** en transiciones
- **Filtrado por fecha** con componente DateFilter

## 🧪 Testing

### Backend

```bash
cd backend
yarn test              # Ejecutar todas las pruebas
yarn test:coverage     # Con cobertura
```

### Frontend

```bash
cd frontend
yarn test              # Ejecutar todas las pruebas
yarn test:ui           # Con interfaz visual
yarn test:coverage     # Con cobertura
```

## 📝 Desarrollo con Multi-Agentes

Este proyecto fue desarrollado siguiendo el patrón de **Multi-Agentes** donde cada agente trabajó de forma autónoma y coordinada:

1. **PM Agent** - Definición de requisitos y estructura de datos
2. **Backend Agent** - API REST con MongoDB y TDD
3. **Frontend Agent** - Interfaz React con TDD y UX moderna
4. **Orquestador** - Coordinación y gestión del flujo de trabajo

Cada agente siguió su rol específico definido en `cursor/agents/` y generó código funcional y probado.

## 📚 Documentación Adicional

- **Tutorial MongoDB**: `backend/MONGODB_SETUP.md` - Guía paso a paso para configurar MongoDB Atlas
- **Contexto Compartido**: `contexto-compartido.md` - Documentación del proceso de desarrollo
- **Agentes**: `cursor/agents/` - Definiciones de roles de cada agente
- **Changelogs**: `LEGACY/changelogs/` - Historial detallado de todos los cambios
- **Índice de Cambios**: `LEGACY/INDEX.md` - Vista general de todos los cambios realizados

## 🛠️ Tecnologías Utilizadas

**Backend:**

- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- Jest + Supertest
- dotenv
- CORS

**Frontend:**

- React 18
- TypeScript
- Vite
- Axios
- Vitest + React Testing Library
- CSS3

## 🔒 Configuración de Git

El proyecto incluye un archivo `.gitignore` completo que excluye:

- Dependencias (`node_modules/`)
- Archivos de build (`dist/`, `build/`)
- Variables de entorno (`.env*`)
- Archivos de testing y coverage
- Archivos de sistema operativo (Windows, macOS, Linux)
- Archivos de IDEs (Cursor, VS Code, IntelliJ, etc.)
- Logs y archivos temporales

**Nota**: El directorio `LEGACY/` se mantiene en el repositorio ya que contiene documentación importante del proyecto.

## 📝 Notas

- La aplicación es **solo personal** (sin autenticación)
- Los datos se almacenan en **MongoDB Atlas** (cloud)
- El tutorial de MongoDB incluye solución de problemas comunes
- Todas las funcionalidades están probadas con TDD
- El proyecto utiliza **Yarn** como gestor de paquetes
- Todos los cambios están documentados en `LEGACY/`

---

**¡Listo para usar!** Configura MongoDB siguiendo el tutorial y comienza a gestionar tus finanzas personales.
