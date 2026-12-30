# Shiva Desktop

Shiva Desktop es el proyecto para construir una mascota de escritorio nativa para Windows 10/11, basada en Tauri 2 y Rust.

**Estado:** beta técnica del motor de spritesheets. La vista previa de las seis emociones está disponible en `sprite-preview.html`; todavía no sustituye el overlay 3D heredado ni constituye un instalador `.exe` publicable.

## Objetivo

- Mascota flotante de Shiva: zorro blanco/cian/azul.
- Ventana transparente, siempre visible y arrastrable.
- Animaciones 2D ligeras, con ciclos de al menos 3 segundos.
- Inteligencia conectada al backend online de Proyecto A.
- Bajo consumo de CPU, RAM y disco para equipos modestos.
- Distribución como instalador Windows `.exe`.

El personaje debe conservar siempre los ojos cerrados y no tener boca visible. Las emociones se expresarán mediante postura y movimiento, nunca abriendo los ojos ni añadiendo una boca.

## Base técnica heredada

El repositorio conserva temporalmente la base de Desk Spider Pet:

- Tauri 2 + Rust para la aplicación Windows y las ventanas.
- Vite + TypeScript para la interfaz.
- Mecanismos de overlay, interacción y detección de ventanas de Windows.
- Configuración local y pruebas existentes.

La lógica de arañas, insectos, telarañas, terrario, reproducción y modelos 3D no forma parte del producto final previsto. Se retirará por etapas, después de reemplazar sus dependencias y pruebas. No se deben borrar módulos aislados sin comprobar sus imports y contratos Rust/TypeScript.

## Estructura objetivo

| Carpeta | Responsabilidad |
| --- | --- |
| `src/desktop/` | Interfaz y controles de la mascota |
| `src/animations/` | Reproducción de animaciones 2D y estados |
| `src/core/` | Personalidad, emociones y decisiones locales |
| `src/backend/` | Comunicación con Project A Core |
| `src-tauri/` | Ventanas, permisos e integración con Windows |
| `public/characters/shiva/` | Recursos visuales optimizados de Shiva |
| `docs/` | Arquitectura, licencias y decisiones técnicas |
| `tests/` | Pruebas automatizadas |

La estructura actual se migrará gradualmente. No se moverán carpetas todavía si eso rompe rutas de compilación o pruebas.

## Desarrollo

Requisitos de la base actual: Windows 10/11, Node.js 22+, Rust y Microsoft C++ Build Tools.

```powershell
npm ci
npm run typecheck
npm test
npx tauri dev
```

Para revisar la vista previa visual de las seis animaciones:\n\n```powershell\nnpm run dev -- --open /sprite-preview.html\n```\n\nLa página valida al cargar las dimensiones de cada hoja y permite cambiar entre Calm (16 cuadros), Curious (16), Happy (14), Sleepy (12), Listening (16) y Thinking (16). Cada ciclo dura 3 segundos. Los PNG originales se mantienen en `assets/`.\n\nPara compilar el instalador Windows, una vez que la adaptación esté lista:

```powershell
npx tauri build
```

## Licencias y recursos

Los modelos heredados tienen licencias individuales. En particular, hay un modelo CC BY-NC, por lo que no debe incorporarse a una distribución comercial. Los créditos y avisos originales se mantienen hasta completar la auditoría de recursos.

## Plan de trabajo

Consulta [la hoja de migración](./docs/SHIVA_MIGRATION.md) para ver los hitos y las decisiones pendientes.
