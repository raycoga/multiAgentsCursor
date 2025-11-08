# LEGACY - Índice de Cambios

Este directorio contiene la documentación y trazabilidad de todos los cambios realizados en el proyecto.

## 📂 Estructura

```
LEGACY/
├── changelogs/          # Changelogs individuales por cambio
└── INDEX.md            # Este archivo - índice de todos los cambios
```

## 📋 Cambios Registrados

### 2025-11-08

#### Documentación: Actualización de README.md
- **Fecha**: 2025-11-08
- **Changelog**: [`changelogs/2025-11-08_14-55-00-update-readme.md`](changelogs/2025-11-08_14-55-00-update-readme.md)
- **Archivos Afectados**:
  - `README.md` (reescrito completamente)
- **Tipo**: Documentation
- **Descripción**: Se actualizó el README.md principal para reflejar correctamente el proyecto de Finanzas Personales, incluyendo información sobre Yarn, LEGACY/, .gitignore y funcionalidades actuales.

---

#### Configuración: Creación de .gitignore
- **Fecha**: 2025-11-08
- **Changelog**: [`changelogs/2025-11-08_14-51-55-create-gitignore.md`](changelogs/2025-11-08_14-51-55-create-gitignore.md)
- **Archivos Afectados**:
  - `.gitignore` (nuevo)
- **Tipo**: Documentation / Configuration
- **Descripción**: Se creó un archivo `.gitignore` completo para evitar que se suban archivos innecesarios al repositorio (node_modules, builds, .env, archivos de sistema, IDEs, etc.).

---

### 2025-11-04

#### Bug Fix: Corrección de Recarga de Página en Formularios
- **Fecha**: 2025-11-04
- **Changelog**: [`changelogs/2025-11-04_18-07-49-fix-form-reload-bug.md`](changelogs/2025-11-04_18-07-49-fix-form-reload-bug.md)
- **Archivos Afectados**:
  - `frontend/src/components/IngresoForm.tsx`
  - `frontend/src/components/EgresoForm.tsx`
- **Tipo**: Bug Fix (Crítico)
- **Descripción**: Se corrigió un bug donde los formularios causaban recarga completa de página. Se implementó prevención de eventos, desactivación de validación HTML5 nativa y mejor manejo de errores.

---

## 🔍 Cómo Usar Este Índice

1. Cada cambio tiene un archivo individual en `changelogs/` con el formato: `YYYY-MM-DD_HH-mm-ss-descripcion.md`
2. Este archivo INDEX.md proporciona una vista general rápida de todos los cambios
3. Para detalles completos, consulta el changelog específico

## 📝 Convenciones

- **Fecha**: Formato YYYY-MM-DD
- **Tipo**: Feature, Bug Fix, Refactor, Documentation, etc.
- **Prioridad**: Crítica, Alta, Media, Baja
- **Archivos Afectados**: Lista de rutas relativas desde la raíz del proyecto

