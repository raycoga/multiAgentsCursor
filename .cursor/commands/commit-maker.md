# Commit Creator

Genera un mensaje de commit claro y accionable a partir del diff local de Git (staged y/o unstaged), listo para copiar y pegar, o bien ejecuta todo el flujo automáticamente.

## Objetivo

- Producir un título conciso (≤ 72 chars) y un cuerpo con bullets enfocados en el cambio.
- Detectar alcance (archivos afectados) y tipo (feat, fix, refactor, chore, docs, test, perf, style, build, ci).
- Sugerir co-authors si aparece firmado en diffs.
- Modo automático: `git add -A` → leer diff → generar mensaje → `git commit -m ...`.

## Instrucciones

1. Lee `git diff --staged`; si está vacío, lee `git diff`.
2. Analiza el diff para identificar:
   - Tipo de cambio (errores resueltos, nuevas funciones, refactor, estilos, etc.).
   - Áreas/archivos afectados.
   - Breaking changes (palabras clave: BREAKING CHANGE, API, contrato, tipo, firma).
3. Genera un commit siguiendo Conventional Commits:
   - Título: `<type>(scope): descripción corta`
   - Cuerpo: bullets con qué/por qué/cómo, referencias a issues si hay (#123).
   - Footer opcional: BREAKING CHANGE, Co-authored-by.
4. Si no hay cambios, responde con una nota clara para evitar commits vacíos.

## Salida sugerida

**Commit message sugerido:**

```
<type>(<scope>): <descripción corta>

- Qué: ...
- Por qué: ...
- Cómo: ...

Afecta: <archivos clave>

BREAKING CHANGE: <si aplica>
Co-authored-by: <si aplica>
```

## Ejecución (PowerShell - Windows)

- Modo manual (revisión y luego commit):

```powershell
$staged = git diff --staged
if ([string]::IsNullOrWhiteSpace($staged)) { $staged = git diff }
if ([string]::IsNullOrWhiteSpace($staged)) { Write-Host "No hay cambios locales."; exit 0 }
# Revisa el mensaje generado por este comando y luego:
# git commit -m "titulo" -m "cuerpo"
```

- Modo automático (sin intervención, excepto el push):

```powershell
# 1) Stage de todo
git add -A

# 2) Recalcular diff ya staged
$staged = git diff --staged
if ([string]::IsNullOrWhiteSpace($staged)) { Write-Host "No hay cambios staged."; exit 0 }

# 3) Generar mensaje sugerido (este comando lo genera en Cursor)
# 4) Ejecutar automáticamente el commit con el título y cuerpo generados
# Ejemplo (reemplazado por el contenido generado):
# git commit -m "feat(scope): título corto" -m "- Qué: ...`n- Por qué: ...`n- Cómo: ...`nAfecta: ..."

# 5) Paso final manual por seguridad:
# git push origin (git rev-parse --abbrev-ref HEAD)
```

---

### Contexto de entrada (diff usado)

{{git_diff || staged_diff || unstaged_diff}}
