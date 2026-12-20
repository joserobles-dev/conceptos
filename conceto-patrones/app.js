import { PATRONES_DISENO, PATRONES_ARQ_HTTP } from "./patrones-data.js";
import { RETOS_PATRONES } from "./patrones-quiz.js";

const hasGetOrInsert = typeof Map.prototype.getOrInsertComputed === "function";
const hasBytesBase64 = typeof Uint8Array.prototype.toBase64 === "function";
const hasIsError = typeof Error.isError === "function";
const hasSumPrecise = typeof Math.sumPrecise === "function";
const encoder = new TextEncoder();

const todosPatrones = typeof Iterator?.concat === "function"
  ? [...Iterator.concat(PATRONES_DISENO, PATRONES_ARQ_HTTP)]
  : [...PATRONES_DISENO, ...PATRONES_ARQ_HTTP];

const porId = new Map(todosPatrones.map((item) => [item.id, item]));
const cacheNodos = new Map();
const estado = {
  familia: "todos",
  id: "strategy",
  lang: "web",
  modo: "con",
};

const tabsEl = document.querySelector("#tabs-patrones");
const tituloEl = document.querySelector("#titulo-patron");
const resumenEl = document.querySelector("#resumen-patron");
const diagramaEl = document.querySelector("#diagrama-patron");
const codigoEl = document.querySelector("#codigo-patron");
const notaEl = document.querySelector("#nota-patron");
const estadoEl = document.querySelector("#estado");

function patronesVisibles() {
  if (estado.familia === "todos") return todosPatrones;
  return todosPatrones.filter((p) => p.familia === estado.familia);
}

function pintarTabs() {
  const lista = patronesVisibles();
  if (!lista.some((p) => p.id === estado.id)) {
    estado.id = lista[0].id;
  }

  const botones = lista.map(({ id, titulo }) => {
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

function obtenerNodos(patron, modo) {
  const clave = `${patron.id}:${modo}`;
  const construir = () =>
    patron.diagrama[modo].map(({ rol, texto }) => {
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
  pintarTabs();
  const actual = porId.get(estado.id);

  for (const btn of document.querySelectorAll("[data-familia]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.familia === estado.familia));
  }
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

for (const btn of document.querySelectorAll("[data-familia]")) {
  btn.addEventListener("click", () => {
    estado.familia = btn.dataset.familia;
    renderizar();
  });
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

const idemClaveEl = document.querySelector("#idem-clave");
const idemSalidaEl = document.querySelector("#idem-salida");
idemClaveEl.value = crypto.randomUUID();

document.querySelector("#idem-nueva-clave").addEventListener("click", () => {
  idemClaveEl.value = crypto.randomUUID();
});

document.querySelector("#idem-form").addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const fd = new FormData(evento.currentTarget);
  try {
    const res = await fetch("./api/pedidos.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": String(fd.get("clave")),
      },
      body: JSON.stringify({ importe: Number(fd.get("importe")) }),
    });
    const json = await res.json();
    idemSalidaEl.textContent = `HTTP ${res.status}\n${JSON.stringify(json, null, 2)}`;
  } catch (err) {
    const esError = hasIsError ? Error.isError(err) : err instanceof Error;
    idemSalidaEl.textContent = esError ? err.message : "Arranca php -S localhost:8080 para probar api/pedidos.php.";
  }
});

const opcionesQuiz = [
  { id: "adapter", etiqueta: "Adapter" },
  { id: "observer", etiqueta: "Observer / CustomEvent" },
  { id: "decorator", etiqueta: "Decorator / Middleware" },
  { id: "repository", etiqueta: "Repository" },
  { id: "prg", etiqueta: "Post / Redirect / Get" },
  { id: "idempotency", etiqueta: "Idempotency-Key" },
  { id: "outbox", etiqueta: "Transactional Outbox" },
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
  const reto = RETOS_PATRONES[estadoQuiz.indice];
  estadoQuiz.respondido = false;
  quizMetaEl.textContent = `Reto ${estadoQuiz.indice + 1} de ${RETOS_PATRONES.length} · ${reto.lenguaje}`;
  quizCodigoEl.textContent = reto.codigo;
  delete quizFeedbackEl.dataset.resultado;
  quizFeedbackEl.textContent = "Elige el patrón que encaja mejor con el problema descrito.";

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
  const reto = RETOS_PATRONES[estadoQuiz.indice];
  const acierto = elegida === reto.respuesta;
  estadoQuiz.historial.push(acierto ? 1 : 0);

  for (const btn of quizOpcionesEl.querySelectorAll("button")) {
    btn.disabled = true;
    if (btn.dataset.opcion === reto.respuesta) btn.dataset.estado = "correcta";
  }
  if (!acierto) botonPulsado.dataset.estado = "incorrecta";

  quizFeedbackEl.dataset.resultado = acierto ? "ok" : "error";
  quizFeedbackEl.textContent = `${acierto ? "Correcto." : "No exactamente."} ${reto.motivo} Solución: ${reto.arreglo}`;
  actualizarMarcador();
}

document.querySelector("#quiz-siguiente").addEventListener("click", () => {
  estadoQuiz.indice = (estadoQuiz.indice + 1) % RETOS_PATRONES.length;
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
      patron: actual.id,
      familia: actual.familia,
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

renderizar();
pintarReto();
