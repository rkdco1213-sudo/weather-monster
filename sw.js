/* 꺾은선 몬스터: 먹구름 섬의 비밀 — 오프라인 캐시 (자동 생성, 직접 고치지 마세요) */
const CACHE='weather-v1-02';
const CORE=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "assets/buildings/gym.png", "assets/buildings/heal.png", "assets/buildings/house.png", "assets/characters/hero.png", "assets/characters/hero_back.png", "assets/characters/heroine.png", "assets/characters/heroine_back.png", "assets/characters/leader.png", "assets/characters/mom.png", "assets/characters/trainer1.png", "assets/characters/trainer2.png", "assets/props/chairL.png", "assets/props/chairR.png", "assets/props/pc.png", "assets/props/plant.png", "assets/props/rug.png", "assets/props/shelf.png", "assets/props/stairs.png", "assets/props/table.png", "assets/props/tv.png", "assets/tiles/fence.png", "assets/tiles/flower.png", "assets/tiles/grass.png", "assets/tiles/gym_floor.png", "assets/tiles/gym_mat.png", "assets/tiles/gym_statue.png", "assets/tiles/gym_wall.png", "assets/tiles/home_floor.png", "assets/tiles/home_mat.png", "assets/tiles/home_wainscot.png", "assets/tiles/home_wall.png", "assets/tiles/home_window.png", "assets/tiles/ledge.png", "assets/tiles/path.png", "assets/tiles/sign.png", "assets/tiles/tall_grass_1.png", "assets/tiles/tall_grass_2.png", "assets/tiles/tree.png", "assets/tiles/water.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('weather-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const gameIndex=new URL('index.html',self.registration.scope).href;
async function gamePage(request){
  let response;
  try{response=await fetch(request)}catch{}
  if(response&&response.ok){
    try{
      const cache=await caches.open(CACHE);
      await cache.put(gameIndex,response.clone());
    }catch{}
    return response;
  }
  const saved=await caches.match(gameIndex,{cacheName:CACHE});
  return saved||response||Response.error();
}
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),same=u.origin===location.origin;
  if(same&&(u.origin+u.pathname===self.registration.scope||u.origin+u.pathname===gameIndex)){
    e.respondWith(gamePage(r));return;
  }
  if(r.mode==='navigate')return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const hit=await cache.match(r);
    if(hit)return hit;
    const response=await fetch(r);
    if(same&&response.ok)await cache.put(r,response.clone());
    return response;
  })());
});
