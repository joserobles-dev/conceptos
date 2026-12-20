export const RETOS_ARQ = [
  {
    lenguaje: "PHP 8 / Arquitectura",
    codigo: `Un equipo de 3 personas lanza una tienda nueva. Quieren un único despliegue sencillo,
pero sin que Facturación toque directamente las tablas internas de Inventario.`,
    respuesta: "monolito-modular",
    motivo: "Un solo proceso evita complejidad de red mientras los contratos entre módulos evitan el acoplamiento.",
    arreglo: "Separa carpetas por dominio y permite comunicarse únicamente mediante sus interfaces públicas.",
  },
  {
    lenguaje: "HTTP / JS + PHP 8",
    codigo: `El mismo caso de uso de reservas debe ejecutarse desde un formulario web, un comando CLI
y pruebas automáticas cambiando el almacenamiento entre memoria y archivo JSON.`,
    respuesta: "hexagonal",
    motivo: "Separar entradas y salidas mediante puertos y adaptadores hace intercambiables ambos extremos.",
    arreglo: "Define un puerto RepositorioReservas e inyecta el adaptador correspondiente en el punto de entrada.",
  },
  {
    lenguaje: "HTML / CSS / JS",
    codigo: `La clase Pedido importa document.querySelector() en su constructor y no puede validarse
en Node ni en una prueba unitaria sin DOM.`,
    respuesta: "onion",
    motivo: "El anillo central del dominio está dependiendo de un detalle del anillo exterior (el navegador).",
    arreglo: "Mantén Pedido como objeto puro y lee el DOM fuera, en el anillo de interfaz.",
  },
  {
    lenguaje: "PHP 8",
    codigo: `Un panel interno pequeño con 4 pantallas solo necesita separar consultas PDO,
flujo de pantalla y plantillas HTML dentro de un único repositorio.`,
    respuesta: "monolito-capas",
    motivo: "Las capas horizontales clásicas cubren el problema sin añadir ceremonias innecesarias.",
    arreglo: "Organiza presentación, aplicación y acceso a datos en tres capas simples.",
  },
];
