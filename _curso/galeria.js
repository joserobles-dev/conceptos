document.title=GAL.titulo;document.querySelector("h1").textContent=GAL.titulo;document.querySelector(".sub").textContent=GAL.sub;

const $=s=>document.querySelector(s),h=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.innerHTML=x;return n};
let P={};try{P=JSON.parse(localStorage.getItem(GAL.clave)||"{}")}catch(e){}
const guardar=()=>{try{localStorage.setItem(GAL.clave,JSON.stringify(P))}catch(e){}};
const orden=l=>{const g={};l.forEach(c=>(g[c.id[0]]=g[c.id[0]]||[]).push(c));const ks=Object.keys(g),o=[];for(let i=0;ks.some(k=>g[k][i]);i++)ks.forEach(k=>{if(g[k][i])o.push(g[k][i])});return o};
const lista=()=>orden(CASOS.filter(c=>c.nivel===nv));
let nv=1,i=0;const E={};
const est=c=>E[c.id]=E[c.id]||({ml:new Set(),mf:new Set(),lo:!!P[c.id],fo:!!P[c.id],f:P[c.id]?P[c.id].f:0});
function pintar(){const L=lista(),c=L[i],e=est(c);
 $("#niveles").replaceChildren(...GAL.niveles.map(([n,t])=>{const T=CASOS.filter(x=>x.nivel===n),d=T.filter(x=>P[x.id]).length,b=h("button",0,`Nivel ${n} · ${t} (${d}/${T.length})`);b.type="button";b.setAttribute("aria-pressed",String(n===nv));b.disabled=!T.length;b.onclick=()=>{nv=n;i=0;pintar()};return b}));
 $("#puntos").replaceChildren(...L.map((x,k)=>{const s=est(x),b=h("button",(k===i?"ac ":"")+(s.fo?(s.f?"ko":"ok"):""),k+1);b.type="button";b.setAttribute("aria-label","Caso "+(k+1));b.onclick=()=>{i=k;pintar()};return b}));
 const w=$("#carta");w.replaceChildren(h("div","cab",`<span class="em">${c.e}</span><h2>${c.t}</h2>`),Object.assign(h("div","escena"),{textContent:c.esc}));
 if(c.src){const p=h("pre");p.textContent=c.src;w.append(p)}
 w.append(h("p",0,"<b>"+GAL.pregunta+"</b>"));
 const ls=h("div","letras");GAL.letras.forEach(([l,s])=>{const b=h("button",e.ml.has(l)?"ko":e.lo&&l===c.l?"bien":"",`<b>${(GAL.icono&&GAL.icono[l])||(l==="N"?"✓":l)}</b>${s}`);b.type="button";b.dataset.l=l;b.disabled=e.lo||e.ml.has(l);
  b.onclick=()=>{if(l===c.l){e.lo=true}else{e.ml.add(l);e.f++;e.msg=c.l==="N"?"Cuidado: ¿de verdad hay un problema que arreglar aquí?":l==="N"?"Sí hay un problema que arreglar en este caso.":GAL.pista}pintar()};ls.append(b)});w.append(ls);
 if(!e.lo)w.append(h("p","aviso",e.msg||""));
 else{const ops=[c.ok,...c.m],r=i%3,ord=[...ops.slice(r),...ops.slice(0,r)];
  w.append(h("p",0,c.l==="N"?"<b>Aquí no hay nada que arreglar.</b> ¿Por qué?":`<b>${GAL.rompe(c.l)}</b> ¿Cómo lo arreglas?`));const fx=h("div","fix");
  ord.forEach(t=>{const b=h("button",e.mf.has(t)?"ko":e.fo&&t===c.ok?"bien":"");b.textContent=t;b.type="button";b.disabled=e.fo||e.mf.has(t);b.onclick=()=>{if(t===c.ok){e.fo=true;if(!P[c.id]){P[c.id]={f:e.f};guardar()}}else{e.mf.add(t);e.f++}pintar()};fx.append(b)});w.append(fx);
  if(e.fo){const s=h("div","sol");if(c.l==="N"){s.append(h("p","aviso","¡Eso es! Saber cuándo NO tocar también es ingeniería."));s.append(h("div","nota",c.cod))}else{s.append(h("p","aviso","¡Eso es! "+GAL.letras.find(x=>x[0]===c.l)[1]+"."));const pz=h("div","piezas");c.pz.split("|").forEach(p=>{const d=h("div","pieza");d.textContent=p;pz.append(d)});const cd=h("code");cd.textContent=c.cod;s.append(pz,cd)}w.append(s)}}
 $("#ant").disabled=i===0;$("#sig").disabled=i===L.length-1;
 const hec=CASOS.filter(x=>P[x.id]).length,pri=CASOS.filter(x=>P[x.id]&&!P[x.id].f).length;$("#marc").textContent=`${hec} de ${CASOS.length} resueltos · ${pri} a la primera`}
$("#ant").onclick=()=>{i--;pintar()};$("#sig").onclick=()=>{i++;pintar()};pintar();
