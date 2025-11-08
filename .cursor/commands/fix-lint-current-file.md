# Fix Lint Errors (Archivo actual) – SonarQube > ESLint > Prettier

Objetivo: aplicar el mismo flujo de calidad priorizado que `@fix-lint-errors`, pero limitado estrictamente al archivo abierto `{{file}}`.

## Prioridad de reglas

1. SonarQube / SonarLint (seguridad, code smells, bugs)
2. ESLint (calidad/consistencia JS/TS)
3. Prettier (formato)

Si hay solapamiento, prevalece SonarQube > ESLint > Prettier.

## Plan de acción (solo {{file}})

1. Detectar herramientas disponibles: sonar-scanner/SonarLint, ESLint, Prettier, TypeScript.
2. Ejecutar análisis y fixes SOLO sobre `{{file}}`:
   - Sonar (si disponible): análisis local/IDE en el archivo (o limitar a rutas si el CLI lo permite).
   - ESLint: `eslint {{file}} --fix`.
   - Prettier: `prettier {{file}} --write`.
   - TypeScript: `tsc --noEmit` y enfocar errores que afecten `{{file}}`.
3. Validar que el build siga OK.
4. Documentar cambios cuando un fix real modifique código.

## Comandos (PowerShell - Windows)

Detección del gestor:

```powershell
if (Test-Path pnpm-lock.yaml) { $pm = 'pnpm' }
elseif (Test-Path yarn.lock) { $pm = 'yarn' }
else { $pm = 'npm' }
Write-Host "Package manager: $pm"
```

ESLint solo en el archivo actual:

```powershell
$eslintCmd = if ($pm -eq 'pnpm') { 'pnpm dlx eslint' } elseif ($pm -eq 'yarn') { 'yarn dlx eslint' } else { 'npx eslint' }
Invoke-Expression "$eslintCmd {{file}} --ext .ts,.tsx,.js,.jsx --max-warnings=0 --fix"
```

Prettier solo en el archivo actual:

```powershell
$prettierCmd = if ($pm -eq 'pnpm') { 'pnpm dlx prettier' } elseif ($pm -eq 'yarn') { 'yarn dlx prettier' } else { 'npx prettier' }
Invoke-Expression "$prettierCmd {{file}} --write"
```

Chequeo de tipos (en el proyecto, prioriza errores que afecten {{file}}):

```powershell
if (Test-Path tsconfig.json) {
  $tscCmd = if ($pm -eq 'pnpm') { 'pnpm dlx tsc' } elseif ($pm -eq 'yarn') { 'yarn dlx tsc' } else { 'npx tsc' }
  Invoke-Expression "$tscCmd -p tsconfig.json --noEmit"
}
```

Análisis Sonar (si disponible):

```powershell
if (Test-Path sonar-project.properties) {
  if (Get-Command sonar-scanner -ErrorAction SilentlyContinue) {
    # Nota: sonar-scanner analiza el proyecto; prioriza observaciones de {{file}}
    sonar-scanner
  } else {
    Write-Host "sonar-scanner no encontrado. Saltando análisis Sonar."
  }
} else {
  Write-Host "Sin sonar-project.properties. Saltando análisis Sonar."
}
```

Build rápido para verificar que no rompimos nada:

```powershell
if ($pm -eq 'pnpm') { pnpm run build }
elif ($pm -eq 'yarn') { yarn build }
else { npm run build }
```

## Lineamientos de corrección (archivo actual)

- Mantén tipado estricto, early returns, evita deep nesting, elimina imports no usados.
- Evita try/catch innecesarios y side effects en render.
- Usa nombres descriptivos y consistencia con el proyecto.

## Trazabilidad

- Si el archivo fue modificado por el fix, registra un changelog mínimamente descriptivo (motivo, regla aplicada) y actualiza `LEGACY/INDEX.md` si el cambio es significativo.
- Registra el resumen en `historyChanges` cuando apliques cambios.

## Salida esperada

- `{{file}}` sin errores prioritarios de Sonar (si aplica), sin warnings ESLint, formato consistente con Prettier, build OK.
