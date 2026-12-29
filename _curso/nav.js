// Barra de navegación compartida e intuitiva para todo el sitio (portal + curso paso a paso)
const TEMAS = [
  { id: "concepto-solid", icon: "🧩", nombre: "SOLID", desc: "Repartir responsabilidades" },
  { id: "concepto-dry", icon: "🎯", nombre: "DRY", desc: "No repetir conocimiento" },
  { id: "concepto-kiss-yagni", icon: "✨", nombre: "KISS y YAGNI", desc: "Simplicidad sin excesos" },
  { id: "conceto-patrones", icon: "🏛️", nombre: "Patrones", desc: "Soluciones probadas" },
  { id: "concepto-arquitectura", icon: "🗺️", nombre: "Arquitectura", desc: "Organizar el proyecto" },
];

function detectarContexto() {
  const path = location.pathname.replace(/\\/g, "/");
  const idxConceptos = path.lastIndexOf("/conceptos/");
  const rel = idxConceptos !== -1 ? path.slice(idxConceptos + "/conceptos/".length) : path.replace(/^\/+/, "");
  const partes = rel.split("/").filter(Boolean);

  const tema = TEMAS.find((t) => partes[0] === t.id) || null;
  const enCurso = partes[1] === "curso";
  const archivo = partes[partes.length - 1] || "";

  let paso = "Guía visual";
  let nivelRaiz = "./";
  if (tema && enCurso) {
    nivelRaiz = "../../";
    if (archivo === "restaurante.html") paso = "1 · Entender (Restaurante)";
    else if (archivo === "galeria.html") paso = "2 · Reconocer (Casos reales)";
    else paso = "3 · Practicar (Laboratorio)";
  } else if (tema) {
    nivelRaiz = "../";
    paso = "Guía visual";
  } else if (archivo === "curso.html") {
    paso = "Curso paso a paso";
  } else {
    paso = "Inicio";
  }

  return { tema, enCurso, paso, nivelRaiz, archivo };
}

function inyectarEstilos() {
  if (document.getElementById("nav-global-css")) return;
  const st = document.createElement("style");
  st.id = "nav-global-css";
  st.textContent = `
    .nav-global {
      width: 100%;
      background: #ffffff;
      border: 1px solid #d9e1ec;
      border-radius: 14px;
      padding: 10px 14px;
      margin-bottom: 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-family: system-ui, -apple-system, sans-serif;
      color: #1e293b;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
      box-sizing: border-box;
    }
    @media (prefers-color-scheme: dark) {
      body:not([data-tema-claro]) .nav-global {
        background: #1e293b;
        border-color: #334155;
        color: #f1f5f9;
      }
      body:not([data-tema-claro]) .nav-global .ng-btn {
        background: #0f172a;
        border-color: #334155;
        color: #e2e8f0;
      }
      body:not([data-tema-claro]) .nav-global .ng-btn:hover {
        border-color: #60a5fa;
      }
      body:not([data-tema-claro]) .nav-global .ng-migas {
        color: #94a3b8;
      }
      body:not([data-tema-claro]) .nav-global .ng-migas a {
        color: #93c5fd;
      }
      body:not([data-tema-claro]) .nav-global select {
        background: #0f172a;
        border-color: #334155;
        color: #f1f5f9;
      }
    }
    .ng-fila {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .ng-izq, .ng-der {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .ng-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 999px;
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      color: #1e293b;
      text-decoration: none;
      font-size: 0.88rem;
      font-weight: 600;
      transition: border-color 0.15s, background 0.15s;
    }
    .ng-btn:hover { border-color: #2563eb; background: #eff6ff; }
    .ng-btn.activo {
      background: #1d4e89;
      border-color: #1d4e89;
      color: #ffffff;
    }
    .ng-btn.pri {
      background: #0f766e;
      border-color: #0f766e;
      color: #ffffff;
    }
    .ng-btn.pri:hover { background: #0d9488; border-color: #0d9488; }
    .ng-select {
      padding: 6px 10px;
      border-radius: 999px;
      border: 1px solid #cbd5e1;
      background: #f8fafc;
      color: #1e293b;
      font-size: 0.86rem;
      font-weight: 500;
      cursor: pointer;
    }
    .ng-migas {
      font-size: 0.82rem;
      color: #64748b;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }
    .ng-migas a {
      color: #1d4e89;
      text-decoration: none;
      font-weight: 600;
    }
    .ng-migas a:hover { text-decoration: underline; }
    .cta-curso {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 16px;
      border-radius: 12px;
      border: 1px solid #99f6e4;
      background: linear-gradient(135deg, #f0fdfa 0%, #eff6ff 100%);
      color: #0f172a;
      margin-top: 4px;
    }
    .cta-curso strong { display: block; font-size: 0.96rem; }
    .cta-curso span { font-size: 0.86rem; color: #334155; }
    .cta-curso a {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: 10px;
      background: #0f766e;
      color: #ffffff;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
      white-space: nowrap;
    }
    .cta-curso a:hover { background: #0d9488; }
    .ng-aviso-file {
      background: #fef3c7;
      border: 1px solid #f59e0b;
      color: #78350f;
      border-radius: 10px;
      padding: 8px 12px;
      font-size: 0.85rem;
    }
    .ng-glosario {
      border-top: 1px solid #e2e8f0;
      padding-top: 8px;
      font-size: 0.84rem;
      display: grid;
      gap: 6px;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    }
    .ng-glosario[hidden] { display: none; }
    .ng-glosario div {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 6px 8px;
      color: #334155;
    }
    .b64-info {
      margin-top: 8px;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      padding: 10px 14px;
      color: #1e293b;
      font-size: 0.88rem;
    }
    .b64-info summary {
      cursor: pointer;
      font-weight: 600;
      color: #1d4e89;
    }
    .b64-flujo {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 10px;
      align-items: center;
      margin-top: 10px;
    }
    @media (max-width: 640px) {
      .b64-flujo { grid-template-columns: 1fr; }
      .b64-flecha { text-align: center; }
    }
    .b64-caja {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 8px 10px;
    }
    .b64-caja strong { display: block; margin-bottom: 4px; font-size: 0.84rem; }
    .b64-caja code {
      display: block;
      font-size: 0.78rem;
      color: #334155;
      word-break: break-all;
      background: #f1f5f9;
      padding: 4px 6px;
      border-radius: 6px;
    }
    .b64-flecha { font-size: 1.3rem; font-weight: 700; color: #0f766e; }
  `;
  document.head.append(st);
}

function montarNav() {
  const main = document.querySelector("main") || document.body;
  if (!main || document.querySelector(".nav-global")) return;

  inyectarEstilos();
  const ctx = detectarContexto();
  const r = ctx.nivelRaiz;

  const nav = document.createElement("nav");
  nav.className = "nav-global";
  nav.setAttribute("aria-label", "Navegación principal");

  const opciones = TEMAS.map((t) => {
    const sel = ctx.tema && ctx.tema.id === t.id ? "selected" : "";
    return `<option value="${t.id}" ${sel}>${t.icon} ${t.nombre} · ${t.desc}</option>`;
  }).join("");

  const esInicio = !ctx.tema && ctx.archivo !== "curso.html";
  const esCursoHome = !ctx.tema && ctx.archivo === "curso.html";

  let migas = `<a href="${r}index.html">🏠 Inicio</a>`;
  if (esCursoHome) {
    migas += ` <span>›</span> <span>🍽️ Curso paso a paso</span>`;
  } else if (ctx.tema && ctx.enCurso) {
    migas += ` <span>›</span> <a href="${r}curso.html">🍽️ Curso paso a paso</a>`;
    migas += ` <span>›</span> <a href="${r}${ctx.tema.id}/">${ctx.tema.icon} ${ctx.tema.nombre}</a>`;
    migas += ` <span>›</span> <span>${ctx.paso}</span>`;
  } else if (ctx.tema) {
    migas += ` <span>›</span> <span>${ctx.tema.icon} ${ctx.tema.nombre}</span>`;
    migas += ` <span>›</span> <span>Guía visual</span>`;
  }

  nav.innerHTML = `
    <div class="ng-fila">
      <div class="ng-izq">
        <a class="ng-btn ${esInicio ? "activo" : ""}" href="${r}index.html">🏠 Inicio</a>
        <a class="ng-btn ${esCursoHome || ctx.enCurso ? "pri" : ""}" href="${r}curso.html">🍽️ Curso paso a paso</a>
        ${ctx.tema && !ctx.enCurso ? `<a class="ng-btn" href="./curso/">▶ Empezar ${ctx.tema.nombre} paso a paso</a>` : ""}
        ${ctx.tema && ctx.enCurso ? `<a class="ng-btn" href="../">👀 Ver guía visual de ${ctx.tema.nombre}</a>` : ""}
      </div>
      <div class="ng-der">
        <button type="button" class="ng-btn" id="ng-btn-glosario" aria-expanded="false">📖 Glosario</button>
        <select class="ng-select" aria-label="Ir a otro concepto">
          <option value="">Ir a otro concepto…</option>
          ${opciones}
        </select>
      </div>
    </div>
    ${location.protocol === "file:" ? `<div class="ng-aviso-file">⚠️ Estás abriendo este archivo desde tu carpeta. Para que funcionen todos los juegos y pruebas PHP, ábrelo desde XAMPP en <strong>http://localhost/conceptos/</strong>.</div>` : ""}
    <div class="ng-glosario" id="ng-glosario" hidden>
      <div><strong>API / Endpoint:</strong> la «ventanilla» por la que una parte del programa pide datos o acciones a otra.</div>
      <div><strong>SQL:</strong> el lenguaje para guardar y buscar datos en tablas (como una hoja de cálculo gigante).</div>
      <div><strong>JSON:</strong> un formato de texto ordenado para intercambiar datos entre pantalla y servidor.</div>
      <div><strong>GET / POST:</strong> GET es «pedir ver algo»; POST es «enviar un formulario o crear algo».</div>
      <div><strong>Caché:</strong> guardar una copia rápida de un resultado para no recalcularlo cada vez.</div>
      <div><strong>Test / Prueba:</strong> un pequeño robot que comprueba automáticamente que nada se ha roto.</div>
    </div>
    <div class="ng-migas" aria-label="Ruta actual">${migas}</div>
  `;

  const btnGlosario = nav.querySelector("#ng-btn-glosario");
  const panelGlosario = nav.querySelector("#ng-glosario");
  btnGlosario.addEventListener("click", () => {
    const abierto = !panelGlosario.hidden;
    panelGlosario.hidden = abierto;
    btnGlosario.setAttribute("aria-expanded", String(!abierto));
  });

  nav.querySelector("select").addEventListener("change", (e) => {
    const id = e.target.value;
    if (!id) return;
    if (ctx.enCurso) {
      const dest = ctx.archivo === "restaurante.html" || ctx.archivo === "galeria.html" ? ctx.archivo : "";
      location.href = `${r}${id}/curso/${dest}`;
    } else {
      location.href = `${r}${id}/`;
    }
  });

  main.prepend(nav);

  const btnExportar = document.querySelector("#btn-exportar");
  const pie = btnExportar?.closest("footer");
  if (btnExportar && pie && !document.querySelector(".b64-info")) {
    const info = document.createElement("details");
    info.className = "b64-info";
    info.innerHTML = `
      <summary>ℹ️ ¿Para qué sirve «Copiar ficha en Base64 (ES2026)»?</summary>
      <p style="margin:8px 0 6px"><strong>¿Para qué querrías hacer esto?</strong> Si solo estás aprendiendo, <em>no necesitas usarlo</em>: es sobre todo una demostración de una novedad de JavaScript 2026. En la práctica sirve cuando quieres enviar o guardar una ficha con código y saltos de línea en un sitio donde se rompería el formato (por ejemplo, dentro de una URL, un formulario o una herramienta automática): al pasarla a Base64 queda en <strong>una sola línea de letras y números</strong> que no se descuadra nunca y luego se puede volver a leer tal cual.</p>
      <div class="b64-flujo">
        <div class="b64-caja">
          <strong>📄 Tienes esto (la ficha visible)</strong>
          <code>{ "tema": "...", "lang": "web", "codigo": "..." }</code>
        </div>
        <div class="b64-flecha">→</div>
        <div class="b64-caja">
          <strong>📋 Obtienes esto (en tu portapapeles)</strong>
          <code id="b64-preview">eyJ0ZW1hIjoiRFJZIiwibGFuZyI6IndlYiIsImNvZGlnbyI6Ii4uLiJ9</code>
        </div>
      </div>
    `;
    pie.insertAdjacentElement("afterend", info);
    btnExportar.addEventListener("click", () => {
      info.open = true;
      setTimeout(async () => {
        try {
          const txt = await navigator.clipboard.readText();
          if (txt) document.querySelector("#b64-preview").textContent = txt.length > 56 ? txt.slice(0, 56) + "…" : txt;
        } catch {}
      }, 150);
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", montarNav);
} else {
  montarNav();
}
