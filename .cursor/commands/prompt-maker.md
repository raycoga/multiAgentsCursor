# Prompt Maker

Ayuda al usuario a crear o mejorar prompts para trabajar con Cursor o con modelos de IA.

Si el usuario proporciona texto, mejóralo y formatea el prompt de manera clara, con un propósito bien definido.

Guía:

1. Si el usuario da una idea suelta, conviértela en un prompt estructurado.
2. Si el usuario selecciona texto, úsalo como base.
3. Si no hay selección, usa lo que el usuario escriba en este prompt manualmente.
4. Si no hay archivo, usa lo que el usuario escriba en este prompt manualmente.

Estructura de salida:

- 🔹 Título del prompt
- 🔹 Objetivo principal
- 🔹 Instrucciones detalladas
- 🔹 Variables o inputs esperados (si aplica)
- 🔹 Ejemplo de uso

Texto base:
{{seleccion || archivo}}
