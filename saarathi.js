/* Saarathi: a friendly, static cartoon study guide (original drawing, small inline SVG, no movement). Loaded by nav.js on every page.
   Shows on Day 0, unit pages, quiz feedback and the exit-ticket thank-you. Learners can switch him off (hve_sa). Never shown in Present mode. */
(function(){
if(window.hveSaarathi)return;
var L={
 d0:["Welcome! I am Saarathi, your study guide. Five small steps, about 15 minutes. Let us begin!","வணக்கம்! நான் சாரதி, உங்கள் படிப்பு வழிகாட்டி. ஐந்து சிறு படிகள், சுமார் 15 நிமிடம். தொடங்குவோம்!"],
 u1:["Democratic values: think of your own Gram Sabha.","ஜனநாயக மதிப்புகள்: உங்கள் சொந்த கிராம சபையை நினைத்துப் பாருங்கள்."],
 u2:["Secular values: respect every neighbour's faith.","மதச்சார்பற்ற மதிப்புகள்: ஒவ்வொரு அண்டை வீட்டாரின் நம்பிக்கையையும் மதியுங்கள்."],
 u3:["Scientific values: ask why, then check the facts.","அறிவியல் மதிப்புகள்: ஏன் என்று கேளுங்கள், பிறகு உண்மையைச் சரிபாருங்கள்."],
 u4:["Social ethics: fairness and safety for everyone.","சமூக நெறிமுறைகள்: எல்லோருக்கும் நியாயமும் பாதுகாப்பும்."],
 u5:["Scientific ethics: build with honesty and care.","அறிவியல் நெறிமுறைகள்: நேர்மையுடனும் அக்கறையுடனும் உருவாக்குங்கள்."],
 ok:["Well done!","சபாஷ்!"],
 no:["Not yet. Read the reason, then try the next one!","இன்னும் இல்லை. காரணத்தைப் படித்து, அடுத்ததை முயற்சி செய்யுங்கள்!"],
 tk:["Thank you! Your words help me teach better.","நன்றி! உங்கள் வார்த்தைகள் நான் நன்றாகக் கற்பிக்க உதவும்."]};
function svg(e,px){
 var sk='#c98a5b',ha='#1c1a2e',IN='#2c2f86',SF='#f4a21a',m={
  smile:'<path d="M-19 28 Q0 46 19 28 Z" fill="#fff" stroke="#6b2a1a" stroke-width="4" stroke-linejoin="round"/>',
  think:'<path d="M-12 35 Q0 31 12 36" stroke="#6b2a1a" stroke-width="4.5" fill="none" stroke-linecap="round"/>',
  cheer:'<path d="M-24 26 Q0 62 24 26 Z" fill="#fff" stroke="#6b2a1a" stroke-width="4" stroke-linejoin="round"/><path d="M-12 44 Q0 54 12 44 Q0 38 -12 44Z" fill="#ef6f7c"/>',
  try:'<path d="M-15 32 Q0 42 15 32" stroke="#6b2a1a" stroke-width="4.5" fill="none" stroke-linecap="round"/>'}[e];
 var eye=e==='cheer'?'<path d="M-35 -2 Q-26 -14 -17 -2M17 -2 Q26 -14 35 -2" stroke="#1c1a2e" stroke-width="5" fill="none" stroke-linecap="round"/>':
  '<ellipse cx="-26" cy="-2" rx="9" ry="10" fill="#1c1a2e"/><ellipse cx="26" cy="-2" rx="9" ry="10" fill="#1c1a2e"/><circle cx="-23" cy="-6" r="3.4" fill="#fff"/><circle cx="29" cy="-6" r="3.4" fill="#fff"/>';
 var br={smile:['M-38 -24 Q-26 -31 -14 -24','M14 -24 Q26 -31 38 -24'],think:['M-38 -24 Q-26 -28 -14 -21','M14 -32 Q26 -40 38 -30'],cheer:['M-38 -30 Q-26 -40 -14 -30','M14 -30 Q26 -40 38 -30'],try:['M-38 -22 Q-26 -28 -14 -28','M14 -28 Q26 -28 38 -22']}[e];
 var arms=e==='cheer'?'<path d="M-56 100 L-88 58M56 100 L88 58" stroke="'+IN+'" stroke-width="17" stroke-linecap="round"/><circle cx="-88" cy="56" r="10" fill="'+sk+'"/><circle cx="88" cy="56" r="10" fill="'+sk+'"/>':e==='think'?'<path d="M56 100 L64 70 L42 50" stroke="'+IN+'" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="42" cy="48" r="10" fill="'+sk+'"/>':'';
 var x={think:'<text x="50" y="-56" font-size="30">\uD83D\uDCA1</text>',cheer:'<text x="52" y="-56" font-size="28">\uD83C\uDF89</text><text x="-80" y="-52" font-size="24">\u2B50</text>',try:'<text x="50" y="-56" font-size="28">\uD83D\uDCAA</text>',smile:''}[e];
 return '<svg class="kface" viewBox="-100 -90 200 235" width="'+px+'" height="'+Math.round(px*1.18)+'" role="img" aria-label="Saarathi" xmlns="http://www.w3.org/2000/svg">'+
 '<path d="M-74 145 Q-74 80 0 74 Q74 80 74 145Z" fill="'+IN+'"/><path d="M-20 74 L0 112 L20 74Z" fill="#fff"/><path d="M-20 74 L-30 96 L-8 84Z" fill="'+SF+'"/><path d="M20 74 L30 96 L8 84Z" fill="'+SF+'"/><circle cx="-42" cy="112" r="12" fill="#fff" stroke="'+SF+'" stroke-width="3"/><path d="M-42 103 L-38 112 L-42 121 L-46 112Z" fill="'+SF+'"/>'+arms+
 '<rect x="-12" y="52" width="24" height="26" fill="'+sk+'"/><circle r="66" fill="'+sk+'"/><path d="M-66 -10 Q-70 -76 6 -80 Q72 -76 66 -8 Q58 -44 22 -52 Q-24 -62 -56 -30 Q-60 -18 -66 -10Z" fill="'+ha+'"/>'+
 '<circle cx="-68" cy="8" r="10" fill="'+sk+'"/><circle cx="68" cy="8" r="10" fill="'+sk+'"/><ellipse cx="-44" cy="20" rx="11" ry="7" fill="#f08a7a" opacity=".5"/><ellipse cx="44" cy="20" rx="11" ry="7" fill="#f08a7a" opacity=".5"/>'+
 '<g fill="#7fe0ff" fill-opacity=".22" stroke="'+SF+'" stroke-width="4"><rect x="-47" y="-19" width="42" height="34" rx="13"/><rect x="5" y="-19" width="42" height="34" rx="13"/></g><path d="M-5 -4 L5 -4" stroke="'+SF+'" stroke-width="4"/><path d="M-40 -13 L-37 -9 L-33 -8 L-37 -7 L-40 -3 L-43 -7 L-47 -8 L-43 -9Z" fill="#fff" opacity=".9"/>'+eye+
 '<path d="'+br[0]+'" stroke="'+ha+'" stroke-width="6" fill="none" stroke-linecap="round"/><path d="'+br[1]+'" stroke="'+ha+'" stroke-width="6" fill="none" stroke-linecap="round"/>'+
 '<path d="M0 8 L-5 20 L5 20" stroke="#9b6a3e" stroke-width="3.5" fill="none" stroke-linejoin="round"/>'+m+x+'</svg>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function bubble(e,key,px,tag){var t=Array.isArray(key)?key:L[key];var d=document.createElement('div');d.className='ks'+(tag?' '+tag:'');d.innerHTML='<div class="ka">'+svg(e,px)+'</div><div class="kb"><b>'+esc(t[0])+'</b><span class="kta" lang="ta">'+esc(t[1])+'</span></div>';return d}
var css='.ks{display:flex;gap:10px;align-items:flex-start;margin:10px 0}.ks .ka{flex:none}.ks .kb{background:#fff;color:#1b2437;border:2px solid #1f3864;border-radius:16px;padding:8px 12px;font-size:16px;line-height:1.45;position:relative;max-width:640px}.ks .kb:before{content:"";position:absolute;left:-9px;top:22px;border:8px solid transparent;border-right-color:#1f3864;border-left:0}.ks .kta{display:block;color:#5b667d;font-size:.92em;margin-top:2px}.ks.sm .kb{font-size:15px;padding:6px 10px}.ks.sm .kb:before{top:14px}'+
'html.sa .ks,html.pm .ks{display:none!important}@media print{.ks{display:none!important}}.ks .kface{display:block}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function off(){try{return localStorage.getItem('hve_sa')==='1'}catch(e){return false}}
document.documentElement.classList.toggle('sa',off());
var P=(location.pathname.split('/').pop()||'index.html').toLowerCase(),u=+(document.body.getAttribute('data-u')||0);
function once(){
 if(document.querySelector('.ks.lead'))return;
 if(P==='orientation.html'){var h=document.getElementById('ph');if(h)h.parentNode.insertBefore(bubble('smile','d0',92,'lead'),h.nextSibling)}
 else if(P==='ask.html'){var ld=document.getElementById('lead');if(ld)ld.parentNode.insertBefore(bubble('smile',['Your teacher reads every doubt personally. Saarathi only guides, so no AI answer comes here.','உங்கள் ஆசிரியரே ஒவ்வொரு சந்தேகத்தையும் நேரில் படிப்பார். சாரதி வழிகாட்டி மட்டுமே; இங்கே AI பதில் வராது.'],70,'lead'),ld.nextSibling)}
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
 function lab(){var o=off();b.innerHTML='\uD83E\uDDED Saarathi: <b>'+(o?'OFF':'ON')+'</b>';b.setAttribute('aria-pressed',String(!o))}lab();
 b.onclick=function(){var o=!off();try{localStorage.setItem('hve_sa',o?'1':'0')}catch(e){}document.documentElement.classList.toggle('sa',o);lab()};tl.appendChild(b)}
sw();setTimeout(sw,400);
window.hveSaarathi=window.hveKarthi={svg:svg,bubble:bubble,say:function(e,en,ta,px){return bubble(e,[en,ta],px||70,'sm')}};
})();
