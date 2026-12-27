/* Offline support for the GE3791 site.
   Pages and data: network first (students always get the latest when online), saved copy when offline.
   Fonts from the CDN: saved copy first.
   The small core is saved on the first visit; the full pack (about 0.4 MB, no PDFs) only when the student taps "Save for offline".
   When you add a new page or script, add its name to PACK_FILES below. */
var CORE='hve-core-v1',PACK='hve-pack',CDN='hve-cdn-v1';
var CORE_FILES=['./','index.html','style.css','site-config.js','today.js','track.js','passport.html','kcet-banner.jpg'];
var PACK_FILES=['join.html','join.js','offline.js','nav.js','unit.js','unit-data.js','unit1.html','unit2.html','unit3.html','unit4.html','unit5.html','syllabus.html','orientation.html','openers.js','openers-data.js','roleplay.html','roleplay-data.js','roleplay-data2.js','coach.html','coach.js','saarathi.js','badges.js','ask.html','pulse.html','howto.html','search.html','pair-data.js','coach-data.js','glossary.html','story.html','story-data.js','ticket.html','vote.html','vote-data.js','agent.html','index.html','kcet-banner.jpg','key-answers-map.js','key-answers-ta.js','key-answers.js','last24.html','materials.js','mindmap-data.js','mindmap-icons.js','mindmap.html','passport.html','past-papers.js','practice-data-b1.js','practice-data-b2.js','practice-data-b3.js','practice-data.js','practice.html','quiz.html','revision.html','simulation.html','site-config.js','style.css','today.js','track.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CORE).then(function(c){return c.addAll(CORE_FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return /^hve-(core|cdn)-/.test(k)&&k!==CORE&&k!==CDN}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('message',function(e){if(e.data==='pack'){e.waitUntil(caches.open(PACK).then(function(c){return Promise.all(PACK_FILES.map(function(f){return c.add(f).catch(function(){})}))}).then(function(){return self.clients.matchAll()}).then(function(cl){cl.forEach(function(x){x.postMessage('packed')})}))}});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(u.origin===location.origin){
  e.respondWith(fetch(r).then(function(res){if(res.ok){var cp=res.clone();caches.has(PACK).then(function(h){caches.open(h?PACK:CORE).then(function(c){c.put(r,cp)})})}return res})
   .catch(function(){return caches.match(r,{ignoreSearch:true}).then(function(m){return m||(r.mode==='navigate'?caches.match('index.html'):undefined)})}));return}
 if(/cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.host)){
  e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){var cp=res.clone();caches.open(CDN).then(function(c){c.put(r,cp)});return res})}))}
});
