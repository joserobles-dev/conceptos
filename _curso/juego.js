document.title=JUEGO.titulo;document.querySelector("h1").textContent=JUEGO.titulo;document.querySelector(".sub").textContent=JUEGO.sub;
const $=s=>document.querySelector(s),h=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.innerHTML=x;return n};
let P={};try{P=JSON.parse(localStorage.getItem(JUEGO.clave)||"{}")}catch(e){}
const guardar=()=>{try{localStorage.setItem(JUEGO.clave,JSON.stringify(P))}catch(e){}};
let n=0,st;
const nuevo=i=>{n=i;st={f:"intro",roto:false,sel:null,col:{},ms:new Set(),malas:new Set(),fallos:0,msg:"",cls:"",ult:null,bloq:false}};
const falla=m=>{st.fallos++;st.msg=m+(st.fallos===1?"<br>💡 "+L[n].pista:"");st.cls="mal"};
function mapa(){const m=$("#mapa");m.replaceChildren();L.forEach((v,i)=>{const lib=i===0||P[i-1],b=h("button","nodo"+(P[i]?" hecho":lib?" ok":"")+(i===n?" ac":""),`<b>${P[i]?"✓":lib?v.l:"🔒"}</b>${v.l}`);b.type="button";b.disabled=!lib;b.setAttribute("aria-label","Nivel "+v.l+(P[i]?", superado":lib?", disponible":", bloqueado"));b.onclick=()=>{nuevo(i);pintar()};if(i)m.append(h("div","tramo"));m.append(b)});
 $("#col").replaceChildren(...L.map((v,i)=>h("div","hueco"+(P[i]?" lleno":""),P[i]?v.l:"?")))}
function elige(c,lv,ok){const w=h("div");w.append(h("p",0,"<b>"+c.q+"</b>"));
 if(c.piezas){const s=h("div","strip");c.piezas.forEach(([id,e,nm])=>{const o=st.ult,t=o&&o.toca&&o.toca.includes(id),a=o&&o.suma===id;s.append(h("div","pieza"+(t?" t":"")+(a?" a":""),`<span>${e}</span><small>${nm}</small>${t?"<i>"+c.marca+"</i>":a?"<i>➕</i>":""}`))});w.append(s)}
 const g=h("div","opciones");
 c.opts.forEach(o=>{const b=h("button",(st.ms.has(o.id)?"sel ":"")+(st.malas.has(o.id)?"ko":"")+(st.hecho===o.id?"bien":""),`<span class="em">${o.e}</span>${o.t}`);b.type="button";b.disabled=st.bloq||st.malas.has(o.id);
  b.onclick=()=>{if(c.multi){st.ms.has(o.id)?st.ms.delete(o.id):st.ms.add(o.id);st.msg="";pintar();return}
   st.ult=o;if(o.ok){st.bloq=true;st.hecho=o.id;st.msg=o.why;st.cls="bien";pintar();setTimeout(()=>{st.bloq=false;st.hecho=null;st.ult=null;st.malas=new Set();ok()},1300)}else{st.malas.add(o.id);falla(o.why||"Prueba otra.");pintar()}};g.append(b)});
 w.append(g);
 if(c.multi){const b=h("button","p","Comprobar");b.type="button";b.onclick=()=>{const bien=c.opts.every(o=>st.ms.has(o.id)===!!o.ok);if(bien){st.ms=new Set();st.msg="¡Eso es! Cada puesto, solo con lo suyo.";st.cls="bien";ok()}else{falla("Algo no cuadra: ¿sobra de verdad todo lo marcado y no falta nada?");pintar()}};w.append(b)}
 return w}
function pintar(){mapa();const e=$("#escena"),lv=L[n];e.replaceChildren();
 if(st.f==="intro"){e.append(h("h2",0,`Nivel ${lv.nom||lv.l} · ${lv.tit}`));const d=h("div","dialogo");d.append(h("div","chef"+(st.roto?" caos":""),lv.chef),h("div","globo",st.roto?lv.i2:lv.i1));e.append(d);
  const b=h("button","p",st.roto?lv.b2:lv.b1);b.type="button";b.onclick=()=>{if(!st.roto){st.roto=true}else{st.f="juego";st.msg=lv.tipo==="reparte"?"Toca una tarea (o arrástrala) y luego su puesto.":"";}pintar()};e.append(b)}
 else if(st.f==="juego"&&lv.tipo==="reparte"){e.append(h("h2",0,"Reparte el trabajo"));const pool=h("div","fichas");
  lv.tareas.forEach(([em,t,p],i)=>{if(st.col[i]!=null)return;const b=h("button","ficha",`<span class="em">${em}</span><span>${t}</span>`);b.type="button";b.draggable=true;b.dataset.id=i;b.setAttribute("aria-pressed",String(st.sel===i));b.onclick=()=>{st.sel=st.sel===i?null:i;st.msg=st.sel!=null?"Ahora toca el puesto al que pertenece.":"";st.cls="";pintar()};b.ondragstart=ev=>{ev.dataTransfer.setData("text/plain",i);st.sel=i};pool.append(b)});
  const ps=h("div","puestos");lv.puestos.forEach(([id,em,nm])=>{const d=h("div","puesto",`<div class="cara">${em}</div><div class="nom">${nm}</div>`);d.tabIndex=0;d.setAttribute("role","button");d.setAttribute("aria-label","Puesto "+nm);d.dataset.p=id;
   lv.tareas.forEach(([e2,t,p],i)=>{if(st.col[i]===id)d.append(h("div","ficha",`<span class="em">${e2}</span><span>${t}</span>`))});
   const col=()=>{if(st.sel==null)return;const t=lv.tareas[st.sel];if(t[2]===id){st.col[st.sel]=id;st.sel=null;st.msg="¡Eso es! Cada tarea, en su sitio.";st.cls="bien";if(Object.keys(st.col).length===lv.tareas.length){st.f="reto";st.msg="";st.cls=""}}else{falla("Ahí no encaja. Piensa: ¿quién necesita esto para hacer su trabajo?")}pintar()};
   d.onclick=col;d.onkeydown=ev=>{if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();col()}};d.ondragover=ev=>{ev.preventDefault();d.classList.add("sobre")};d.ondragleave=()=>d.classList.remove("sobre");d.ondrop=ev=>{ev.preventDefault();col()};ps.append(d)});
  e.append(pool,ps,h("p","aviso "+st.cls,st.msg))}
 else if(st.f==="juego"){e.append(h("h2",0,lv.tit));e.append(elige(lv,lv,()=>{st.f="reto";st.msg="";st.cls="";st.ms=new Set();st.ult=null;pintar()}),h("p","aviso "+st.cls,st.msg))}
 else if(st.f==="reto"){e.append(h("h2",0,"Un último reto"));e.append(elige(lv.reto,lv,()=>{st.f="fin";const s=st.fallos===0?3:st.fallos<=2?2:1;P[n]=Math.max(P[n]||0,s);guardar();pintar()}),h("p","aviso "+st.cls,st.msg))}
 else{const s=st.fallos===0?3:st.fallos<=2?2:1;e.append(h("h2",0,`¡Nivel ${lv.nom||lv.l} superado!`),h("div","estrellas","★".repeat(s)+'<span style="opacity:.3">'+"★".repeat(3-s)+"</span>"),h("div","carta",`<div class="letra">${lv.l}</div><div class="trio">${lv.carta[0]}</div><p>${lv.carta[1]}</p>`));
  const a=h("div","acc"),r=h("button",0,"Repetir nivel");r.type="button";r.onclick=()=>{nuevo(n);pintar()};a.append(r);
  const sg=h("button","p",n<L.length-1?"Siguiente nivel: "+L[n+1].l:JUEGO.fin);sg.type="button";sg.disabled=n>=L.length-1;sg.onclick=()=>{nuevo(n+1);pintar()};a.append(sg);e.append(a);
  const d=h("details",0,"<summary>Ver cómo se escribe en código (opcional)</summary>"),pre=h("pre");pre.textContent=lv.cod;d.append(pre,h("p",0,lv.exp));e.append(d)}}
nuevo(0);pintar();
