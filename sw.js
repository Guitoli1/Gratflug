/* Gratflug: hält die Seite und schon geladenes Gelände für den Einsatz ohne Empfang bereit. */
const PAGE='gratflug-seite-2', MAPS='gratflug-gelaende', PHOTOS='gratflug-luftbild', MAX=900;
const OWN=['./','manifest.json','data/meta.json','data/peaks.json','data/near.png','data/mid.png','data/far.png','data/fine_innsbruck.png','data/fine_seefeld.png','data/fine_achensee.png','data/fine_garmisch.png','data/fine_tegernsee.png','icons/icon-32.png','icons/icon-180.png','icons/icon-192.png'];
const TERRAIN=u=>u.href.startsWith('https://s3.amazonaws.com/elevation-tiles-prod/')||u.href.startsWith('https://raw.githubusercontent.com/Dazix/caelis-landmarks/');
const PHOTO=u=>['mapsneu.wien.gv.at','wmts.geo.admin.ch','wmtsod1.bayernwolke.de','owsproxy.lgl-bw.de','geo4.service24.rlp.de','tiles.maps.eox.at'].includes(u.hostname)||u.hostname==='tiles.openfreemap.org'&&u.pathname.endsWith('.pbf');
const FONT=u=>u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';

self.addEventListener('install',e=>e.waitUntil(caches.open(PAGE).then(c=>c.addAll(OWN)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys()) if(k.startsWith('gratflug-seite-')&&k!==PAGE) await caches.delete(k);
  await self.clients.claim();
})()));

// eigene Dateien: neueste Fassung aus dem Netz, nach 3,5 Sekunden oder ohne Verbindung die gespeicherte
async function fresh(e,key){
  const c=await caches.open(PAGE), old=await c.match(key,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r.status===200&&!r.redirected){e.waitUntil(c.put(key,r.clone()));return r;} return old||r;});
  if(!old) return net;
  return Promise.race([net.catch(()=>old),new Promise(q=>setTimeout(()=>q(old.clone()),3500))]);
}
// Gelände, Luftbilder, Häuser, Gipfelnamen und Schrift ändern sich kaum: einmal laden, danach aus dem Speicher
let puts=0;
async function fixed(e,store){
  const c=await caches.open(store), old=await c.match(e.request.url); if(old) return old;
  const r=await fetch(e.request);
  if(r.ok&&r.type!=='opaque') e.waitUntil((async()=>{try{await c.put(e.request.url,r.clone()); if(++puts%60===0){const k=await c.keys(); for(const q of k.slice(0,Math.max(0,k.length-MAX))) await c.delete(q);}}catch(_){}})());
  return r.clone();
}
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin&&u.href.startsWith(self.registration.scope)) e.respondWith(fresh(e,e.request.mode==='navigate'?self.registration.scope:e.request.url));
  else if(TERRAIN(u)||FONT(u)) e.respondWith(fixed(e,MAPS));
  else if(PHOTO(u)) e.respondWith(fixed(e,PHOTOS));
});
