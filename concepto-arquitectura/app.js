import { ARQ_MONOLITO, ARQ_CENTRICAS } from "./arq-data.js";
import { RETOS_ARQ } from "./arq-quiz.js";

const hasGetOrInsert = typeof Map.prototype.getOrInsertComputed === "function";
const hasBytesBase64 = typeof Uint8Array.prototype.toBase64 === "function";
const hasIsError = typeof Error.isError === "function";
const hasSumPrecise = typeof Math.sumPrecise === "function";
const encoder = new TextEncoder();

const estilos = typeof Iterator?.concat === "function"
  ? [...Iterator.concat(ARQ_MONOLITO, ARQ_CENTRICAS)]
  : [...ARQ_MONOLITO, ...ARQ_CENTRICAS];

const porId = new Map(estilos.map((item) => [item.id, item]));
const cacheNodos = new Map();
const estado = {
  id: "monolito-capas",
  lang: "web",
  modo: "limpio",
};

const tabsEl = document.querySelector("#tabs-arq");
const tituloEl = document.querySelector("#titulo-arq");
const resumenEl = document.querySelector("#resumen-arq");
const diagramaEl = document.querySelector("#diagrama-arq");
const codigoEl = document.querySelector("#codigo-arq");
const notaEl = document.querySelector("#nota-arq");
const estadoEl = document.querySelector("#estado");

function crearTabs() {
  const botones = estilos.map(({ id, titulo }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.id = id;
    btn.textContent = titulo;
    btn.addEventListener("click", () => {
      estado.id = id;
      renderizar();
    });
    return btn;
  });
  tabsEl.replaceChildren(...botones);
}

function obtenerNodos(estilo, modo) {
  const clave = `${estilo.id}:${modo}`;
  const construir = () =>
    estilo.diagrama[modo].map(({ rol, texto }) => {
      const caja = document.createElement("div");
      caja.className = "nodo";
      const etiqueta = document.createElement("small");
      etiqueta.textContent = rol;
      const cuerpo = document.createElement("strong");
      cuerpo.textContent = texto;
      caja.replaceChildren(etiqueta, cuerpo);
      return caja;
    });

  if (hasGetOrInsert) return cacheNodos.getOrInsertComputed(clave, construir);
  if (!cacheNodos.has(clave)) cacheNodos.set(clave, construir());
  return cacheNodos.get(clave);
}

function renderizar() {
  const actual = porId.get(estado.id);
  for (const btn of tabsEl.querySelectorAll("button")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.id === estado.id));
  }
  for (const btn of document.querySelectorAll("[data-lang]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === estado.lang));
  }
  for (const btn of document.querySelectorAll("[data-modo]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.modo === estado.modo));
  }

  tituloEl.textContent = actual.titulo;
  resumenEl.textContent = actual.resumen;
  diagramaEl.dataset.modo = estado.modo;
  diagramaEl.replaceChildren(...obtenerNodos(actual, estado.modo));
  codigoEl.textContent = actual[estado.lang][estado.modo];
  notaEl.textContent = actual.nota;
}

for (const btn of document.querySelectorAll("[data-lang]")) {
  btn.addEventListener("click", () => {
    estado.lang = btn.dataset.lang;
    renderizar();
  });
}

for (const btn of document.querySelectorAll("[data-modo]")) {
  btn.addEventListener("click", () => {
    estado.modo = btn.dataset.modo;
    renderizar();
  });
}

const hexSalida = document.querySelector("#hex-salida");
document.querySelector("#hex-form").addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const fd = new FormData(evento.currentTarget);
  try {
    const res = await fetch("./api/arquitectura.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        adaptador: String(fd.get("adaptador")),
        sala: String(fd.get("sala")),
      }),
    });
    const json = await res.json();
    hexSalida.textContent = `HTTP ${res.status}\n${JSON.stringify(json, null, 2)}`;
  } catch (err) {
    const esError = hasIsError ? Error.isError(err) : err instanceof Error;
    hexSalida.textContent = esError ? err.message : "Arranca php -S localhost:8080 para probar api/arquitectura.php.";
  }
});

const opcionesQuiz = [
  { id: "monolito-capas", etiqueta: "Monolito por capas" },
  { id: "monolito-modular", etiqueta: "Monolito modular" },
  { id: "hexagonal", etiqueta: "Hexagonal" },
  { id: "onion", etiqueta: "Onion" },
];

const estadoQuiz = { indice: 0, respondido: false, historial: [] };
const quizMarcadorEl = document.querySelector("#quiz-marcador");
const quizMetaEl = document.querySelector("#quiz-meta");
const quizCodigoEl = document.querySelector("#quiz-codigo");
const quizOpcionesEl = document.querySelector("#quiz-opciones");
const quizFeedbackEl = document.querySelector("#quiz-feedback");

function actualizarMarcador() {
  const total = estadoQuiz.historial.length;
  const aciertos = total === 0
    ? 0
    : hasSumPrecise
      ? Math.sumPrecise(estadoQuiz.historial)
      : estadoQuiz.historial.reduce((a, b) => a + b, 0);
  const pct = total === 0 ? 0 : Math.round((aciertos / total) * 100);
  quizMarcadorEl.textContent = `Aciertos: ${aciertos} / ${total} (${pct}%)`;
}

function pintarReto() {
  const reto = RETOS_ARQ[estadoQuiz.indice];
  estadoQuiz.respondido = false;
  quizMetaEl.textContent = `Reto ${estadoQuiz.indice + 1} de ${RETOS_ARQ.length} · ${reto.lenguaje}`;
  quizCodigoEl.textContent = reto.codigo;
  delete quizFeedbackEl.dataset.resultado;
  quizFeedbackEl.textContent = "Elige el estilo arquitectónico que mejor describe o resuelve el caso.";

  const botones = opcionesQuiz.map(({ id, etiqueta }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.opcion = id;
    btn.textContent = etiqueta;
    btn.addEventListener("click", () => responder(id, btn));
    return btn;
  });
  quizOpcionesEl.replaceChildren(...botones);
  actualizarMarcador();
}

function responder(elegida, botonPulsado) {
  if (estadoQuiz.respondido) return;
  estadoQuiz.respondido = true;
  const reto = RETOS_ARQ[estadoQuiz.indice];
  const acierto = elegida === reto.respuesta;
  estadoQuiz.historial.push(acierto ? 1 : 0);

  for (const btn of quizOpcionesEl.querySelectorAll("button")) {
    btn.disabled = true;
    if (btn.dataset.opcion === reto.respuesta) btn.dataset.estado = "correcta";
  }
  if (!acierto) botonPulsado.dataset.estado = "incorrecta";

  quizFeedbackEl.dataset.resultado = acierto ? "ok" : "error";
  quizFeedbackEl.textContent = `${acierto ? "Correcto." : "No exactamente."} ${reto.motivo} Cómo aplicarlo: ${reto.arreglo}`;
  actualizarMarcador();
}

document.querySelector("#quiz-siguiente").addEventListener("click", () => {
  estadoQuiz.indice = (estadoQuiz.indice + 1) % RETOS_ARQ.length;
  pintarReto();
});

document.querySelector("#quiz-reiniciar").addEventListener("click", () => {
  estadoQuiz.indice = 0;
  estadoQuiz.historial = [];
  pintarReto();
});

document.querySelector("#btn-exportar").addEventListener("click", async () => {
  try {
    const actual = porId.get(estado.id);
    const json = JSON.stringify({
      arquitectura: actual.id,
      lenguaje: estado.lang,
      modo: estado.modo,
      codigo: actual[estado.lang][estado.modo],
    });
    const salida = hasBytesBase64 ? encoder.encode(json).toBase64() : json;
    await navigator.clipboard.writeText(salida);
    estadoEl.textContent = hasBytesBase64 ? "Copiado en Base64." : "Copiado en JSON.";
  } catch (err) {
    const esError = hasIsError ? Error.isError(err) : err instanceof Error;
    estadoEl.textContent = esError ? err.message : "No se pudo copiar.";
  }
});

crearTabs();
renderizar();
pintarReto();
