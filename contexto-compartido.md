# Contexto Compartido del Proyecto: Aplicación de Finanzas Personales

## 📋 Información del Proyecto

**Tipo de Aplicación**: SPA (Single Page Application)
**Stack Tecnológico**:

- Frontend: Vite + React + TypeScript
- Backend: Node.js + Express + TypeScript
- Base de Datos: MongoDB
- Conexión MongoDB: `mongodb+srv://jcabrita:<db_password>@testcluster.hbsifti.mongodb.net/?appName=TestCluster`

**Características**:

- Solo personal (sin autenticación)
- Variables de entorno para configuración MongoDB
- Tutorial detallado de configuración MongoDB requerido

## Requisitos (PM Agent)

### Requerimientos Funcionales

1. **RF-1: Administrar Ingresos**

   - Crear ingreso (monto, motivo, fecha)
   - Listar todos los ingresos
   - Editar ingreso existente
   - Eliminar ingreso

2. **RF-2: Administrar Egresos**

   - Crear egreso (monto, motivo, fecha)
   - Listar todos los egresos
   - Editar egreso existente
   - Eliminar egreso

3. **RF-3: Visualización de Totales**

   - Mostrar total de ingresos
   - Mostrar total de egresos
   - Mostrar balance (ingresos - egresos)

4. **RF-4: Gestión de Datos**
   - Almacenamiento persistente en MongoDB
   - Colecciones separadas: `ingresos` y `egresos`
   - Validación de datos antes de guardar

### Estructura de Datos

#### Modelo: Ingreso

```json
{
  "_id": "ObjectId (generado por MongoDB)",
  "monto": "number (requerido, > 0)",
  "motivo": "string (requerido, min 1 caracter)",
  "fecha": "Date (requerido)",
  "createdAt": "Date (generado automáticamente)",
  "updatedAt": "Date (actualizado automáticamente)"
}
```

#### Modelo: Egreso

```json
{
  "_id": "ObjectId (generado por MongoDB)",
  "monto": "number (requerido, > 0)",
  "motivo": "string (requerido, min 1 caracter)",
  "fecha": "Date (requerido)",
  "createdAt": "Date (generado automáticamente)",
  "updatedAt": "Date (actualizado automáticamente)"
}
```

### Priorización

**MVP (Versión 1.0)**:

- ✅ RF-1: Administrar Ingresos (CRUD completo)
- ✅ RF-2: Administrar Egresos (CRUD completo)
- ✅ RF-3: Visualización de Totales
- ✅ RF-4: Gestión de Datos con MongoDB

**Versión 2.0 (En Desarrollo)**:

- ✅ **RF-5: Filtrado por Rango de Fechas**
  - Filtro único que aplica a ingresos, egresos y totales
  - Rango de fechas: fechaDesde - fechaHasta
  - Sin filtro activo muestra todos los registros
  - Los totales se calculan solo con los registros del rango seleccionado

**Futuras Iteraciones (V3+)**:

- Gráficos de gastos/ingresos
- Categorías personalizadas
- Exportación de datos (CSV, PDF)
- Dashboard con métricas avanzadas

### Notas Técnicas

- **Base de Datos**: MongoDB

  - Colección: `ingresos`
  - Colección: `egresos`
  - Conexión mediante variables de entorno
  - Tutorial detallado de configuración requerido

- **Validaciones**:

  - Monto debe ser número positivo
  - Motivo no puede estar vacío
  - Fecha debe ser válida

- **Interfaz de Usuario**:
  - Formularios para crear/editar ingresos y egresos
  - Lista de transacciones con opciones de editar/eliminar
  - Panel de resumen con totales
  - Estados de carga y notificaciones

## Estructura de API (Backend Agent)

### Endpoints Disponibles

#### Ingresos

- **POST** `/api/ingresos` - Crear un nuevo ingreso
- **GET** `/api/ingresos` - Obtener todos los ingresos (ordenados por fecha descendente)
  - Query params opcionales: `fechaDesde` (ISO date string), `fechaHasta` (ISO date string)
  - Ejemplo: `/api/ingresos?fechaDesde=2024-01-01&fechaHasta=2024-01-31`
- **GET** `/api/ingresos/:id` - Obtener un ingreso por ID
- **PUT** `/api/ingresos/:id` - Actualizar un ingreso existente
- **DELETE** `/api/ingresos/:id` - Eliminar un ingreso

#### Egresos

- **POST** `/api/egresos` - Crear un nuevo egreso
- **GET** `/api/egresos` - Obtener todos los egresos (ordenados por fecha descendente)
  - Query params opcionales: `fechaDesde` (ISO date string), `fechaHasta` (ISO date string)
  - Ejemplo: `/api/egresos?fechaDesde=2024-01-01&fechaHasta=2024-01-31`
- **GET** `/api/egresos/:id` - Obtener un egreso por ID
- **PUT** `/api/egresos/:id` - Actualizar un egreso existente
- **DELETE** `/api/egresos/:id` - Eliminar un egreso

#### Totales

- **GET** `/api/totales` - Obtener totales y balance
  - Query params opcionales: `fechaDesde` (ISO date string), `fechaHasta` (ISO date string)
  - Ejemplo: `/api/totales?fechaDesde=2024-01-01&fechaHasta=2024-01-31`
  - Calcula totales solo para registros dentro del rango de fechas

#### Health Check

- **GET** `/health` - Verificar estado del servidor

### Ejemplos de Request/Response

#### POST /api/ingresos

```json
Request:
{
  "monto": 1000,
  "motivo": "Salario",
  "fecha": "2024-01-15"
}

Response (201):
{
  "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
  "monto": 1000,
  "motivo": "Salario",
  "fecha": "2024-01-15T00:00:00.000Z",
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

#### GET /api/ingresos

```json
Response (200):
[
  {
    "_id": "65a1b2c3d4e5f6g7h8i9j0k1",
    "monto": 1000,
    "motivo": "Salario",
    "fecha": "2024-01-15T00:00:00.000Z",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
]
```

#### POST /api/egresos

```json
Request:
{
  "monto": 500,
  "motivo": "Comida",
  "fecha": "2024-01-15"
}

Response (201):
{
  "_id": "65a1b2c3d4e5f6g7h8i9j0k2",
  "monto": 500,
  "motivo": "Comida",
  "fecha": "2024-01-15T00:00:00.000Z",
  "createdAt": "2024-01-15T10:35:00.000Z",
  "updatedAt": "2024-01-15T10:35:00.000Z"
}
```

#### GET /api/totales

```json
Response (200):
{
  "totalIngresos": 1000,
  "totalEgresos": 500,
  "balance": 500,
  "cantidadIngresos": 1,
  "cantidadEgresos": 1
}
```

### Validaciones

- **Monto**: Debe ser un número mayor a 0
- **Motivo**: String requerido, mínimo 1 carácter (sin espacios al inicio/final)
- **Fecha**: Debe ser una fecha válida

### Códigos de Estado HTTP

- `200` - OK (GET, PUT exitosos)
- `201` - Created (POST exitoso)
- `400` - Bad Request (validación fallida)
- `404` - Not Found (recurso no encontrado)
- `500` - Internal Server Error (error del servidor)

### Configuración del Servidor

- **Puerto**: 3000 (configurable mediante variable de entorno PORT)
- **Base URL**: `http://localhost:3000`
- **CORS**: Habilitado para todas las rutas
- **Base de Datos**: MongoDB (colecciones: `ingresos` y `egresos`)

### Tutorial de Configuración MongoDB

Un tutorial detallado paso a paso está disponible en `backend/MONGODB_SETUP.md` que incluye:

- Creación de cuenta en MongoDB Atlas
- Configuración de cluster
- Configuración de usuario y contraseña
- Configuración de acceso de red
- Configuración de variables de entorno
- Solución de problemas comunes

## Componentes UI (Frontend Agent)

### Componentes Creados

#### Componentes Principales

- **App.tsx** - Componente principal de la aplicación
- **TotalesCard.tsx** - Tarjeta de resumen con totales, balance y estadísticas
- **IngresoForm.tsx** - Formulario para crear/editar ingresos
- **EgresoForm.tsx** - Formulario para crear/editar egresos
- **TransaccionList.tsx** - Lista de transacciones (ingresos/egresos) con acciones

#### Componentes de UI/UX

- **Loading.tsx** - Componente de carga con spinner
- **Toast.tsx** - Sistema de notificaciones (success, error, info)
- **DateFilter.tsx** - Componente para filtrar por rango de fechas (fechaDesde - fechaHasta)

### Funcionalidades Implementadas

#### Gestión de Ingresos

- ✅ Crear nuevo ingreso (monto, motivo, fecha)
- ✅ Listar todos los ingresos
- ✅ Editar ingreso existente
- ✅ Eliminar ingreso (con confirmación)
- ✅ Validación de formularios

#### Gestión de Egresos

- ✅ Crear nuevo egreso (monto, motivo, fecha)
- ✅ Listar todos los egresos
- ✅ Editar egreso existente
- ✅ Eliminar egreso (con confirmación)
- ✅ Validación de formularios

#### Visualización de Totales

- ✅ Panel de resumen financiero
- ✅ Total de ingresos
- ✅ Total de egresos
- ✅ Balance (ingresos - egresos)
- ✅ Contador de registros
- ✅ Indicadores visuales (positivo/negativo)
- ✅ Totales filtrados por rango de fechas

#### Filtrado de Fechas

- ✅ Componente DateFilter con selector de rango (fechaDesde - fechaHasta)
- ✅ Aplicación de filtro a ingresos, egresos y totales simultáneamente
- ✅ Sin filtro activo muestra todos los registros
- ✅ Actualización automática de datos al cambiar el filtro

#### Estados y Notificaciones

- ✅ Estados de carga durante operaciones
- ✅ Notificaciones Toast para éxito/error
- ✅ Manejo de errores de API
- ✅ Feedback visual en todas las acciones

### Integración con API

- **Servicio API** (`services/api.ts`):
  - `ingresosService` - Todas las operaciones CRUD de ingresos
  - `egresosService` - Todas las operaciones CRUD de egresos
  - `totalesService` - Obtención de totales y balance
  - Base URL configurable mediante variable de entorno `VITE_API_URL`

### Estilos y Diseño

- **Diseño moderno** con gradientes y sombras
- **Responsive** para móviles y desktop
- **Colores temáticos**:
  - Ingresos: Verde (#10b981)
  - Egresos: Rojo (#ef4444)
  - Balance positivo/negativo con indicadores visuales
- **Animaciones suaves** en transiciones
- **UX optimizada** con feedback visual inmediato

### Testing

- **Pruebas unitarias** con Vitest y React Testing Library
- **Tests de componentes** principales
- **Mocks de servicios** API para testing aislado

### Configuración

- **Vite** como bundler y dev server
- **Proxy** configurado para API en desarrollo
- **TypeScript** con tipado estricto
- **Variables de entorno**:
  - `VITE_API_URL` - URL base de la API (default: http://localhost:3000)

## Estado del Proyecto

- PM: Completado ✅
- Backend: Completado ✅ (Filtrado de fechas implementado)
- Frontend: Completado ✅ (Componente DateFilter implementado)

## Notas de Coordinación

- MongoDB requiere configuración inicial (tutorial debe ser creado por Backend Agent)
- Variables de entorno necesarias: MONGODB_USER, MONGODB_PASSWORD, MONGODB_URL
- Backend debe esperar requisitos de PM antes de comenzar implementación
- Frontend debe esperar estructura de API de Backend antes de integrar
