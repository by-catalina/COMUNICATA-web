
/*
  Configuración general del sitio COMUNICATA.
  Nombre, descripción, menú, encabezado y redes sociales.
*/

export const sitio = {
  nombre: "COMUNICATA",
  descripcion:
    "COMUNICATA es un espacio creativo de comunicación, diseño, creación de contenido y storytelling donde las ideas se convierten en historias.",
  correo: "",
  pie: "© 2026 COMUNICATA. Made with creativity.",
  animacion: "sutil" as "ninguna" | "sutil" | "marcada",
};

/*
  Menú desplegable en celulares y barra de navegación
  en computadoras.
*/
export const encabezado = {
  menu: "desplegable" as "barra" | "desplegable" | "desplegable-siempre",
  fijo: true,
};

/* Páginas principales de COMUNICATA. */
export const menu: { texto: string; href: string }[] = [
  { texto: "Home", href: "/" },
  { texto: "About", href: "/about" },
  { texto: "Explore", href: "/explore" },
  { texto: "Contact", href: "/contact" },
];

/* Redes sociales: se agregarán cuando tengamos sus enlaces reales. */
export const redes: { nombre: string; href: string }[] = [];
