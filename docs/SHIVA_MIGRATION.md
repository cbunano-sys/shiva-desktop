# Migración a Shiva Desktop

## Estado inicial auditado

- Repositorio de trabajo: `cbunano-sys/shiva-desktop`.
- Rama de trabajo: `feat/shiva-rebrand-cleanup`.
- Rama `main`: sin modificaciones.
- Base técnica: Tauri 2, Rust, Vite, TypeScript y Three.js.
- Entradas web: `index.html` (overlay) y `control.html` (panel).
- Hay pruebas automatizadas en `tests/`.
- La configuración nativa está en `src-tauri/tauri.conf.json`.

## Hallazgos importantes

1. La base no es una mascota genérica: gran parte de `src/engine/`, `src/overlay/main.ts`, `src/control/` y `src-tauri/src/` está acoplada al ciclo de vida de las arañas.
2. `AGENTS.md` contiene invariantes de seguridad y rendimiento para el overlay. Hay que conservar los mecanismos relevantes de transparencia, click-through, hotkeys, privacidad y seguimiento de ventanas, pero no asumir que las reglas de simulación de arañas aplican a Shiva.
3. Los modelos de `public/models/` son dependencias de ejecución del código actual. No se eliminan hasta que el nuevo renderizador 2D los sustituya y las pruebas confirmen que ya no se cargan.
4. El archivo `Black Widow Rigged n' Ready.blend` es un recurso de Blender de aproximadamente 12,8 MB. Su licencia CC0 está documentada. Se debe verificar si el script de normalización o la documentación de créditos lo necesita antes de retirarlo.
5. `CREDITS.md` identifica recursos CC BY, CC BY-SA y CC BY-NC. El modelo `jumping.glb` tiene licencia CC BY-NC; no debe usarse en una distribución comercial. Mantener los créditos hasta que cada recurso heredado sea retirado de forma comprobada.
6. El archivo `AGENTS.md` ordena mantener todos los GLB actuales. Esa regla debe revisarse y reemplazarse con una nueva guía de ingeniería antes de retirar modelos.

## Arquitectura objetivo

```text
project-a-core
      |
      v
src/backend/  ---- estado y eventos de Shiva
      |
      v
src/core/     ---- personalidad, emociones y selección de estado
      |
      v
src/animations/ ---- clips 2D prehechos y reproducción eficiente
      |
      v
src/desktop/  ---- overlay transparente y controles
      |
      v
src-tauri/    ---- integración con Windows
```

La IA online no genera fotogramas en tiempo real. El backend entrega contenido/estado; el motor local selecciona animaciones ya preparadas.

## Hitos

### Hito 1 — Base nativa segura
- Mantener Tauri, overlay transparente y comportamiento de ventana.
- Identificar el mínimo código Rust/Win32 reutilizable.
- Desacoplar el overlay de los módulos de arañas.

### Hito 2 — Mascota 2D
- Integrar sprites de Shiva con transparencia.
- Mantener ojos cerrados y ausencia total de boca en todos los fotogramas.
- Reproducir clips de 3 segundos o más con temporización estable.
- Arrastrar con ratón y mantener la ventana siempre visible.
- Reducir carga de CPU: evitar WebGL/Three.js para la mascota 2D.

### Hito 3 — Estados y personalidad
- Estados mínimos: idle, curioso, contento, sueño, escucha y pensando.
- Transiciones suaves y selección local de clips.
- No crear animación mediante IA en tiempo real.

### Hito 4 — Backend
- Conectar con Project A Core usando el flujo de emparejamiento/token existente.
- No guardar tokens en texto plano ni en localStorage.
- Manejar desconexión y reintentos sin bloquear la mascota.

### Hito 5 — Limpieza y validación
- Retirar módulos de araña/insectos/terrario solo cuando no tengan referencias.
- Actualizar pruebas y documentación.
- Ejecutar typecheck, pruebas TS, pruebas Rust y compilación Tauri en Windows.
- Verificar el instalador en el equipo objetivo antes de publicar.

## Reglas de seguridad para esta migración

- Trabajar en `feat/shiva-rebrand-cleanup`; no modificar `main` directamente.
- No cambiar ni eliminar el repositorio original.
- No borrar recursos con licencia sin revisar su uso y sus avisos.
- No mover carpetas masivamente antes de mapear imports, rutas de assets y entradas Vite.
- No publicar instaladores ni releases hasta superar las pruebas.
- Cualquier token, clave o secreto permanece fuera del repositorio.
