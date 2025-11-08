# Fix Lint Errors (SonarQube > ESLint > Prettier)

Objetivo: detectar y corregir de forma segura code smells y errores a nivel de todo el repositorio, priorizando reglas de SonarQube/SonarLint sobre ESLint, y ESLint sobre Prettier. Compatible con Windows (PowerShell) y detecta automáticamente el gestor (pnpm/npm/yarn).

## Prioridad de reglas

1. SonarQube / SonarLint (seguridad, code smells, bugs) – máxima prioridad
2. ESLint (reglas de calidad/consistencia de JS/TS)
3. Prettier (formato)

Si hay solapamiento, prevalece SonarQube > ESLint > Prettier.

## Plan de acción

1. Detectar herramientas disponibles: sonar-scanner o SonarLint; ESLint; Prettier; TypeScript.
2. Escanear TODO el repo:
   - Sonar (si disponible): análisis local.
   - ESLint: `src/**`, `scripts/**`, `*.{ts,tsx,js,jsx}`; respetar .eslintignore si existe.
   - Prettier: verificar/escribir en todos los archivos soportados.
   - TypeScript: `tsc --noEmit` para errores de tipos rompedores.
3. Aplicar fixes automáticos seguros:
   - ESLint con `--fix`.
   - Prettier con `--write`.
4. Corregir manualmente issues que requieran refactor (nombres, complejidad, duplicación, control de errores, tipos explícitos, early return, evitar deep nesting, evitar try/catch innecesarios, etc.). Mantener cambios acotados por archivo para no afectar funcionalidades no relacionadas.
5. Validar que el build y tests sigan OK.
6. Documentar cambios en `LEGACY/changelogs/` y `LEGACY/INDEX.md`, y registrar en `historyChanges`.

## Comandos (PowerShell - Windows)

Detección del gestor:

```powershell
# Detecta pnpm / yarn / npm
if (Test-Path pnpm-lock.yaml) { $pm = 'pnpm' }
elseif (Test-Path yarn.lock) { $pm = 'yarn' }
else { $pm = 'npm' }
Write-Host "Package manager: $pm"
```

Instalación (solo si faltan binarios locales):

```powershell
# SonarQube/SonarLint CLI (opcional, si usas SonarCloud o SonarQube local)
# Requiere configuraciones previas: sonar-project.properties o IDE SonarLint
# ESLint y Prettier
if ($pm -eq 'pnpm') {
  pnpm add -D eslint prettier
} elseif ($pm -eq 'yarn') {
  yarn add -D eslint prettier
} else {
  npm i -D eslint prettier
}
```

Análisis Sonar (si está disponible):

```powershell
# Prioridad máxima. Usa sonar-scanner si existe configuración.
if (Test-Path sonar-project.properties) {
  if (Get-Command sonar-scanner -ErrorAction SilentlyContinue) {
    sonar-scanner
  } else {
    Write-Host "sonar-scanner no encontrado. Saltando análisis Sonar."
  }
} else {
  Write-Host "Sin sonar-project.properties. Saltando análisis Sonar."
}
```

ESLint en todo el repo (con fix):

```powershell
# Escanear TS/JS de todo el repo. Ajusta extensiones según necesidad.
$eslintCmd = if ($pm -eq 'pnpm') { 'pnpm dlx eslint' } elseif ($pm -eq 'yarn') { 'yarn dlx eslint' } else { 'npx eslint' }
Invoke-Expression "$eslintCmd . --ext .ts,.tsx,.js,.jsx --max-warnings=0 --fix"
```

Prettier en todo el repo (write):

```powershell
$prettierCmd = if ($pm -eq 'pnpm') { 'pnpm dlx prettier' } elseif ($pm -eq 'yarn') { 'yarn dlx prettier' } else { 'npx prettier' }
Invoke-Expression "$prettierCmd . --write"
```

Chequeo de tipos (rompedor):

```powershell
# TypeScript strict si aplica
if (Test-Path tsconfig.json) {
  $tscCmd = if ($pm -eq 'pnpm') { 'pnpm dlx tsc' } elseif ($pm -eq 'yarn') { 'yarn dlx tsc' } else { 'npx tsc' }
  Invoke-Expression "$tscCmd -p tsconfig.json --noEmit"
}
```

Validación build y tests:

```powershell
if ($pm -eq 'pnpm') {
  pnpm run build
  pnpm run test -- --watchAll=false
} elseif ($pm -eq 'yarn') {
  yarn build
  yarn test --watchAll=false
} else {
  npm run build
  npm run test -- --watchAll=false
}
```

## Lineamientos para correcciones automáticas

- Mantén tipado estricto y nombres descriptivos. Prefiere early returns, evita deep nesting (> 3 niveles), elimina try/catch innecesarios.
- Elimina imports/variables no usadas. Normaliza equality estricta (===), null checks explícitos y narrowing de tipos.
- Evita side effects en render y lógica compleja en JSX; extrae a helpers.
- Usa `React.memo`, `useCallback`, `useMemo` donde aporte valor real (componentes críticos).
- Asegura accesibilidad (aria-label, roles, tabIndex) cuando aplique.
- No introduzcas cambios funcionales no requeridos.

## Trazabilidad obligatoria

- Crea `LEGACY/changelogs/YYYY-MM-DD-fix-lint-errors-sweep.md` con: motivo, alcance, reglas afectadas (Sonar/ESLint/Prettier), impacto y lista de archivos editados.
- Actualiza `LEGACY/INDEX.md` con la entrada del barrido de lint.
- Registra en `historyChanges` el prompt y resumen.

## Salida esperada

- Repositorio libre de errores de Sonar prioritarios (si configuración disponible), ESLint sin warnings, y Prettier consistente.
- Build y tests en verde.
- Changelog e índice actualizados.
