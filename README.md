# 📋 Lista de Tareas Pendientes - Multi-Agentes

Aplicación completa de To-Do List desarrollada con **Node.js/Express** (Backend) y **React** (Frontend), ambos con **TypeScript**, **TDD** y **CSS** para estilos.

## 🏗️ Arquitectura del Proyecto

```
multiAgentsCursor/
├── backend/                 # API REST con Node.js + Express + TypeScript
│   ├── server.ts           # Servidor principal
│   ├── server.test.ts      # Pruebas unitarias (TDD)
│   ├── package.json        # Dependencias del backend
│   ├── tsconfig.json       # Configuración TypeScript
│   └── jest.config.js      # Configuración Jest
├── frontend/               # Aplicación React + TypeScript
│   ├── src/
│   │   ├── App.tsx         # Componente principal
│   │   ├── App.test.tsx    # Pruebas unitarias (TDD)
│   │   ├── App.css         # Estilos del componente
│   │   ├── index.tsx       # Punto de entrada
│   │   └── index.css       # Estilos globales
│   ├── public/
│   │   └── index.html      # HTML base
│   └── package.json        # Dependencias del frontend
└── cursor/agents/          # Definiciones de roles
    ├── orquestador.md      # Orquestador principal
    ├── pm.md               # Product Manager
    ├── backend.md          # Backend Developer
    └── frontend.md         # Frontend Developer
```

## 🚀 Instalación y Ejecución

### Backend (Puerto 3000)

```bash
# Navegar al directorio backend
cd backend

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar pruebas
npm test

# Compilar y ejecutar en producción
npm run build
npm start
```

### Frontend (Puerto 3001)

```bash
# Navegar al directorio frontend
cd frontend

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm start

# Ejecutar pruebas
npm test

# Compilar para producción
npm run build
```

## 📋 Funcionalidades Implementadas

### ✅ Requerimientos Funcionales (RF)

- **RF-001: Crear Tarea** - Crear nuevas tareas
- **RF-002: Listar Tareas** - Visualizar todas las tareas
- **RF-003: Marcar Completada** - Toggle entre pendiente/completada
- **RF-004: Eliminar Tarea** - Eliminar tareas con confirmación

### 🔧 Características Técnicas

**Backend:**

- ✅ API REST con 4 endpoints CRUD
- ✅ Validación de entrada robusta
- ✅ Manejo de errores HTTP
- ✅ Tipado estricto con TypeScript
- ✅ Pruebas unitarias con Jest + Supertest
- ✅ TDD (Test-Driven Development)

**Frontend:**

- ✅ Componente React funcional
- ✅ Estados de carga y error
- ✅ Diseño responsivo y moderno
- ✅ Integración completa con API
- ✅ Pruebas unitarias con React Testing Library
- ✅ TDD (Test-Driven Development)

## 🧪 Testing

### Backend

```bash
cd backend
npm test              # Ejecutar todas las pruebas
npm run test:watch     # Modo watch
```

### Frontend

```bash
cd frontend
npm test              # Ejecutar todas las pruebas
```

## 📊 Estructura de Datos

```typescript
interface Todo {
  id: string; // UUID único
  title: string; // Título (máx 100 caracteres)
  completed: boolean; // Estado (pendiente/completada)
  createdAt: string; // Timestamp de creación
  updatedAt: string; // Timestamp de actualización
}
```

## 🔗 Endpoints de la API

| Método   | Endpoint         | Descripción              |
| -------- | ---------------- | ------------------------ |
| `POST`   | `/api/todos`     | Crear nueva tarea        |
| `GET`    | `/api/todos`     | Obtener todas las tareas |
| `PUT`    | `/api/todos/:id` | Toggle estado de tarea   |
| `DELETE` | `/api/todos/:id` | Eliminar tarea           |
| `GET`    | `/health`        | Health check             |

## 🎨 Diseño y UX

- **Diseño moderno** con gradientes y sombras
- **Responsive** para móviles y desktop
- **Estados visuales** claros (carga, error, vacío)
- **Interacciones intuitivas** con confirmaciones
- **Estadísticas** en tiempo real

## 🛠️ Tecnologías Utilizadas

**Backend:**

- Node.js + Express
- TypeScript
- Jest + Supertest
- UUID

**Frontend:**

- React 18
- TypeScript
- React Testing Library
- CSS3 (Gradientes, Flexbox, Grid)

## 📝 Desarrollo con Multi-Agentes

Este proyecto fue desarrollado siguiendo el patrón de **Multi-Agentes** donde cada agente tiene un rol específico:

1. **Product Manager** - Definición de requisitos
2. **Backend Developer** - API REST con TDD
3. **Frontend Developer** - Interfaz React con TDD

Cada agente siguió su rol específico definido en los archivos `cursor/agents/` y generó código funcional y probado.
