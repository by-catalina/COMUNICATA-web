# Brief de la marca

> **Estudiante:** este archivo lo genera la IA (fase 2) a partir de tu plan aprobado. Revísalo antes de usar Cline: todo lo que dice aquí es lo que se va a construir.
> Si algo dice `POR DEFINIR`, decídelo tú y pídele a la IA que lo actualice.
>
> **Agente:** este brief es la única fuente de decisiones de diseño y contenido.
> Si un campo que necesitas dice `POR DEFINIR` o está vacío, **detente y pregunta**: no inventes, no busques en otros archivos, no supongas.
> Copia los textos tal cual están escritos (no los reescribas ni "mejores").

## 1. Marca

| Campo | Decisión |
| --- | --- |
| Nombre de la marca | POR DEFINIR |
| Tipo | POR DEFINIR (real / ficticia / mi propio estudio) |
| Qué hace, en una frase | POR DEFINIR |
| Para quién es (público) | POR DEFINIR |
| Personalidad (3 adjetivos) | POR DEFINIR |
| Eslogan | POR DEFINIR |
| Descripción para Google (máx. 155 caracteres) | POR DEFINIR |

## 2. Referencias

Qué tomar de cada sitio de referencia (las capturas están en el plan, `pack/plan.pdf`).

| Ref | Sitio | Detalle que tomamos | Dónde se aplica |
| --- | --- | --- | --- |
| 1a | POR DEFINIR | POR DEFINIR | POR DEFINIR |
| 1b | POR DEFINIR | POR DEFINIR | POR DEFINIR |
| 2a | POR DEFINIR | POR DEFINIR | POR DEFINIR |
| 2b | POR DEFINIR | POR DEFINIR | POR DEFINIR |

## 3. Paleta de color

Exactamente estos 7 colores, en hex (`#1a1a1a`). No se agregan otros.
`npm run verificar` exige contraste 4.5:1 o más en: `texto` sobre `fondo` y `superficie`, `texto-suave` sobre `fondo`, `marca-contraste` sobre `marca`.

| Token | Hex | Para qué se usa |
| --- | --- | --- |
| `fondo` | POR DEFINIR | Fondo de toda la página |
| `superficie` | POR DEFINIR | Tarjetas, bloques destacados |
| `texto` | POR DEFINIR | Texto principal |
| `texto-suave` | POR DEFINIR | Texto secundario, etiquetas |
| `borde` | POR DEFINIR | Líneas y bordes |
| `marca` | POR DEFINIR | Color principal: botones, resaltados |
| `marca-contraste` | POR DEFINIR | Texto que va encima de `marca` |

## 4. Tipografías

Archivos (`.woff2`, `.woff`, `.ttf` u `.otf`) en `pack/fuentes/`. Solo fuentes con licencia libre.

| Uso | Nombre de la fuente | Archivo(s) en `pack/fuentes/` | Grosores |
| --- | --- | --- | --- |
| Títulos | POR DEFINIR | POR DEFINIR | POR DEFINIR |
| Texto | POR DEFINIR | POR DEFINIR | POR DEFINIR |

## 5. Forma

| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Esquinas (`radio`) | `0px` recto · `4px` · `8px` · `16px` · `9999px` píldora | POR DEFINIR |
| Grosor de borde | `0px` sin borde · `1px` · `2px` · `3px` | POR DEFINIR |
| Sombra | `none` · suave `0 4px 12px rgb(0 0 0 / 0.12)` · dura `4px 4px 0 0 <hex de borde>` | POR DEFINIR |
| Ancho máximo del contenido | `max-w-3xl` estrecho · `max-w-5xl` medio · `max-w-7xl` ancho | POR DEFINIR |

## 6. Animación

| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Intensidad | `ninguna` · `sutil` · `marcada` | POR DEFINIR |

## 7. Logo y menú

| Decisión | Opciones | Decisión |
| --- | --- | --- |
| Logo (archivo en `pack/logos/` + texto alternativo) | o "sin logo, solo nombre" | POR DEFINIR |
| Tipo de menú | `barra` (enlaces siempre visibles) · `desplegable` (botón "Menú" en celular y tablet, barra en computadora) · `desplegable-siempre` (botón en todas las pantallas) | POR DEFINIR |
| Encabezado fijo arriba al bajar | `sí` · `no` | POR DEFINIR |

## 8. Mapa del sitio

Una fila por página. La primera es Inicio.

| Página | Ruta | Archivo | Texto en el menú | Título de la pestaña |
| --- | --- | --- | --- | --- |
| Inicio | `/` | `src/pages/index.astro` | POR DEFINIR | POR DEFINIR |
| POR DEFINIR | POR DEFINIR (ej. `/servicios`) | POR DEFINIR (ej. `src/pages/servicios.astro`) | POR DEFINIR | POR DEFINIR |

## 9. Contenido por página

Una sub-sección por página del mapa, y dentro sus secciones en orden de arriba hacia abajo.
La **disposición** describe el boceto en palabras (el agente no ve imágenes).
La primera sección de Inicio lleva el título principal (`<h1>`); en las demás páginas, la primera sección también lleva el `<h1>` de esa página.

### Página: Inicio (`/`)

#### Sección: POR DEFINIR

- **id:** POR DEFINIR
- **Título:** POR DEFINIR
- **Texto:** POR DEFINIR
- **Elementos** (lista: título + descripción de cada uno, o "ninguno"): POR DEFINIR
- **Imágenes** (archivo en `pack/imagenes/` + texto alternativo, o "ninguna"): POR DEFINIR
- **Botones** (texto → destino, o "ninguno"): POR DEFINIR
- **Disposición** (celular / computadora): POR DEFINIR
- **Referencia aplicada** (1a, 1b, 2a, 2b o "ninguna"): POR DEFINIR

## 10. Contacto y pie de página

| Campo | Decisión |
| --- | --- |
| Correo | POR DEFINIR |
| Redes (nombre → enlace) | POR DEFINIR (o "ninguna") |
| Texto del pie | POR DEFINIR |
