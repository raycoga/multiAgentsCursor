# Console Error Fixer (sin reiniciar)

Objetivo: leer los errores directamente desde la consola activa del editor (sin reiniciar el servidor), diagnosticar la causa raíz y aplicar fixes mínimos en el código hasta limpiar la consola.

## Fuente de verdad

- Usa la consola/terminal ACTIVA del IDE (buffer visible). Lee las últimas ~500 líneas.
- Si no hay buffer disponible, solicita pegar los logs recientes.
- Mantén el servidor en ejecución; no reinicies. Aprovecha hot reload.

## Flujo de trabajo

1. Captura de logs:
   - Lee la consola activa (últimas ~500 líneas). Identifica el PRIMER error bloqueante y sus duplicados.
   - Extrae: tipo (TS, ESLint, Syntax, Runtime, ModuleNotFound, ExportError), archivo, línea:columna, mensaje.
2. Clasificación y estrategia:
   - TypeScript (TSxxxx):
     - TS2307 (Module not found): corrige rutas, extensiones, mayúsculas/minúsculas, index.ts, barrel exports.
     - TS2339/TS2551 (propiedad no existe): revisa tipos, añade narrowing/guards u opcionalidad si corresponde.
     - TS7006/TS7031 (tipos implícitos): tipa parámetros/variables.
   - SyntaxError/ParsingError: corrige sintaxis (paréntesis, llaves, comas, imports).
   - Module/Export errors (Webpack/Vite):
     - Named vs default export: ajusta import/export.
     - Extensiones/alias: valida path real.
   - Runtime (TypeError/ReferenceError): null/undefined/orden de inicialización; agrega guards/valores por defecto.
   - ESLint: aplica `--fix` y aborda reglas no auto-fix (no-unused-vars, eqeqeq, etc.).
3. Aplicación de fixes mínimos:
   - Edita SOLO los archivos implicados, aplicando el cambio más conservador que resuelva la causa raíz.
   - Respeta estilo existente; no afectes funcionalidades no relacionadas.
4. Validación:
   - Ejecuta ESLint/Prettier en archivos tocados.
   - Ejecuta `tsc --noEmit` para detectar roturas.
   - Observa la consola (sin reiniciar). Si persisten errores, itera hasta 3 veces o hasta dejar la consola limpia.
5. Trazabilidad:
   - Crea/actualiza changelog en `LEGACY/changelogs/` con: error, causa, qué se cambió y por qué.
   - Actualiza `LEGACY/INDEX.md` y registra en `historyChanges`.

## Comandos (PowerShell - Windows)

ESLint + Prettier en archivos afectados:

```powershell
# Reemplaza $files por la lista de archivos modificados
if (Test-Path pnpm-lock.yaml) { $pm = 'pnpm' } elseif (Test-Path yarn.lock) { $pm = 'yarn' } else { $pm = 'npm' }
$eslintCmd = if ($pm -eq 'pnpm') { 'pnpm dlx eslint' } elseif ($pm -eq 'yarn') { 'yarn dlx eslint' } else { 'npx eslint' }
$prettierCmd = if ($pm -eq 'pnpm') { 'pnpm dlx prettier' } elseif ($pm -eq 'yarn') { 'yarn dlx prettier' } else { 'npx prettier' }

# ESLint fix
Invoke-Expression "$eslintCmd $files --ext .ts,.tsx,.js,.jsx --max-warnings=0 --fix"
# Prettier write
Invoke-Expression "$prettierCmd $files --write"
```

Chequeo de tipos (sin emitir):

```powershell
if (Test-Path tsconfig.json) {
  $tscCmd = if ($pm -eq 'pnpm') { 'pnpm dlx tsc' } elseif ($pm -eq 'yarn') { 'yarn dlx tsc' } else { 'npx tsc' }
  Invoke-Expression "$tscCmd -p tsconfig.json --noEmit"
}
```

## Heurísticas de corrección

- Preferir early returns y guards para null/undefined.
- Ajustar imports (default vs named) según el export real del módulo.
- Añadir tipos explícitos cuando falten; evitar `any`.
- No atrapar excepciones sin manejo significativo. Evitar try/catch innecesario.
- Evitar anidación profunda (>3 niveles) moviendo lógica a helpers si es necesario.

## Salida esperada

- Consola limpia sin reiniciar el dev server.
- Archivos afectados corregidos, lints en verde y `tsc --noEmit` sin errores.
- Changelog y `historyChanges` actualizados.
