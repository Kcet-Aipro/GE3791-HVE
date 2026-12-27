/* Karthi Sir: a friendly cartoon guide (original drawing, small inline SVG). Loaded by nav.js on every page.
   Shows on Day 0, unit pages, quiz feedback and the exit-ticket thank-you. Learners can switch him off (hve_kh). Never shown in Present mode. */
(function(){
if(window.hveKarthi)return;
var L={
 d0:["Welcome! I am Karthi Sir. Five small steps, about 15 minutes. Let us begin!","வணக்கம்! நான் Karthi Sir. ஐந்து சிறு படிகள், சுமார் 15 நிமிடம். தொடங்குவோம்!"],
 u1:["Democratic values: think of your own Gram Sabha.","ஜனநாயக மதிப்புகள்: உங்கள் சொந்த கிராம சபையை நினைத்துப் பாருங்கள்."],
 u2:["Secular values: respect every neighbour's faith.","மதச்சார்பற்ற மதிப்புகள்: ஒவ்வொரு அண்டை வீட்டாரின் நம்பிக்கையையும் மதியுங்கள்."],
 u3:["Scientific values: ask why, then check the facts.","அறிவியல் மதிப்புகள்: ஏன் என்று கேளுங்கள், பிறகு உண்மையைச் சரிபாருங்கள்."],
 u4:["Social ethics: fairness and safety for everyone.","சமூக நெறிமுறைகள்: எல்லோருக்கும் நியாயமும் பாதுகாப்பும்."],
 u5:["Scientific ethics: build with honesty and care.","அறிவியல் நெறிமுறைகள்: நேர்மையுடனும் அக்கறையுடனும் உருவாக்குங்கள்."],
 ok:["Well done!","சபாஷ்!"],
 no:["Not yet. Read the reason, then try the next one!","இன்னும் இல்லை. காரணத்தைப் படித்து, அடுத்ததை முயற்சி செய்யுங்கள்!"],
 tk:["Thank you! Your words help me teach better.","நன்றி! உங்கள் வார்த்தைகள் நான் நன்றாகக் கற்பிக்க உதவும்."]};
function svg(e,px){
 var sk='#d99a66',ha='#222',m={
  smile:'<path d="M-20 26 Q0 46 20 26 Z" fill="#fff" stroke="#6b2a1a" stroke-width="4" stroke-linejoin="round"/>',
  think:'<path d="M-12 34 Q0 30 12 36" stroke="#6b2a1a" stroke-width="4.5" fill="none" stroke-linecap="round"/>',
  cheer:'<path d="M-24 24 Q0 62 24 24 Z" fill="#fff" stroke="#6b2a1a" stroke-width="4" stroke-linejoin="round"/><path d="M-12 42 Q0 52 12 42 Q0 36 -12 42Z" fill="#ef6f7c"/>',
  try:'<path d="M-15 31 Q0 41 15 31" stroke="#6b2a1a" stroke-width="4.5" fill="none" stroke-linecap="round"/>'}[e];
 var eye=e==='cheer'?'<path d="M-35 -4 Q-26 -16 -17 -4M17 -4 Q26 -16 35 -4" stroke="#222" stroke-width="5" fill="none" stroke-linecap="round"/>':
  '<ellipse cx="-26" cy="-4" rx="9" ry="10" fill="#222"/><ellipse cx="26" cy="-4" rx="9" ry="10" fill="#222"/><circle cx="-23" cy="-8" r="3.4" fill="#fff"/><circle cx="29" cy="-8" r="3.4" fill="#fff"/>';
 var br={smile:['M-38 -26 Q-26 -33 -14 -26','M14 -26 Q26 -33 38 -26'],think:['M-38 -26 Q-26 -30 -14 -23','M14 -34 Q26 -42 38 -32'],cheer:['M-38 -32 Q-26 -42 -14 -32','M14 -32 Q26 -42 38 -32'],try:['M-38 -24 Q-26 -30 -14 -30','M14 -30 Q26 -30 38 -24']}[e];
 var arms=e==='cheer'?'<path d="M-56 100 L-88 58M56 100 L88 58" stroke="'+sk+'" stroke-width="15" stroke-linecap="round"/><circle cx="-88" cy="56" r="10" fill="'+sk+'"/><circle cx="88" cy="56" r="10" fill="'+sk+'"/>':e==='think'?'<path d="M56 100 L64 70 L42 50" stroke="'+sk+'" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" fill="none"/>':'';
 var x={think:'<text x="50" y="-56" font-size="30">\uD83D\uDCA1</text>',cheer:'<text x="52" y="-56" font-size="28">\uD83C\uDF89</text><text x="-80" y="-52" font-size="24">\u2B50</text>',try:'<text x="50" y="-56" font-size="28">\uD83D\uDCAA</text>',smile:''}[e];
 return '<svg class="kface" viewBox="-100 -90 200 235" width="'+px+'" height="'+Math.round(px*1.18)+'" role="img" aria-label="Karthi Sir" xmlns="http://www.w3.org/2000/svg">'+
 '<path d="M-74 145 Q-74 80 0 74 Q74 80 74 145Z" fill="#f4a21a"/><path d="M-18 72 L0 104 L18 72Z" fill="#fff"/><rect x="-50" y="104" width="40" height="22" rx="4" fill="#fff" stroke="#1f3864" stroke-width="2"/><text x="-30" y="119" font-size="9" font-weight="700" text-anchor="middle" fill="#1f3864" font-family="system-ui,sans-serif">KARTHI</text>'+arms+
 '<circle r="68" fill="'+sk+'"/><path d="M-68 -8 Q-72 -74 0 -76 Q72 -74 68 -8 Q54 -50 0 -52 Q-54 -50 -68 -8Z" fill="'+ha+'"/><path d="M-58 -34 Q-42 -58 -10 -58" stroke="#9a9a9a" stroke-width="5" fill="none" stroke-linecap="round"/>'+
 '<circle cx="-70" cy="8" r="10" fill="'+sk+'"/><circle cx="70" cy="8" r="10" fill="'+sk+'"/><ellipse cx="-44" cy="20" rx="11" ry="7" fill="#f08a7a" opacity=".55"/><ellipse cx="44" cy="20" rx="11" ry="7" fill="#f08a7a" opacity=".55"/>'+
 '<g fill="#fff" fill-opacity=".35" stroke="#222" stroke-width="4"><circle cx="-26" cy="-4" r="19"/><circle cx="26" cy="-4" r="19"/></g><path d="M-7 -4 L7 -4" stroke="#222" stroke-width="4"/>'+eye+
 '<path d="'+br[0]+'" stroke="'+ha+'" stroke-width="6" fill="none" stroke-linecap="round"/><path d="'+br[1]+'" stroke="'+ha+'" stroke-width="6" fill="none" stroke-linecap="round"/>'+
 '<path d="M0 8 L-5 20 L5 20" stroke="#9b6a3e" stroke-width="3.5" fill="none" stroke-linejoin="round"/><path d="M-22 25 Q0 15 22 25 Q0 30 -22 25Z" fill="'+ha+'"/>'+m+x+'</svg>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bubble(e,key,px,tag){var t=Array.isArray(key)?key:L[key];var d=document.createElement('div');d.className='ks'+(tag?' '+tag:'');d.innerHTML='<div class="ka">'+svg(e,px)+'</div><div class="kb"><b>'+esc(t[0])+'</b><span class="kta" lang="ta">'+esc(t[1])+'</span></div>';return d}
var css='.ks{display:flex;gap:10px;align-items:flex-start;margin:10px 0}.ks .ka{flex:none}.ks .kb{background:#fff;color:#1b2437;border:2px solid #1f3864;border-radius:16px;padding:8px 12px;font-size:16px;line-height:1.45;position:relative;max-width:640px}.ks .kb:before{content:"";position:absolute;left:-9px;top:22px;border:8px solid transparent;border-right-color:#1f3864;border-left:0}.ks .kta{display:block;color:#5b667d;font-size:.92em;margin-top:2px}.ks.sm .kb{font-size:15px;padding:6px 10px}.ks.sm .kb:before{top:14px}'+
'html.kh .ks,html.pm .ks{display:none!important}@media print{.ks{display:none!important}}.ks .kface{display:block}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function off(){try{return localStorage.getItem('hve_kh')==='1'}catch(e){return false}}
document.documentElement.classList.toggle('kh',off());
var P=(location.pathname.split('/').pop()||'index.html').toLowerCase(),u=+(document.body.getAttribute('data-u')||0);
function once(){
 if(document.querySelector('.ks.lead'))return;
 if(P==='orientation.html'){var h=document.getElementById('ph');if(h)h.parentNode.insertBefore(bubble('smile','d0',92,'lead'),h.nextSibling)}
 else if(u){var hd=document.querySelector('#app .hd');if(hd)hd.parentNode.insertBefore(bubble('think','u'+u,84,'lead'),hd.nextSibling)}}
once();setTimeout(once,600);setTimeout(once,1800);
/* quiz feedback and ticket thank-you */
function mini(e,key,node,where){var d=bubble(e,key,50,'sm kmini');if(where==='before')node.insertBefore(d,node.firstChild);else node.parentNode.insertBefore(d,node.nextSibling)}
new MutationObserver(function(ms){ms.forEach(function(m){
 [].forEach.call(m.addedNodes,function(n){if(n.nodeType!==1||n.classList.contains('ks'))return;
  var f=(n.matches&&n.matches('.ex,.fb'))?n:(n.querySelector&&n.querySelector('.ex,.fb'));if(!f||f.querySelector('.kmini'))return;
  var t=(f.textContent||'').trim();if(/^Correct/.test(t))mini('cheer','ok',f,'before');else if(/^Not quite/.test(t))mini('try','no',f,'before')});
 var tg=m.target;if(tg&&tg.id==='sm'&&/Well done/.test(tg.textContent||'')&&!document.querySelector('.kmini.kt')){var d=bubble('cheer','tk',56,'sm kmini kt');tg.parentNode.insertBefore(d,tg.nextSibling)}
})}).observe(document.body,{childList:true,subtree:true,characterData:true});
/* switch in the tool strip */
function sw(){var tl=document.querySelector('.tl');if(!tl||tl.querySelector('[data-v="ks"]'))return;var b=document.createElement('button');b.type='button';b.setAttribute('data-v','ks');
 function lab(){var o=off();b.innerHTML='\uD83D\uDE42 Karthi Sir: <b>'+(o?'OFF':'ON')+'</b>';b.setAttribute('aria-pressed',String(!o))}lab();
 b.onclick=function(){var o=!off();try{localStorage.setItem('hve_kh',o?'1':'0')}catch(e){}document.documentElement.classList.toggle('kh',o);lab()};tl.appendChild(b)}
sw();setTimeout(sw,400);
window.hveKarthi={svg:svg,bubble:bubble,say:function(e,en,ta,px){return bubble(e,[en,ta],px||70,'sm')}};
})();
