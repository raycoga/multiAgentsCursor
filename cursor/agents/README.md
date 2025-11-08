# 🤖 Sistema de Multi-Agentes en Cursor 2.0

## 📖 Descripción

Este sistema permite que **3 agentes especializados** trabajen **en paralelo** y de forma **autónoma**, coordinados por un **orquestador** que gestiona todo el flujo de trabajo.

## 👥 Agentes Disponibles

1. **PM Agent** (`pm.md`): Product Manager - Define requisitos y estructura de datos
2. **Backend Agent** (`backend.md`): Ingeniero Backend - Desarrolla APIs y lógica de servidor
3. **Frontend Agent** (`frontend.md`): Ingeniero Frontend - Desarrolla interfaces de usuario
4. **Orquestador** (`orquestador.md`): Coordinador maestro que gestiona a los 3 agentes

## 🚀 Cómo Usar el Sistema

### Paso 1: Activar el Orquestador

Cuando tengas una tarea que requiera múltiples agentes, activa el orquestador mencionándolo o usando su archivo:

```
"Usando el orquestador, desarrolla una aplicación To-Do List completa"
```

O directamente:

```
Lee cursor/agents/orquestador.md y coordina el desarrollo de [tu tarea]
```

### Paso 2: El Orquestador Trabaja Automáticamente

El orquestador:
1. Analiza la tarea
2. Determina qué agentes son necesarios
3. Crea/actualiza `contexto-compartido.md`
4. Activa los agentes en paralelo cuando sea posible
5. Monitorea el progreso
6. Integra los resultados finales

### Paso 3: Los Agentes Trabajan en Paralelo

Cada agente:
- Lee su archivo de rol (`pm.md`, `backend.md`, `frontend.md`)
- Lee `contexto-compartido.md` para contexto
- Trabaja de forma autónoma
- Actualiza `contexto-compartido.md` con su progreso
- Coordina con otros agentes a través del contexto compartido

## 📁 Archivos del Sistema

```
cursor/agents/
├── orquestador.md    # Coordinador maestro
├── pm.md            # Product Manager Agent
├── backend.md       # Backend Agent
├── frontend.md      # Frontend Agent
└── README.md        # Este archivo
```

## 🔄 Flujo de Trabajo

```
Usuario
  ↓
Orquestador (lee orquestador.md)
  ↓
  ├─→ PM Agent (lee pm.md + contexto-compartido.md)
  ├─→ Backend Agent (lee backend.md + contexto-compartido.md)
  └─→ Frontend Agent (lee frontend.md + contexto-compartido.md)
  ↓
contexto-compartido.md (comunicación entre agentes)
  ↓
Resultado Integrado
```

## 📝 Archivo de Contexto Compartido

El archivo `contexto-compartido.md` es creado automáticamente por el orquestador y sirve como:

- **Punto de comunicación** entre agentes
- **Almacén de información** del proyecto
- **Estado de progreso** de cada agente
- **Documentación** de requisitos, API y componentes

### Estructura del Contexto Compartido:

```markdown
# Contexto Compartido del Proyecto

## Requisitos (PM Agent)
[Definidos por PM Agent]

## Estructura de API (Backend Agent)
[Documentado por Backend Agent]

## Componentes UI (Frontend Agent)
[Documentado por Frontend Agent]

## Estado del Proyecto
- PM: [En progreso/Completado]
- Backend: [En progreso/Completado]
- Frontend: [En progreso/Completado]

## Notas de Coordinación
[Comunicación entre agentes]
```

## 💡 Ejemplos de Uso

### Ejemplo 1: Desarrollo Completo

**Usuario**: "Desarrolla una aplicación de gestión de tareas"

**Proceso**:
1. Orquestador analiza y activa PM, Backend y Frontend
2. PM define requisitos → actualiza contexto
3. Backend lee requisitos → desarrolla API → actualiza contexto
4. Frontend lee requisitos y API → desarrolla UI → actualiza contexto
5. Orquestador integra todo

### Ejemplo 2: Solo Backend

**Usuario**: "Crea una API REST para productos"

**Proceso**:
1. Orquestador analiza y activa solo Backend Agent
2. Backend trabaja autónomamente
3. Orquestador presenta resultado

### Ejemplo 3: Solo Frontend

**Usuario**: "Crea un componente de login"

**Proceso**:
1. Orquestador analiza y activa solo Frontend Agent
2. Frontend trabaja autónomamente
3. Orquestador presenta resultado

## 🎯 Ventajas del Sistema

1. **Trabajo Paralelo**: Múltiples agentes trabajan simultáneamente
2. **Autonomía**: Cada agente trabaja independientemente
3. **Coordinación**: El orquestador asegura que todo esté sincronizado
4. **Flexibilidad**: Puedes usar agentes individuales o todos juntos
5. **Trazabilidad**: Todo queda documentado en contexto-compartido.md

## ⚙️ Personalización

Puedes modificar los archivos de cada agente para:
- Ajustar roles y responsabilidades
- Cambiar tecnologías o frameworks
- Modificar el flujo de trabajo
- Agregar nuevos agentes

## 📚 Documentación Adicional

- **Orquestador**: Ver `orquestador.md` para detalles de coordinación
- **PM Agent**: Ver `pm.md` para proceso de definición de requisitos
- **Backend Agent**: Ver `backend.md` para desarrollo de APIs
- **Frontend Agent**: Ver `frontend.md` para desarrollo de UI

---

**¡Listo para usar! Activa el orquestador y deja que coordine a los agentes.**

