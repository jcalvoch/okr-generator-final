# OKR Generator

Aplicación Next.js para crear y previsualizar OKRs con **contexto del caso** (tomador/a de decisiones, tarea, entorno), **objetivos estratégicos** por pivote, **KPIs** con texto «qué objetivo o KR atiende», **razonamiento del OKR** y **relevancia de monitorear cada pivote**. Soporta 1–6 pivotes (por defecto 6, nombres fijos en `PIVOTE_NAMES`) y persistencia en sesión (`{ pivotes, caseContext }`).

## Setup

Desde la carpeta `okr-app`:

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Rutas del dashboard

| Ruta | Descripción |
|------|-------------|
| `/` | **Inicio**: vista previa del panel. Carga los datos guardados en `sessionStorage` (si existen) y muestra el dashboard con pestañas si hay más de un pivote. |
| `/generador` | **Generador de OKR**: formulario completo para editar todos los pivotes. Incluye selector de número de pivotes (1–6), pestañas por pivote, vista previa embebida y botón para abrir la vista previa en página aparte. |
| `/preview` | **Vista previa en página**: misma vista que el home pero en ruta dedicada, con enlace «Ir al generador». Se usa cuando desde el generador se pulsa «Abrir vista previa en nueva página» (los datos se pasan vía `sessionStorage`). |

## Funcionalidades

- **Contexto del caso (una vez)**: tomador/a de decisiones, tarea y entorno.
- **Formulario por pivote**: título de vista previa, objetivos estratégicos del caso, objetivo OKR del pivote, período, 3 resultados clave, 3 KPIs (título, valor, tendencia y vínculo con objetivos/KRs), razonamiento del OKR y relevancia de monitorear ese pivote.
- **Múltiples pivotes (1–6)**: selector de cantidad y pestañas; por defecto 6 pivotes al iniciar sin datos guardados.
- **Vista previa en vivo**: en `/generador` la vista previa se actualiza debajo del formulario; en `/` y `/preview` se muestra el dashboard completo (ambiente, objetivos, OKR, KRs, KPIs, razonamientos).
- **Persistencia en sesión**: `sessionStorage` bajo la clave `okr-preview-data` con `{ pivotes, caseContext }`; se actualiza al editar en el generador (tras el primer render) y al abrir `/preview`.
- **Navegación**: desde `/preview` el enlace «Ir al generador» lleva a `/generador`; desde `/generador` el botón «Abrir vista previa en nueva página» guarda y navega a `/preview`.

Sin dependencias extra más allá del stack por defecto de Next.js.
