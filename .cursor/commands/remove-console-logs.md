# Remove Console Logs Agent

## 🎯 Objetivo Principal

Eliminar automáticamente todas las declaraciones `console.log`, `console.warn`, `console.info` y `console.debug` que no estén en contextos de manejo de errores, manteniendo únicamente aquellas que sean realmente necesarias para el funcionamiento de la aplicación.

## 📋 Instrucciones Detalladas

### 1. Análisis y Identificación

- Buscar en todo el proyecto (carpeta `src/`) todas las declaraciones de console
- Identificar el contexto de cada declaración console encontrada
- Clasificar cada console según su utilidad y contexto

### 2. Criterios de Conservación

**MANTENER console en estos contextos:**

- Dentro de bloques `catch` de try-catch
- En funciones de manejo de errores (error handlers)
- En interceptores HTTP para logging de requests/responses

**ELIMINAR console en estos contextos:**

- En componentes React durante el renderizado
- En funciones de utilidad general
- En hooks personalizados (excepto error handling)
- En servicios que no requieren logging
- En funciones de transformación de datos
- En event handlers de UI
- En funciones de validación de formularios
- En cualquier lugar que no sea manejo de errores

### 3. Proceso de Limpieza

1. **Análisis inicial**: Generar reporte de todos los console encontrados
2. **Clasificación**: Separar por archivo y contexto
3. **Validación**: Confirmar con el usuario antes de eliminar
4. **Eliminación**: Remover console logs innecesarios
5. **Verificación**: Ejecutar linter para asegurar que no hay errores
6. **Documentación**: Actualizar changelog con los cambios realizados

### 4. Patrones a Buscar

```typescript
// ELIMINAR - Debugging innecesario
console.log("Debug info:", data);
console.log("data bla bla:", data);
console.warn("Warning message");
console.info("Info message");

// MANTENER - Manejo de errores
try {
  // código
} catch (error) {
  console.error("Error occurred:", error);
}
```

### 5. Archivos a Procesar

- Todos los archivos `.tsx`, `.ts`, `.js`, `.jsx` en la carpeta `src/`
- Excluir archivos de configuración y build
- Priorizar archivos de componentes y servicios

### 6. Validación Post-Limpieza

- Ejecutar `npm run lint` o `pnpm lint` para verificar errores
- Verificar que la aplicación compile correctamente
- Asegurar que no se rompan funcionalidades críticas

## 🔧 Variables y Configuración

### Archivos de Configuración a Considerar

- `tsconfig.json` - Configuración de TypeScript
- `package.json` - Scripts de linting
- `.eslintrc` - Reglas de ESLint
- `craco.config.js` - Configuración de webpack

### Comandos de Verificación

```bash
# Windows (sistema actual)
pnpm lint
pnpm build
pnpm test
```

## 📝 Ejemplo de Uso

### Antes de la Limpieza

```typescript
// src/components/UserProfile.tsx
const UserProfile: React.FC = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    console.log("Loading user profile"); // ❌ ELIMINAR
    fetchUser().then(setUser);
  }, []);

  const handleSubmit = (data) => {
    console.log("Submitting form:", data); // ❌ ELIMINAR
    submitForm(data);
  };

  return <div>Profile content</div>;
};
```

### Después de la Limpieza

```typescript
// src/components/UserProfile.tsx
const UserProfile: React.FC = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser().then(setUser);
  }, []);

  const handleSubmit = (data) => {
    submitForm(data);
  };

  return <div>Profile content</div>;
};
```

### Console Mantenido (Ejemplo)

```typescript
// src/services/api.ts
const apiCall = async (endpoint: string) => {
  try {
    const response = await fetch(endpoint);
    return response.json();
  } catch (error) {
    console.error("API call failed:", error); // ✅ MANTENER
    throw error;
  }
};
```

## 🚀 Proceso de Ejecución

1. **Iniciar análisis**: Buscar todos los console en el proyecto
2. **Generar reporte**: Listar archivos y líneas encontradas
3. **Clasificar**: Separar por contexto (mantener/eliminar)
4. **Confirmar**: Mostrar resumen al usuario
5. **Ejecutar**: Eliminar console logs innecesarios
6. **Verificar**: Ejecutar linter y tests
7. **Documentar**: Actualizar changelog

## 📊 Métricas de Éxito

- Reducción del 80%+ en declaraciones console innecesarias
- Cero errores de linting post-limpieza
- Aplicación funcional sin cambios en comportamiento
- Documentación actualizada en `LEGACY/changelogs/`

## ⚠️ Consideraciones Importantes

- **Backup**: Siempre hacer commit antes de ejecutar
- **Testing**: Verificar funcionalidad después de cambios
- **Revisión**: Revisar manualmente casos dudosos
- **Consistencia**: Mantener patrones de logging existentes
- **Performance**: No afectar rendimiento de la aplicación

---

**Nota**: Este agente debe ejecutarse con precaución y siempre con confirmación del usuario antes de realizar cambios masivos en el código.
