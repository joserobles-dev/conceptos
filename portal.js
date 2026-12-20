const hasGetOrInsert = typeof Map.prototype.getOrInsertComputed === "function";

const PRINCIPIOS = [
  {
    orden: 1,
    bloque: "principios",
    carpeta: "concepto-solid",
    titulo: "SOLID",
    resumen: "SRP, OCP, LSP, ISP y DIP con laboratorio en vivo de pasarelas en PHP.",
    endpoint: "api/solid.php",
  },
  {
    orden: 2,
    bloque: "principios",
    carpeta: "concepto-dry",
    titulo: "DRY",
    resumen: "Fuente única de verdad entre cliente y servidor, y cuándo no abstraer.",
    endpoint: "api/dry.php",
  },
  {
    orden: 3,
    bloque: "principios",
    carpeta: "concepto-kiss-yagni",
    titulo: "KISS y YAGNI",
    resumen: "Soluciones simples con plataforma nativa frente a sobreingeniería.",
    endpoint: "api/presupuesto.php",
  },
];

const DISENO_Y_ARQ = [
  {
    orden: 4,
    bloque: "diseno-arq",
    carpeta: "conceto-patrones",
    titulo: "Patrones Full Stack",
    resumen: "Strategy, Adapter, Observer, Decorator, Repository, PRG, Idempotency-Key y Outbox.",
    endpoint: "api/pedidos.php",
  },
  {
    orden: 5,
    bloque: "diseno-arq",
    carpeta: "concepto-arquitectura",
    titulo: "Arquitectura",
    resumen: "Monolito por capas, monolito modular, Hexagonal y Onion con puertos en PHP.",
    endpoint: "api/arquitectura.php",
  },
];

const modulos = typeof Iterator?.concat === "function"
  ? [...Iterator.concat(PRINCIPIOS, DISENO_Y_ARQ)]
  : [...PRINCIPIOS, ...DISENO_Y_ARQ];

const cacheTarjetas = new Map();
const rejillaEl = document.querySelector("#rejilla-conceptos");
const estadoEl = document.querySelector("#estado-portal");

function crearTarjeta(item) {
  const construir = () => {
    const card = document.createElement("article");
    card.className = "tarjeta";

    const cabecera = document.createElement("div");
    cabecera.className = "cabecera";

    const meta = document.createElement("div");
    meta.className = "meta";
    const paso = document.createElement("span");
    paso.textContent = `Paso ${item.orden} de ${modulos.length}`;
    const api = document.createElement("code");
    api.textContent = item.endpoint;
    meta.replaceChildren(paso, api);

    const h2 = document.createElement("h2");
    h2.textContent = item.titulo;

    const desc = document.createElement("p");
    desc.textContent = item.resumen;

    cabecera.replaceChildren(meta, h2, desc);

    const enlace = document.createElement("a");
    enlace.className = "enlace-app";
    enlace.href = `./${item.carpeta}/`;
    enlace.textContent = `Abrir ${item.titulo}`;

    card.replaceChildren(cabecera, enlace);
    return card;
  };

  if (hasGetOrInsert) return cacheTarjetas.getOrInsertComputed(item.carpeta, construir);
  if (!cacheTarjetas.has(item.carpeta)) cacheTarjetas.set(item.carpeta, construir());
  return cacheTarjetas.get(item.carpeta);
}

function pintar(filtro) {
  const visibles = filtro === "todos"
    ? modulos
    : modulos.filter((m) => m.bloque === filtro);

  for (const btn of document.querySelectorAll("[data-filtro]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.filtro === filtro));
  }

  rejillaEl.replaceChildren(...visibles.map(crearTarjeta));
  estadoEl.textContent = `Mostrando ${visibles.length} de ${modulos.length} apps`;
}

for (const btn of document.querySelectorAll("[data-filtro]")) {
  btn.addEventListener("click", () => pintar(btn.dataset.filtro));
}

pintar("todos");
