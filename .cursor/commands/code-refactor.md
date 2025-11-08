# React Code Refactorer

Refactoriza componentes React siguiendo el patrón MVC (Model-View-Controller) donde el hook personalizado actúa como controlador, separando la lógica de negocio de la presentación.

## Objetivo Principal

Transformar componentes React monolíticos en una arquitectura limpia y mantenible:

- **Vista (View)**: Solo elementos HTML/JSX e imports necesarios
- **Controlador (Controller)**: Hook personalizado con toda la lógica de negocio
- **Modelo (Model)**: Interfaces, tipos y datos estructurados

## Instrucciones Detalladas

### 1. Análisis del Componente

- Identifica lógica de negocio mezclada con JSX
- Detecta estados, efectos y funciones que pueden extraerse
- Revisa dependencias y props que requieren refactorización
- Identifica patrones de code smells (componentes muy largos, lógica compleja en JSX)

### 2. Extracción de Hook Personalizado

- Crea un hook personalizado con el patrón `use[ComponentName]`
- Mueve toda la lógica de estado (useState, useEffect, useCallback, useMemo)
- Extrae funciones de manejo de eventos y lógica de negocio
- Mantiene la misma interfaz pública del componente original

### 3. Refactorización de la Vista

- Simplifica el JSX a solo elementos de presentación
- Mantiene únicamente imports de componentes UI y el hook personalizado
- Preserva toda la estructura visual y funcionalidad
- Aplica principios de componentes puros (solo props in, JSX out)

### 4. Eliminación de Code Smells

- **Componentes muy largos**: Dividir en subcomponentes lógicos
- **Lógica compleja en JSX**: Extraer a funciones helper
- **Estados acoplados**: Separar en hooks específicos
- **Efectos complejos**: Dividir en efectos más pequeños y específicos
- **Props drilling**: Implementar context cuando sea apropiado

### 5. Estructura de Archivos

#### Estructura Actual (Monolítica)

```
src/
├── components/
│   └── ComponentName/
│       ├── index.tsx (Vista - solo JSX)
│       ├── useComponentName.ts (Controlador - lógica)
│       ├── types.ts (Modelo - interfaces)
│       └── styles.scss
```

#### Estructura Propuesta (Separada por Tipo dentro del Componente)

```
src/
└── components/
    └── ComponentName/
        ├── index.tsx                    // Vista - Solo JSX
        ├── types.ts                     // Modelo - Interfaces y tipos
        ├── README.md                    // Documentación del componente
        ├── hooks/
        │   └── useComponentName.ts      // Controlador - Lógica del componente
        ├── styles/
        │   └── ComponentName.scss       // Estilos específicos del componente
        └── tests/
            └── ComponentName.test.tsx   // Pruebas del componente
```

#### Ventajas de la Nueva Estructura

- **Encapsulación Completa**: Todo lo relacionado con un componente está en su carpeta
- **Separación Clara**: Cada tipo de archivo tiene su lugar específico dentro del componente
- **Escalabilidad**: Fácil de mantener cuando el proyecto crece
- **Reutilización**: Los hooks pueden ser reutilizados por otros componentes
- **Mantenimiento**: Más fácil encontrar y modificar elementos específicos
- **Testing**: Pruebas organizadas por componente
- **Colaboración**: Diferentes desarrolladores pueden trabajar en diferentes aspectos
- **Portabilidad**: Fácil mover o copiar componentes completos

### 6. Patrones de Refactorización

#### Hook Personalizado (Controlador)

```typescript
// useComponentName.ts
export const useComponentName = (props: ComponentNameProps) => {
  // Estados
  const [state, setState] = useState(initialState);

  // Efectos
  useEffect(() => {
    // Lógica de efectos
  }, [dependencies]);

  // Funciones de manejo
  const handleAction = useCallback(() => {
    // Lógica de negocio
  }, [dependencies]);

  // Valores computados
  const computedValue = useMemo(() => {
    // Cálculos complejos
  }, [dependencies]);

  return {
    // Interface pública
    state,
    handleAction,
    computedValue
  };
};
```

#### Componente Vista

```typescript
// src/components/ComponentName/index.tsx
import React from "react";
import { useComponentName } from "./hooks/useComponentName";
import "./styles/ComponentName.scss";
import { ComponentNameProps } from "./types";

export const ComponentName: React.FC<ComponentNameProps> = (props) => {
  const { state, handleAction, computedValue } = useComponentName(props);

  return <div className="component-name">{/* Solo JSX de presentación */}</div>;
};
```

#### Hook Personalizado (Controlador)

```typescript
// src/components/ComponentName/hooks/useComponentName.ts
import { useState, useEffect, useCallback, useMemo } from "react";
import { ComponentNameProps } from "../types";

export const useComponentName = (props: ComponentNameProps) => {
  // Estados
  const [state, setState] = useState(initialState);

  // Efectos
  useEffect(() => {
    // Lógica de efectos
  }, [dependencies]);

  // Funciones de manejo
  const handleAction = useCallback(() => {
    // Lógica de negocio
  }, [dependencies]);

  // Valores computados
  const computedValue = useMemo(() => {
    // Cálculos complejos
  }, [dependencies]);

  return {
    // Interface pública
    state,
    handleAction,
    computedValue
  };
};
```

#### Estilos del Componente

```scss
// src/components/ComponentName/styles/ComponentName.scss
@import "../../styles/general/variables";

.component-name {
  // Estilos específicos del componente

  &__element {
    // Estilos de elementos internos
  }

  &--modifier {
    // Estilos de modificadores
  }
}
```

#### Tipos del Componente

```typescript
// src/components/ComponentName/types.ts
export interface ComponentNameProps {
  // Props del componente
  title: string;
  onAction?: () => void;
  children?: React.ReactNode;
}

export interface ComponentNameState {
  // Estados internos del componente
  isLoading: boolean;
  data: any[];
}
```

#### Pruebas del Componente

```typescript
// src/components/ComponentName/tests/ComponentName.test.tsx
import { render, screen } from "@testing-library/react";
import { ComponentName } from "../index";
import { ComponentNameProps } from "../types";

describe("ComponentName", () => {
  const defaultProps: ComponentNameProps = {
    title: "Test Title"
  };

  it("should render correctly", () => {
    render(<ComponentName {...defaultProps} />);
    expect(screen.getByText("Test Title")).toBeInTheDocument();
  });
});
```

## Variables e Inputs Esperados

- **Componente React**: Archivo con componente a refactorizar
- **Lógica identificada**: Estados, efectos, funciones de manejo
- **Dependencias**: Hooks, servicios, utilidades utilizadas
- **Props**: Interface actual del componente

## Ejemplo de Refactorización

**Antes**: Componente monolítico con lógica mezclada
**Después**:

- `useComponentName.ts` - Hook con toda la lógica
- `index.tsx` - Vista limpia solo con JSX
- `types.ts` - Interfaces y tipos

## Consideraciones Especiales

- **Preservar funcionalidad**: La lógica debe funcionar exactamente igual
- **Mantener performance**: Usar useCallback y useMemo apropiadamente
- **Separación clara**: Vista solo para presentación, hook solo para lógica
- **Reutilización**: El hook debe ser reutilizable y testeable
- **Tipado estricto**: Mantener TypeScript con tipos explícitos
- **Accesibilidad**: Preservar todas las características de accesibilidad

## Guía de Migración

### Paso 1: Crear la Nueva Estructura de Carpetas

```bash
# Para cada componente, crear su estructura interna
mkdir -p src/components/ComponentName/hooks
mkdir -p src/components/ComponentName/styles
mkdir -p src/components/ComponentName/tests
```

### Paso 2: Migrar un Componente Existente

#### Antes (Estructura Monolítica)

```
src/components/BusinessItem/
├── index.tsx
├── styles.scss
└── types.ts (si existe)
```

#### Después (Estructura Separada)

```
src/components/BusinessItem/
├── index.tsx
├── types.ts
├── hooks/
│   └── useBusinessItem.ts
├── styles/
│   └── BusinessItem.scss
└── tests/
    └── BusinessItem.test.tsx
```

### Paso 3: Actualizar Imports

#### En el Componente

```typescript
// Antes
import { useBusinessItem } from "./useBusinessItem";
import "./styles.scss";

// Después
import { useBusinessItem } from "./hooks/useBusinessItem";
import "./styles/BusinessItem.scss";
```

#### En Otros Archivos

```typescript
// Antes
import { BusinessItem } from "@components/BusinessItem";

// Después (sin cambios)
import { BusinessItem } from "@components/BusinessItem";
```

### Paso 4: Configurar Path Mapping (tsconfig.json)

```json
{
  "compilerOptions": {
    "baseUrl": "src",
    "paths": {
      "@components/*": ["components/*"],
      "@styles/*": ["styles/*"]
    }
  }
}
```

**Nota**: Con la nueva estructura, no necesitamos path mapping para hooks y tests ya que están dentro de cada componente.

## Criterios de Éxito

✅ **Funcionalidad idéntica**: El componente funciona exactamente igual
✅ **Separación clara**: Lógica en hook, presentación en componente
✅ **Código limpio**: Eliminación de code smells y patrones incorrectos
✅ **Mantenibilidad**: Código más fácil de leer, testear y mantener
✅ **Performance**: Sin degradación en rendimiento
✅ **Tipado**: TypeScript estricto y bien tipado
✅ **Estructura organizada**: Archivos separados por tipo en carpetas específicas

---

**Código a refactorizar:**
{{seleccion || archivo}}

**Refactoriza siguiendo el patrón MVC, extrayendo la lógica a un hook personalizado y manteniendo solo la vista en el componente.**
