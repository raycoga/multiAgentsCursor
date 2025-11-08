# Documentation Maker

Genera y actualiza documentación profesional para proyectos de código, creando o modificando archivos README.md con información detallada, diagramas y estructuras de código basadas en el análisis completo del proyecto.

## Objetivo Principal

Crear documentación técnica completa y profesional que incluya:

- **Análisis del proyecto**: Estructura, tecnologías y arquitectura
- **Documentación de código**: Funciones, componentes y APIs
- **Diagramas visuales**: Arquitectura, flujos de datos y relaciones
- **Guías de uso**: Instalación, configuración y desarrollo
- **Estructura de archivos**: Organización y propósitos

## Instrucciones Detalladas

### 1. Análisis del Proyecto

- **Escaneo completo**: Analiza todos los archivos de código del proyecto
- **Identificación de tecnologías**: Detecta frameworks, librerías y herramientas
- **Arquitectura**: Identifica patrones de diseño y estructura del código
- **Dependencias**: Analiza package.json, requirements.txt, etc.
- **Configuración**: Revisa archivos de configuración (tsconfig, webpack, etc.)

### 2. Generación de Documentación

#### Si NO existe README.md:

- Crea un README.md completo desde cero
- Incluye toda la información esencial del proyecto
- Estructura profesional con secciones organizadas

#### Si YA existe README.md:

- Analiza el contenido actual
- Identifica información desactualizada
- Actualiza secciones obsoletas
- Agrega información faltante
- Mantiene el estilo y estructura existente

### 3. Estructura de Documentación

```markdown
# [Nombre del Proyecto]

## 📋 Descripción

- Propósito del proyecto
- Funcionalidades principales
- Tecnologías utilizadas

## 🚀 Inicio Rápido

- Requisitos del sistema
- Instalación paso a paso
- Comandos de desarrollo

## 🏗️ Arquitectura

- Diagrama de arquitectura
- Estructura de carpetas
- Patrones de diseño

## 📁 Estructura del Proyecto

- Descripción de directorios
- Propósito de archivos principales
- Organización del código

## 🛠️ Desarrollo

- Configuración del entorno
- Scripts disponibles
- Convenciones de código

## 📚 API/Componentes

- Documentación de funciones principales
- Props y parámetros
- Ejemplos de uso

## 🧪 Testing

- Estrategia de pruebas
- Comandos de testing
- Cobertura de código

## 🚀 Despliegue

- Proceso de build
- Variables de entorno
- Configuración de producción

## 🤝 Contribución

- Guías para contribuir
- Estándares de código
- Proceso de PR

## 📄 Licencia

- Información de licencia
```

### 4. Generación de Diagramas

#### Diagrama de Arquitectura

```mermaid
graph TB
    A[Frontend] --> B[API Layer]
    B --> C[Business Logic]
    C --> D[Data Layer]
    D --> E[Database]
```

#### Diagrama de Componentes (React)

```mermaid
graph LR
    A[App] --> B[Header]
    A --> C[Main]
    A --> D[Footer]
    C --> E[Component1]
    C --> F[Component2]
```

#### Flujo de Datos

```mermaid
sequenceDiagram
    participant U as Usuario
    participant C as Componente
    participant H as Hook
    participant S as Servicio
    participant A as API

    U->>C: Interacción
    C->>H: Llamada
    H->>S: Procesamiento
    S->>A: Request
    A-->>S: Response
    S-->>H: Datos
    H-->>C: Estado
    C-->>U: UI Update
```

### 5. Análisis de Código

#### Para React/TypeScript:

- **Componentes**: Props, estado, efectos
- **Hooks**: Lógica personalizada y reutilización
- **Servicios**: APIs y manejo de datos
- **Utilidades**: Funciones helper y constantes
- **Tipos**: Interfaces y definiciones TypeScript

#### Para otros lenguajes:

- **Funciones**: Parámetros, retornos, propósito
- **Clases**: Métodos, propiedades, herencia
- **Módulos**: Exports, imports, dependencias
- **Configuración**: Variables, constantes, settings

### 6. Documentación de APIs

```typescript
/**
 * Función para obtener datos del usuario
 * @param userId - ID único del usuario
 * @param includeProfile - Incluir información del perfil
 * @returns Promise con datos del usuario
 */
export const getUserData = async (
  userId: string,
  includeProfile: boolean = false
): Promise<UserData> => {
  // Implementación...
};
```

### 7. Ejemplos de Uso

```typescript
// Ejemplo de uso del componente
import { UserCard } from "./components/UserCard";

const App = () => {
  return <UserCard user={userData} showActions={true} onEdit={handleEdit} />;
};
```

## Variables e Inputs Esperados

- **Proyecto completo**: Todos los archivos de código
- **README existente**: Si existe, para actualización
- **Configuración**: Archivos de configuración del proyecto
- **Dependencias**: package.json, requirements.txt, etc.

## Consideraciones Especiales

### Análisis Inteligente:

- **Detección automática**: Identifica tecnologías y patrones
- **Contexto del proyecto**: Entiende el propósito y funcionalidad
- **Código legacy**: Maneja código existente y actualizaciones
- **Múltiples lenguajes**: Soporta diferentes tecnologías

### Documentación Profesional:

- **Formato consistente**: Mantiene estilo profesional
- **Información completa**: No deja secciones vacías
- **Ejemplos prácticos**: Incluye casos de uso reales
- **Diagramas visuales**: Facilita comprensión

### Actualización Inteligente:

- **Preserva estructura**: Mantiene organización existente
- **Actualiza contenido**: Modifica solo lo necesario
- **Agrega información**: Completa secciones faltantes
- **Mantiene coherencia**: Conserva estilo y tono

## Criterios de Éxito

✅ **Documentación completa**: Todas las secciones cubiertas
✅ **Información actualizada**: Basada en código actual
✅ **Diagramas incluidos**: Visualización de arquitectura
✅ **Ejemplos prácticos**: Casos de uso reales
✅ **Formato profesional**: Estructura clara y organizada
✅ **Fácil navegación**: Índice y enlaces internos
✅ **Información técnica**: Detalles de implementación
✅ **Guías de desarrollo**: Instrucciones claras

## Tipos de Proyectos Soportados

- **React/Next.js**: Componentes, hooks, servicios
- **Node.js**: APIs, middleware, utilidades
- **Python**: Clases, funciones, módulos
- **Vue.js**: Componentes, composables, stores
- **Angular**: Servicios, componentes, pipes
- **Librerías**: APIs públicas, ejemplos de uso
- **Microservicios**: Arquitectura, endpoints, flujos

---

**Proyecto a documentar:**
{{seleccion || archivo}}

**Genera documentación profesional completa, incluyendo análisis del código, diagramas de arquitectura, ejemplos de uso y guías de desarrollo. Si existe README.md, actualízalo manteniendo la estructura existente.**
