import { CONCEPTOS_KY } from "./ky-data.js";
import { RETOS_KY_WEB, RETOS_KY_PHP } from "./ky-quiz.js";

const hasGetOrInsert = typeof Map.prototype.getOrInsertComputed === "function";
const hasBytesBase64 = typeof Uint8Array.prototype.toBase64 === "function";
const hasIsError = typeof Error.isError === "function";
const hasSumPrecise = typeof Math.sumPrecise === "function";
const encoder = new TextEncoder();

const porId = new Map(CONCEPTOS_KY.map((item) => [item.id, item]));
const cacheNodos = new Map();
const estado = { id: "kiss-nativo", lang: "web", modo: "simple" };

const tabsEl = document.querySelector("#tabs-ky");
const tituloEl = document.querySelector("#titulo-ky");
const resumenEl = document.querySelector("#resumen-ky");
const diagramaEl = document.querySelector("#diagrama-ky");
const codigoEl = document.querySelector("#codigo-ky");
const notaEl = document.querySelector("#nota-ky");
const estadoEl = document.querySelector("#estado");

function crearTabs() {
  const botones = CONCEPTOS_KY.map(({ id, titulo }) => {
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

function obtenerNodos(concepto, modo) {
  const clave = `${concepto.id}:${modo}`;
  const construir = () =>
    concepto.diagrama[modo].map(({ rol, texto }) => {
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

const kySalida = document.querySelector("#ky-salida");
document.querySelector("#ky-form").addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const fd = new FormData(evento.currentTarget);
  try {
    const res = await fetch("./api/presupuesto.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subtotal: Number(fd.get("subtotal")) }),
    });
    const json = await res.json();
    kySalida.textContent = `HTTP ${res.status}\n${JSON.stringify(json, null, 2)}`;
  } catch (err) {
    const esError = hasIsError ? Error.isError(err) : err instanceof Error;
    kySalida.textContent = esError ? err.message : "Arranca php -S localhost:8080 para probar el endpoint.";
  }
});

const retos = typeof Iterator?.concat === "function"
  ? [...Iterator.concat(RETOS_KY_WEB, RETOS_KY_PHP)]
  : [...RETOS_KY_WEB, ...RETOS_KY_PHP];

const opcionesQuiz = [
  { id: "kiss", etiqueta: "Rompe KISS (complejidad innecesaria)" },
  { id: "yagni", etiqueta: "Rompe YAGNI (código para futuro ficticio)" },
  { id: "ok", etiqueta: "Ya es simple y suficiente" },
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
  const reto = retos[estadoQuiz.indice];
  estadoQuiz.respondido = false;
  quizMetaEl.textContent = `Reto ${estadoQuiz.indice + 1} de ${retos.length} · ${reto.lenguaje}`;
  quizCodigoEl.textContent = reto.codigo;
  delete quizFeedbackEl.dataset.resultado;
  quizFeedbackEl.textContent = "Identifica si el problema principal es KISS, YAGNI o si el código ya está bien resuelto.";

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
  const reto = retos[estadoQuiz.indice];
  const acierto = elegida === reto.respuesta;
  estadoQuiz.historial.push(acierto ? 1 : 0);

  for (const btn of quizOpcionesEl.querySelectorAll("button")) {
    btn.disabled = true;
    if (btn.dataset.opcion === reto.respuesta) btn.dataset.estado = "correcta";
  }
  if (!acierto) botonPulsado.dataset.estado = "incorrecta";

  quizFeedbackEl.dataset.resultado = acierto ? "ok" : "error";
  quizFeedbackEl.textContent = `${acierto ? "Correcto." : "No exactamente."} ${reto.motivo} Recomendación: ${reto.arreglo}`;
  actualizarMarcador();
}

document.querySelector("#quiz-siguiente").addEventListener("click", () => {
  estadoQuiz.indice = (estadoQuiz.indice + 1) % retos.length;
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
      concepto: actual.id,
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
