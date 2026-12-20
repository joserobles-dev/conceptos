import { PRINCIPIOS } from "./data.js";

const hasGetOrInsert = typeof Map.prototype.getOrInsertComputed === "function";
const hasBytesBase64 = typeof Uint8Array.prototype.toBase64 === "function";
const hasIsError = typeof Error.isError === "function";
const encoder = new TextEncoder();

// Iterator.concat() (ES2026) une la secuencia de pestañas en orden
const secuencia = typeof Iterator?.concat === "function"
  ? [...Iterator.concat(PRINCIPIOS.slice(0, 3), PRINCIPIOS.slice(3))]
  : PRINCIPIOS;

const porLetra = new Map();
for (const item of secuencia) {
  porLetra.set(item.letra, item);
}

const cacheNodos = new Map();
const estado = {
  letra: "S",
  lang: "web",
  modo: "bueno",
};

const tabsEl = document.querySelector("#tabs-solid");
const tituloEl = document.querySelector("#titulo-principio");
const resumenEl = document.querySelector("#resumen-principio");
const diagramaEl = document.querySelector("#diagrama");
const codigoEl = document.querySelector("#codigo");
const notaEl = document.querySelector("#nota-clave");
const estadoEl = document.querySelector("#estado");

function crearBotonesTabs() {
  const botones = secuencia.map(({ letra, nombre }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.letra = letra;
    btn.textContent = `${letra} · ${nombre.split(" (")[0]}`;
    btn.addEventListener("click", () => {
      estado.letra = letra;
      renderizar();
    });
    return btn;
  });
  tabsEl.replaceChildren(...botones);
}

function obtenerNodosDiagrama(principio, modo) {
  const clave = `${principio.letra}:${modo}`;
  const construir = () =>
    principio.diagrama[modo].map(({ rol, texto }) => {
      const caja = document.createElement("div");
      caja.className = "nodo";
      const etiqueta = document.createElement("small");
      etiqueta.textContent = rol;
      const cuerpo = document.createElement("strong");
      cuerpo.textContent = texto;
      caja.replaceChildren(etiqueta, cuerpo);
      return caja;
    });

  if (hasGetOrInsert) {
    return cacheNodos.getOrInsertComputed(clave, construir);
  }
  if (!cacheNodos.has(clave)) {
    cacheNodos.set(clave, construir());
  }
  return cacheNodos.get(clave);
}

function renderizar() {
  const actual = porLetra.get(estado.letra);

  for (const btn of tabsEl.querySelectorAll("button")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.letra === estado.letra));
  }
  for (const btn of document.querySelectorAll("[data-lang]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === estado.lang));
  }
  for (const btn of document.querySelectorAll("[data-modo]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.modo === estado.modo));
  }

  tituloEl.textContent = `${actual.letra} — ${actual.nombre}`;
  resumenEl.textContent = actual.resumen;
  diagramaEl.dataset.modo = estado.modo;
  diagramaEl.replaceChildren(...obtenerNodosDiagrama(actual, estado.modo));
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

document.querySelector("#btn-exportar").addEventListener("click", async () => {
  try {
    const actual = porLetra.get(estado.letra);
    const ficha = JSON.stringify({
      principio: actual.letra,
      lenguaje: estado.lang,
      modo: estado.modo,
      codigo: actual[estado.lang][estado.modo],
    });
    const bytes = encoder.encode(ficha);
    const salida = hasBytesBase64 ? bytes.toBase64() : ficha;
    await navigator.clipboard.writeText(salida);
    estadoEl.textContent = hasBytesBase64 ? "Copiado en Base64." : "Copiado en JSON.";
  } catch (err) {
    const esError = hasIsError ? Error.isError(err) : err instanceof Error;
    estadoEl.textContent = esError ? err.message : "No se pudo copiar.";
  }
});

const dipForm = document.querySelector("#dip-form");
const dipSalida = document.querySelector("#dip-salida");

async function cargarCatalogoPhp() {
  const res = await fetch("./api/solid.php?accion=ejemplos");
  const datos = await res.json();
  return Object.entries(datos.principios ?? {});
}

// Array.fromAsync() (ES2026) consume el iterable de entradas si está disponible
const catalogoCargado = typeof Array.fromAsync === "function"
  ? await Array.fromAsync(await cargarCatalogoPhp().catch(() => []))
  : [];

if (catalogoCargado.length > 0) {
  dipSalida.textContent = `Endpoint activo (${catalogoCargado.length} principios servidos desde PHP).`;
}

dipForm?.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const formData = new FormData(dipForm);
  const carga = {
    adaptador: String(formData.get("adaptador")),
    importe: Number(formData.get("importe")),
  };

  try {
    const res = await fetch("./api/solid.php?accion=validar-dip", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(carga),
    });
    const json = await res.json();
    dipSalida.textContent = `HTTP ${res.status}\n${JSON.stringify(json, null, 2)}`;
  } catch (err) {
    const esError = hasIsError ? Error.isError(err) : err instanceof Error;
    dipSalida.textContent = esError ? err.message : "Error al contactar con PHP.";
  }
});

import { RETOS_WEB, RETOS_PHP } from "./quiz-data.js";

const retos = typeof Iterator?.concat === "function"
  ? [...Iterator.concat(RETOS_WEB, RETOS_PHP)]
  : [...RETOS_WEB, ...RETOS_PHP];

const hasSumPrecise = typeof Math.sumPrecise === "function";
const letrasSolid = ["S", "O", "L", "I", "D"];

const quizMarcadorEl = document.querySelector("#quiz-marcador");
const quizMetaEl = document.querySelector("#quiz-meta");
const quizCodigoEl = document.querySelector("#quiz-codigo");
const quizOpcionesEl = document.querySelector("#quiz-opciones");
const quizFeedbackEl = document.querySelector("#quiz-feedback");
const quizSiguienteEl = document.querySelector("#quiz-siguiente");
const quizReiniciarEl = document.querySelector("#quiz-reiniciar");

const estadoQuiz = {
  indice: 0,
  respondido: false,
  historial: [],
};

function calcularPorcentaje(historial) {
  if (historial.length === 0) return 0;
  const aciertos = hasSumPrecise
    ? Math.sumPrecise(historial)
    : historial.reduce((acc, n) => acc + n, 0);
  return Math.round((aciertos / historial.length) * 100);
}

function actualizarMarcador() {
  const aciertos = estadoQuiz.historial.filter((n) => n === 1).length;
  const total = estadoQuiz.historial.length;
  const pct = calcularPorcentaje(estadoQuiz.historial);
  quizMarcadorEl.textContent = `Aciertos: ${aciertos} / ${total} (${pct}%)`;
}

function pintarReto() {
  const reto = retos[estadoQuiz.indice];
  estadoQuiz.respondido = false;

  quizMetaEl.textContent = `Reto ${estadoQuiz.indice + 1} de ${retos.length} · ${reto.lenguaje}`;
  quizCodigoEl.textContent = reto.codigo;
  delete quizFeedbackEl.dataset.resultado;
  quizFeedbackEl.textContent = "Elige una letra (S, O, L, I o D) para comprobar tu respuesta.";

  const botones = letrasSolid.map((letra) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = letra;
    btn.addEventListener("click", () => responderReto(letra, btn));
    return btn;
  });

  quizOpcionesEl.replaceChildren(...botones);
  actualizarMarcador();
}

function responderReto(elegida, botonPulsado) {
  if (estadoQuiz.respondido) return;
  estadoQuiz.respondido = true;

  const reto = retos[estadoQuiz.indice];
  const acierto = elegida === reto.respuesta;
  estadoQuiz.historial.push(acierto ? 1 : 0);

  for (const btn of quizOpcionesEl.querySelectorAll("button")) {
    btn.disabled = true;
    if (btn.textContent === reto.respuesta) {
      btn.dataset.estado = "correcta";
    }
  }
  if (!acierto) {
    botonPulsado.dataset.estado = "incorrecta";
  }

  quizFeedbackEl.dataset.resultado = acierto ? "ok" : "error";
  quizFeedbackEl.textContent = acierto
    ? `Correcto (${reto.respuesta}). ${reto.motivo} Cómo corregirlo: ${reto.arreglo}`
    : `Rompe ${reto.respuesta}, no ${elegida}. ${reto.motivo} Cómo corregirlo: ${reto.arreglo}`;

  actualizarMarcador();
}

quizSiguienteEl?.addEventListener("click", () => {
  estadoQuiz.indice = (estadoQuiz.indice + 1) % retos.length;
  pintarReto();
});

quizReiniciarEl?.addEventListener("click", () => {
  estadoQuiz.indice = 0;
  estadoQuiz.historial = [];
  pintarReto();
});

if (quizOpcionesEl) {
  pintarReto();
}

crearBotonesTabs();
renderizar();
