const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
const K=s=>`lab:${document.body.dataset.clave||"curso"}:${s}`;
const lg=k=>{try{return localStorage.getItem(k)}catch{return null}},sl=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const base=new URL("./",location.href);
const{EJ,NIVELES,MODULO}=await import(new URL("ejercicios.js",base));
const hechos=new Set(JSON.parse(lg(K("hechos"))||"[]"));
const prog=()=>document.querySelector("#prog").textContent=`${hechos.size} de ${EJ.length} ejercicios superados`;
const corre=async l=>{const o=[];for(const[nombre,f]of l){try{const v=await f();o.push({nombre,ok:v===true,detalle:v===true?"":String(v)})}catch(e){o.push({nombre,ok:false,detalle:e.message})}}return o};
async function js(ex,c){let m;try{m=await import(URL.createObjectURL(new Blob([c],{type:"text/javascript"})))}catch(e){return[{nombre:"Cargar tu código",ok:false,detalle:e.message}]}
 const t=(await import(new URL("tests/"+ex.test+".js",base))).default;return corre(t(m,{dom:()=>document.createElement("p"),src:c}))}
async function css(ex,c){const s=ex.spec,fr=document.createElement("iframe");fr.style.cssText="position:absolute;left:-9999px;width:300px;height:200px";fr.srcdoc=`<style>${c}</style>${s.html}`;document.body.append(fr);await new Promise(r=>fr.onload=r);
 const d=fr.contentDocument,w=fr.contentWindow,root=d.documentElement,v=s.variable,def=v?w.getComputedStyle(root).getPropertyValue(v).trim():"";if(v)root.style.setProperty(v,"red");
 const g=(q,p)=>w.getComputedStyle(d.querySelector(q))[p],reglas=[...d.styleSheets].flatMap(h=>[...h.cssRules]);
 const out=await corre([...(v?[[`Define ${v} en :root`,()=>def!==""||`Falta la variable ${v} en :root.`]]:[]),
  ...s.checks.map(([n,q,p,e="rgb(255, 0, 0)"])=>[n,()=>g(q,p)===e||(v?`Cambiar la variable no cambia ${q}.`:`${q}: se esperaba ${e}.`)]),
  ...(s.sinRepetir||[]).map(([f,p])=>[`${f} no repite ${p}`,()=>!reglas.some(r=>r.selectorText?.includes(f)&&r.style.getPropertyValue(p))||`Las variantes solo cambian lo que las distingue: quita ${p} de ${f}.`])]);fr.remove();return out}
async function php(ex,c){try{const r=await fetch("?php=1&t="+ex.test,{method:"POST",headers:{"Content-Type":"application/json","X-Lab":"1"},body:JSON.stringify({codigo:c})});return(await r.json()).res}catch{return[{nombre:"Ejecutar PHP",ok:false,detalle:"Abre esta página desde un servidor con PHP (XAMPP o php -S)."}]}}
const T={
clasifica(ex,box){const f=ex.lineas.map(([c,t])=>{const r=el("div","fila"),s=el("select");s.append(new Option("¿Qué hace?",""),...ex.etiquetas.map(e=>new Option(e,e)));r.append(el("code",0,c),s);box.append(r);return{r,s,t}});
 return async()=>f.map(({r,s,t},i)=>{const ok=s.value===t;r.dataset.ok=String(ok);return{nombre:"Línea "+(i+1),ok}})},
huecos(ex,box){const pre=el("pre"),sel=[];ex.codigo.split("___").forEach((t,i,a)=>{pre.append(t);if(i<a.length-1){const s=el("select");s.append(new Option("…",""),...ex.huecos[i].o.map(o=>new Option(o,o)));sel.push(s);pre.append(s)}});box.append(pre);
 return async()=>sel.map((s,i)=>{const h=ex.huecos[i],ok=s.value===h.o[h.c];s.dataset.ok=String(ok);return{nombre:"Hueco "+(i+1),ok}})},
codigo(ex,box){const ta=el("textarea"),k=K("borrador:"+ex.id);ta.spellcheck=false;ta.setAttribute("aria-label","Editor de código");
 fetch(new URL(ex.archivo,base)).then(r=>r.text()).then(t=>{ta.dataset.orig=t;ta.value=lg(k)??t});
 ta.onkeydown=e=>{if(e.key==="Tab"&&!e.shiftKey){e.preventDefault();ta.setRangeText("  ",ta.selectionStart,ta.selectionEnd,"end")}};ta.oninput=()=>sl(k,ta.value);
 const rb=el("button",0,"Restaurar original");rb.onclick=()=>{ta.value=ta.dataset.orig;sl(k,ta.value)};box.append(ta,el("p","sub","Tab inserta espacios. Tu borrador se guarda solo en este navegador."),rb);
 return async()=>({js,css,php})[ex.run](ex,ta.value)}};
function tarjeta(ex){const d=el("details","card"),sm=el("summary",0,(hechos.has(ex.id)?"✓ ":"")+ex.titulo+" · "+ex.lang),box=el("div"),sal=el("div"),pis=el("div");d.append(sm,el("p",0,ex.enunciado),box);
 const comprobar=T[ex.tipo](ex,box),bc=el("button","p","Comprobar"),bp=el("button",0,`Pedir pista (1/${ex.pistas.length})`);let n=0;
 bc.onclick=async()=>{sal.replaceChildren(el("p",0,"Comprobando…"));const it=await comprobar(),ok=it.every(i=>i.ok),bien=it.filter(i=>i.ok).length;
  const ul=el("ul");if(ex.tipo==="codigo")for(const i of it){const li=el("li",i.ok?"ok":"ko",(i.ok?"✓ ":"✗ ")+i.nombre);if(!i.ok&&i.detalle)li.append(el("div","det",i.detalle));ul.append(li)}
  sal.replaceChildren(el("p","res "+(ok?"ok":""),ok?"¡Superado! "+ex.cierre:`${bien} de ${it.length} correctas. Revisa las marcadas en rojo.`),ul);
  if(ok){hechos.add(ex.id);sl(K("hechos"),JSON.stringify([...hechos]));sm.textContent="✓ "+ex.titulo+" · "+ex.lang;prog()}};
 bp.onclick=()=>{if(n<ex.pistas.length){pis.append(el(n===ex.pistas.length-1&&ex.tipo==="codigo"?"pre":"p",0,ex.pistas[n]));n++;bp.textContent=n<ex.pistas.length?`Pedir pista (${n+1}/${ex.pistas.length})`:"Sin más pistas"}};
 d.append(bc,bp,sal,pis);return d}
const app=document.querySelector("#app"),tabs=el("div","grupos"),cont=el("div");
if(!["localhost","127.0.0.1","::1"].includes(location.hostname)){
 const av=document.createElement("details");av.className="card";
 av.innerHTML=`<summary>🔒 Estás en un servidor público: ¿por qué los ejercicios de escribir PHP no se ejecutan aquí?</summary>
 <p>Dejar que cualquier visitante ejecute código PHP en un servidor público sería como dejar que cualquiera entre en la cocina del restaurante a encender los fogones. Por seguridad, aquí funcionan el restaurante, la galería, observar, completar y los retos de <strong>JS</strong> y <strong>CSS</strong>; los de <strong>escribir PHP</strong> solo corren en tu propio ordenador.</p>
 <p><strong>Cómo probar los retos de PHP paso a paso (sin saber programar):</strong></p>
 <ol><li>Descarga o descomprime la carpeta <code>conceptos</code> dentro de <code>C:\\xampp\\htdocs\\</code> (o la carpeta <code>htdocs</code> de tu XAMPP).</li>
 <li>Abre <strong>XAMPP Control Panel</strong> y pulsa <strong>Start</strong> en <strong>Apache</strong>.</li>
 <li>Abre tu navegador y entra en <code>http://localhost/conceptos/curso.html</code>.</li>
 <li>Vuelve a este paso <strong>3 · Practicar</strong> y pulsa <em>Comprobar</em> en cualquier ejercicio PHP.</li></ol>`;
 app.append(av);
}
app.append(tabs,cont);
const con=g=>EJ.some(e=>e.grupo===g.id);
function mostrar(gid){cont.replaceChildren();for(const b of tabs.children)b.setAttribute("aria-pressed",String(b.dataset.g===gid));
 for(const n of NIVELES){const l=EJ.filter(e=>e.grupo===gid&&e.nivel===n.id);if(!l.length)continue;const s=el("section");s.append(el("h2",0,n.t),el("p","sub",n.d),...l.map(tarjeta));cont.append(s)}}
for(const g of MODULO.grupos){const b=el("button",0,g.t+(con(g)?"":" (pronto)"));b.dataset.g=g.id;b.disabled=!con(g);b.onclick=()=>mostrar(g.id);tabs.append(b)}
const g0=MODULO.grupos.find(con);if(g0)mostrar(g0.id);else cont.append(el("p","sub","Los ejercicios de este módulo llegan pronto."));prog();
