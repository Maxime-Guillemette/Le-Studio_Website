const jeux=[
{nom:"Les Marées d’ambre",desc:"Guidez un phare flottant entre des îles qui disparaissent à chaque marée.",ciel:["#0a1730","#8a6a35"],g:3},
{nom:"Veilleuse",desc:"Une enfant et sa lanterne traversent une forêt qui ne dort jamais.",ciel:["#02050c","#1d3d6b"],g:11},
{nom:"Le Dernier Cartographe",desc:"Dessinez les montagnes avant que le monde les oublie.",ciel:["#14264a","#c9a14a"],g:23},
{nom:"Sel et Suie",desc:"Reconstruisez une ville portuaire, un métier à la fois.",ciel:["#000","#5a4526"],g:41}];
const calme=matchMedia("(prefers-reduced-motion: reduce)").matches;
let mx=0;
function dessine(c,j,t,W,H){
 const w=Math.round(W||c.clientWidth),h=Math.round(H||c.clientHeight);if(!w)return;
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 const x=c.getContext("2d");
 if(j.image){j.img||=Object.assign(new Image(),{src:j.image,onload:()=>peindreTout()});const i=j.img;if(i.width){const s=Math.max(w/i.width,h/i.height);x.drawImage(i,(w-i.width*s)/2,(h-i.height*s)/2,i.width*s,i.height*s)}return}
 const d=x.createLinearGradient(0,0,0,h);d.addColorStop(0,j.ciel[0]);d.addColorStop(.75,j.ciel[1]);x.fillStyle=d;x.fillRect(0,0,w,h);
 let s=j.g;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let i=0;i<90;i++){x.globalAlpha=.3+.4*Math.abs(Math.sin(t/900+i));x.fillStyle="#f0d594";x.fillRect(r()*w,r()*h*.6,1.6,1.6)}
 x.globalAlpha=1;x.shadowColor="#f0d594";x.shadowBlur=60;x.beginPath();x.arc(w*.7+mx*12,h*.3,Math.min(w,h)*.11,0,7);x.fill();x.shadowBlur=0;
 ["#1c2f52","#101f3d","#08101f","#04070e"].forEach((col,n)=>{
  x.fillStyle=col;x.beginPath();x.moveTo(-60,h);
  const a=r()*9,base=h*(.52+n*.12),dx=mx*(n+1)*10;
  for(let p=-60;p<=w+60;p+=8)x.lineTo(p+dx,base+Math.sin(p/(110-n*14)+a)*h*.06+Math.sin(p/37+a*2)*h*.018-(n<2?Math.abs(Math.sin(p/190+a))*h*.14:0));
  x.lineTo(w+60,h);x.fill();
  if(n===2)for(let k=0;k<14;k++){const px=r()*w+dx,hh=20+r()*h*.1,py=base+hh*.4;x.beginPath();x.moveTo(px,py-hh);x.lineTo(px+hh*.22,py);x.lineTo(px-hh*.22,py);x.fill()}
 });
 for(let i=0;i<22;i++){const px=(r()*w+t/60*(r()+.2))%w,py=h*(.55+r()*.4)+Math.sin(t/700+i)*9;x.globalAlpha=.7;x.fillStyle="#f0d594";x.beginPath();x.arc(px,py,1.8,0,7);x.fill()}
 x.globalAlpha=1;
}
const $=id=>document.getElementById(id);
function entete(){const h=$("haut");h.classList.toggle("plein",scrollY>40)}
addEventListener("scroll",entete,{passive:true});entete();
const menu=$("menu"),ouvre=o=>{menu.classList.toggle("ouvert",o);$("ouvrir").setAttribute("aria-expanded",o)};
$("ouvrir").onclick=()=>ouvre(true);$("fermer").onclick=()=>ouvre(false);
addEventListener("keydown",e=>{if(e.key==="Escape")ouvre(false)});

// Galerie : chaque canvas garde une taille fixe, object-fit recadre sans étirer
const gal=$("galerie");
if(gal){
 jeux.forEach((j,i)=>{const v=document.createElement("a");v.className="volet"+(i?"":" actif");v.href="jeu.html?id="+i;
  v.innerHTML=`<canvas aria-hidden="true"></canvas><div><h3>${j.nom}</h3><p>${j.desc}</p></div>`;
  v.onmouseenter=v.onfocus=()=>[...gal.children].forEach(e=>e.classList.toggle("actif",e===v));gal.append(v)});
}
function peindre(){
 if(gal){const col=getComputedStyle(gal).flexDirection==="column";
  [...gal.children].forEach((v,i)=>dessine(v.firstChild,jeux[i],0,gal.clientWidth*(col?1:.6),gal.clientHeight*(col?.6:1)))}
 const a=$("affiche");if(a)dessine(a,fiche,0);
}
const fiche=jeux[new URLSearchParams(location.search).get("id")]||jeux[0];
if($("affiche")){$("nom").textContent=fiche.nom;$("desc").textContent=fiche.desc;document.title=fiche.nom+" | Le Studio"}

const ciel=$("ciel");
if(ciel){
 const texte=$("texte"),choix=$("choix");let cur=0,minuteur;
 const montre=i=>{cur=i;const j=jeux[i];$("rideau").innerHTML='<div class="wipe"></div>';
  texte.querySelector("h1").textContent=j.nom;texte.querySelector("p").textContent=j.desc;texte.querySelector("a").href="jeu.html?id="+i;
  texte.classList.remove("entre");void texte.offsetWidth;texte.classList.add("entre");
  [...choix.children].forEach((b,n)=>b.setAttribute("aria-current",n===i));
  dessine(ciel,j,0);clearTimeout(minuteur);if(!calme)minuteur=setTimeout(()=>montre((i+1)%jeux.length),7000)};
 jeux.forEach((j,i)=>{const b=document.createElement("button");b.textContent=j.nom;b.onclick=()=>montre(i);choix.append(b)});
 montre(0);
 const boucle=t=>{if(scrollY<innerHeight)dessine(ciel,jeux[cur],t);requestAnimationFrame(boucle)};
 if(!calme)requestAnimationFrame(boucle);
 addEventListener("resize",()=>dessine(ciel,jeux[cur],0));
}
addEventListener("resize",peindre);peindre();
const form=$("form");
if(form)form.onsubmit=e=>{e.preventDefault();$("merci").textContent="Démonstration : reliez ce formulaire à votre service d’infolettre.";form.reset()};
addEventListener("pointermove",e=>{if(!calme)mx=e.clientX/innerWidth-.5});

// Curseur : flèche dorée, traînée de particules et éclat au clic (souris seulement)
if(matchMedia("(pointer: fine)").matches){
 document.documentElement.classList.add("curseur");
 const c=document.createElement("canvas");c.id="trainee";c.setAttribute("aria-hidden","true");document.body.append(c);
 const f=document.createElement("div");f.id="fleche";f.setAttribute("aria-hidden","true");
 f.innerHTML='<svg width="28" height="34" viewBox="0 0 28 34"><defs><linearGradient id="orfleche" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2aa"/><stop offset="1" stop-color="#b8892f"/></linearGradient></defs><path d="M3 3 L3 27 L9.5 21 L14.5 31.5 L19 29.3 L14 19 L22.5 19 Z"/></svg>';
 document.body.append(f);
 const x=c.getContext("2d");let pts=[];
 const taille=()=>{c.width=innerWidth;c.height=innerHeight};taille();addEventListener("resize",taille);
 const grain=(px,py,dx,dy,r,f,fr)=>pts.push({x:px,y:py,dx,dy,r,v:1,f,fr});
 addEventListener("pointermove",e=>{
  f.style.opacity=1;f.style.transform=`translate(${e.clientX-3}px,${e.clientY-3}px)`;
  f.classList.toggle("survol",!!e.target.closest("a,button"));
  if(calme)return;
  for(let i=0;i<2;i++)grain(e.clientX+(Math.random()-.5)*8,e.clientY+(Math.random()-.5)*8,(Math.random()-.5)*1.4,(Math.random()-.5)*1.4,1+Math.random()*2.2,.012+Math.random()*.022,1);
  if(pts.length>400)pts.splice(0,pts.length-400)});
 addEventListener("pointerdown",e=>{
  f.classList.add("clic");if(calme)return;
  for(let i=0;i<34;i++){const a=Math.random()*6.283,v=1.5+Math.random()*5;
   grain(e.clientX,e.clientY,Math.cos(a)*v,Math.sin(a)*v,1.2+Math.random()*2.6,.016+Math.random()*.02,.94)}});
 addEventListener("pointerup",()=>f.classList.remove("clic"));
 document.documentElement.addEventListener("mouseleave",()=>f.style.opacity=0);
 const anime=()=>{
  x.clearRect(0,0,c.width,c.height);
  pts.forEach(p=>{p.x+=p.dx;p.y+=p.dy;p.dx*=p.fr;p.dy=p.dy*p.fr+.03;p.v-=p.f});pts=pts.filter(p=>p.v>0);
  pts.forEach(p=>{x.globalAlpha=p.v;x.fillStyle=p.r>2.4?"#c9a14a":"#f0d594";x.beginPath();x.arc(p.x,p.y,p.r*p.v,0,7);x.fill()});x.globalAlpha=1;
  requestAnimationFrame(anime)};anime();
}
