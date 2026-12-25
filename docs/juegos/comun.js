const $=i=>document.getElementById(i),MES3=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const num=(x,d=0)=>x.toLocaleString('es-AR',{minimumFractionDigits:d,maximumFractionDigits:d});
const leer=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},guardar=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
// Dentro del sitio, el juego corre en un marco llamado "juego" y la portada guarda la imagen.
const enSitio=self.name=='juego';
async function compartir(x,b){if(navigator.share)try{await navigator.share({text:x,url:new URL('../#'+location.pathname.split('/').at(-2),location.href).href});return}catch(e){if(e.name=='AbortError')return}
 try{await navigator.clipboard.writeText(x);b.textContent='Texto copiado'}catch{b.textContent='No se pudo copiar'}}
function bajar(c,nombre){c.toBlob(b=>{if(enSitio)parent.postMessage({imagen:b,nombre},'*');else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=nombre;a.click()}})}
const F1="'Zilla Slab',Georgia,serif",F2="'Public Sans',system-ui,sans-serif";
function renglones(g,t,x,y,w,h){let l='';for(const p of t.split(' ')){if(l&&g.measureText(l+p).width>w){g.fillText(l,x,y);y+=h;l=''}l+=p+' '}g.fillText(l,x,y);return y}
const fuentes=f=>document.fonts?document.fonts.ready.then(f):f();
