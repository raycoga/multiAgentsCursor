# Vitest Test Maker

Genera pruebas completas con Vitest para componentes React, incluyendo pruebas para variables importadas, hooks asincrónicos, y funcionalidades complejas.

## Objetivo Principal

Crear pruebas unitarias y de integración robustas que cubran:

- Renderizado del componente
- Props y estados
- Hooks personalizados y asincrónicos
- Eventos y interacciones del usuario
- Funciones helper internas
- Manejo de errores y estados de carga
- Integración con dependencias externas

## Instrucciones Detalladas

### 1. Análisis del Componente

- Identifica todas las props, interfaces y tipos
- Detecta hooks personalizados y sus dependencias
- Revisa funciones asincrónicas y llamadas a API
- Identifica funciones helper internas
- Analiza el manejo de estados (loading, error, success)

### 2. Configuración de Pruebas

- Configura mocks para dependencias externas
- Mockea hooks personalizados con diferentes estados
- Simula respuestas de API (éxito, error, loading)
- Configura el entorno de testing con providers necesarios

### 3. Casos de Prueba Obligatorios

- **Renderizado básico**: Componente se renderiza sin errores
- **Props**: Diferentes combinaciones de props
- **Estados de carga**: Loading, error, success
- **Interacciones**: Clicks, cambios de estado, eventos
- **Funciones helper**: Lógica interna del componente
- **Hooks asincrónicos**: Diferentes estados de respuesta
- **Accesibilidad**: Roles, labels, navegación por teclado

### 4. Estructura de Archivo de Prueba

```typescript
// Imports necesarios
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

// Componente a probar
import { ComponentName } from "./path/to/component";

// Mocks
vi.mock("path/to/hook", () => ({
  useHookName: vi.fn()
}));

// Datos de prueba
const mockData = {
  /* datos mock */
};

// Suite de pruebas
describe("ComponentName", () => {
  beforeEach(() => {
    // Setup antes de cada prueba
  });

  afterEach(() => {
    // Cleanup después de cada prueba
  });

  // Casos de prueba...
});
```

## Variables e Inputs Esperados

- **Componente seleccionado**: El archivo del componente a probar
- **Dependencias**: Hooks, servicios, utilidades utilizadas
- **Props**: Interface o tipos de props del componente
- **Estados**: Estados internos y externos manejados
- **Interacciones**: Eventos y acciones del usuario

## Ejemplo de Uso

**Input**: Componente BusinessItem con hook useGetBusinessAlignmentsHook

**Output**: Pruebas completas que incluyen:

- Mock del hook asincrónico
- Pruebas de renderizado con diferentes estados
- Pruebas de interacciones (toggle, clicks)
- Pruebas de funciones helper (formatLocation)
- Pruebas de accesibilidad
- Pruebas de manejo de errores

## Comandos de Ejecución

```bash
# Ejecutar todas las pruebas
npm test

# Ejecutar pruebas en modo watch
npm test -- --watch

# Ejecutar pruebas con coverage
npm test -- --coverage

# Ejecutar pruebas específicas
npm test -- ComponentName.test.tsx
```

## Consideraciones Especiales

- **Hooks asincrónicos**: Siempre mockear con diferentes estados (loading, success, error)
- **Funciones helper**: Probar lógica interna con diferentes inputs
- **Estados complejos**: Probar transiciones entre estados
- **Dependencias externas**: Mockear completamente para aislamiento
- **Accesibilidad**: Incluir pruebas de roles y navegación
- **Performance**: Probar re-renders innecesarios con React.memo

---

**Texto base del componente:**
{{seleccion || archivo}}

**Genera pruebas completas siguiendo esta estructura y cubriendo todos los aspectos mencionados.**
