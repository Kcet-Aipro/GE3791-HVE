/* Home page: "Save for offline", a welcome-back nudge and the faculty's "You said, we did" lines (SITE.youSaid). Private, stays on this phone. */
(function(){
function run(){var S=window.SITE||{},host=document.getElementById('today');if(!host)return;
 var rd=function(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
 var sec=document.createElement('section');sec.className='today';sec.id='care';sec.setAttribute('aria-label','Offline and notes');
 var h='',ys=(S.youSaid||[]).filter(function(x){return x&&x.said&&x.did});
 if(ys.length)h+='<p style="margin:0 0 6px"><b>📣 You said, we did</b></p>'+ys.slice(0,2).map(function(x){return '<p style="margin:4px 0">“'+esc(x.said)+'” → '+esc(x.did)+'</p>'}).join('');
 var T=rd('hve_today')||{},D=(T.days||[]).slice().sort(),last=D[D.length-1],now=new Date(),y=now.getFullYear()+'-'+('0'+(now.getMonth()+1)).slice(-2)+'-'+('0'+now.getDate()).slice(-2);
 if(last&&Math.round((new Date(y)-new Date(last))/864e5)>=3)h+='<p style="margin:6px 0">👋 Welcome back! Start small: tick just one step in Today\'s 10 minutes.<span style="display:block;font-size:.9rem">மீண்டும் வருக! சிறியதாகத் தொடங்குங்கள்: ஒரே ஒரு படியை tick செய்யுங்கள்.</span></p>';
 if(now.getDay()===5)h+='<p style="margin:6px 0">🗓️ Friday: <a href="ticket.html">Last week\'s 3</a> and your exit ticket.<span style="display:block;font-size:.9rem">வெள்ளிக்கிழமை: கடந்த வார 3 கேள்விகள், exit ticket.</span></p>';
 var can='serviceWorker' in navigator&&'caches' in window;
 if(can)h+='<p style="margin:6px 0"><button type="button" id="packbtn" style="font:inherit;padding:8px 12px;border-radius:8px;border:2px solid #1f3864;background:#fff;color:#1f3864;font-weight:700"></button> <span id="packmsg" style="font-size:.9rem"></span></p><p style="margin:0;font-size:.85rem">Saves the pages on this phone (about 0.4 MB, no PDFs) so they open without internet.<span style="display:block">இணையம் இல்லாமலும் படிக்க, பக்கங்களை இந்த போனில் save செய்யுங்கள்.</span></p>';
 if(!h)return;sec.innerHTML=h;host.parentNode.insertBefore(sec,host.nextSibling);
 var b=document.getElementById('packbtn');if(!b)return;
 function paint(){var ok=false;try{ok=localStorage.getItem('hve_pack')==='1'}catch(e){}b.textContent=ok?'✅ Saved for offline (update)':'Save for offline'}
 paint();
 b.onclick=function(){document.getElementById('packmsg').textContent='Saving…';
  navigator.serviceWorker.ready.then(function(r){if(r.active)r.active.postMessage('pack');else throw 0}).catch(function(){document.getElementById('packmsg').textContent='Open this page once more, then try again.'})};
 navigator.serviceWorker.addEventListener('message',function(e){if(e.data==='packed'){try{localStorage.setItem('hve_pack','1')}catch(x){}paint();document.getElementById('packmsg').textContent='Done. You can read offline.'}})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()
})();
