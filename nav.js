/* Shared menu for every page, the tool strip (Tamil on/off, Listen, text size, contrast), Present mode (desktop) and the first-visit card.
   EDIT THE MENU HERE ONLY. The home page replaces its static menu with this one when the page loads. */
(function(){
function boot(){
var S=window.SITE||{};var home=!!document.getElementById("today");
var exam=window.hveExamOn?hveExamOn():false;
function rd(k){try{return localStorage.getItem(k)}catch(e){return null}}
function wr(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var H=document.documentElement;if(home)H.classList.add("home");
var TH=["","saarathi","night"],THN=["Classic","Saarathi","Night"],thi=TH.indexOf(rd("hve_th")||"");if(thi<0)thi=0;
function applyTh(){if(TH[thi])H.setAttribute("data-th",TH[thi]);else H.removeAttribute("data-th");var q=document.querySelectorAll('[data-s="th"]');for(var i=0;i<q.length;i++)q[i].textContent=THN[thi]}
applyTh();
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('button[data-v="th"]');if(!b)return;thi=(thi+1)%3;wr("hve_th",TH[thi]);applyTh()});
var SIZES=[0.9,1,1.12,1.25,1.4];
var fi=rd("hve_fi");if(fi===null){var o=rd("hve_fs");fi=o?[1,2,3][+o]||1:1}fi=+fi;if(!(fi>=0&&fi<5))fi=1;
var hc=rd("hve_hc")==="1",to=rd("hve_to")==="1",pm=false;
try{localStorage.removeItem("hve_tf")}catch(e){}
try{pm=sessionStorage.getItem("hve_pm")==="1"}catch(e){}
if(window.innerWidth<700)pm=false;
var TA=/[\u0B80-\u0BFF]+(?:[\s,.\u00B7\-\u2013?!:;()]+[\u0B80-\u0BFF]+)*/g,tmr=null;
function strip(){if(!document.body)return;var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(x){var p=x.parentNode;if(!p||!/[\u0B80-\u0BFF]/.test(x.nodeValue))return 3;if(p.closest&&p.closest("nav,script,style,textarea,.tx,[lang=ta],.ta,#vpres"))return 3;return 1}});
 var L=[];while(w.nextNode())L.push(w.currentNode);
 L.forEach(function(x){var s=x.nodeValue,f=document.createDocumentFragment(),i=0,m;TA.lastIndex=0;while((m=TA.exec(s))){if(m.index>i)f.appendChild(document.createTextNode(s.slice(i,m.index)));var sp=document.createElement("span");sp.className="tx";sp.textContent=m[0];f.appendChild(sp);i=m.index+m[0].length}if(i<s.length)f.appendChild(document.createTextNode(s.slice(i)));x.parentNode.replaceChild(f,x)})}
function sync(){applyTh();H.classList.remove("tf");H.classList.toggle("tamiloff",to);H.classList.toggle("hc",hc);H.classList.toggle("pm",pm);
 var z=pm?1.35:SIZES[fi];document.body.style.zoom=z===1?"":z;
 var q=function(k,t){var e=document.querySelectorAll('[data-s="'+k+'"]');for(var i=0;i<e.length;i++)e[i].textContent=t};
 q("ta",to?"OFF":"ON");
 var tb=document.querySelector('button[data-v="ta"]');if(tb)tb.setAttribute("aria-pressed",String(!to));
 var hb=document.querySelector('button[data-v="hc"]');if(hb)hb.setAttribute("aria-pressed",String(hc));
 var pb=document.getElementById("vpres");if(pb)pb.textContent=pm?"\u2715 Exit (Esc)":"\uD83D\uDDA5 Present";
 if(to)strip()}
var NM=["","Democratic Values","Secular Values","Scientific Values","Social Ethics","Scientific Ethics"],RM=["","I","II","III","IV","V"];
function fam(label,fn){return{fam:label,f:[1,2,3,4,5].map(fn)}}
var G=[
["Home",[["index.html","Home page"],["orientation.html","Day 0: begin here"],["howto.html","How to use this site"],["syllabus.html","Syllabus and outcomes"],["index.html#schedule","Schedule and assessment"],["join.html","Join your class"],["ask.html","Ask my teacher"],["pulse.html","Mid-semester pulse"],["passport.html","My passport"]]],
["Units",[1,2,3,4,5].map(function(u){return["unit"+u+".html","Unit "+RM[u]+" "+NM[u]]})],
["Visualise and Learn",[S.maps===true?fam("Concept map",function(u){return"mindmap.html#u"+u}):null,fam("Campus story",function(u){return"story.html#e"+u}),fam("Slides and handouts",function(u){return"unit"+u+".html#materials"}),["glossary.html","Tamil glossary"],["simulation.html","Simulation"]]],
["Practise",[fam("Unit quiz",function(u){return"unit"+u+".html#quiz"}),["practice.html","Practice quiz and game"],["quiz.html","Case quiz"],["ticket.html","After class ticket"],["orientation.html?mode=end","End-of-course check"]]],
["AI Coach",[["coach.html","Build your prompt"],["agent.html","Class agent"]]],
["Team arena",[fam("Class vote",function(u){return"vote.html#d"+(2*u-1)}),fam("Role-play",function(u){return"roleplay.html#u"+u})]]
];
G.push(["Exam",[["revision.html","Exam revision"],["last24.html","Last 24 hours"]]]);
function item(l){if(l.fam)return'<div class="fam"><span class="fl">'+l.fam+'</span><span class="fc">'+l.f.map(function(f,i){return'<a href="'+f+'" aria-label="'+l.fam+', Unit '+RM[i+1]+'">'+RM[i+1]+'</a>'}).join("")+'</span></div>';return'<a href="'+l[0]+'">'+l[1]+'</a>'}
var h=G.map(function(g){return'<details class="dd"'+(g[0]==="Exam"?' id="examgrp"':'')+'><summary>'+g[0]+'</summary><div class="dm">'+g[1].filter(Boolean).map(item).join("")+'</div></details>'}).join("");
h+='<a class="sr" href="search.html">\uD83D\uDD0D Search</a>';
h+='<div class="tl"><button type="button" data-v="ta" aria-pressed="true">\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD: <b data-s="ta">ON</b></button><button type="button" data-v="ls" id="vlis">\uD83D\uDD0A Listen</button><button type="button" data-v="fm" aria-label="Smaller text">A\u2212</button><button type="button" data-v="fp" aria-label="Bigger text">A+</button><button type="button" data-v="hc" aria-label="High contrast" aria-pressed="false">Contrast</button><button type="button" data-v="th" aria-label="Change theme">\uD83C\uDFA8 Theme: <b data-s="th">Classic</b></button></div>';
var nav=document.querySelector("nav.nav");
if(nav){nav.innerHTML=h}
else{var kb=document.querySelector(".kbanner");nav=document.createElement("nav");nav.className="gnav";nav.setAttribute("aria-label","Sections");nav.innerHTML=h;
 if(kb)kb.parentNode.insertBefore(nav,kb.nextSibling);else document.body.insertBefore(nav,document.body.firstChild);
(function(){var NT=(window.SITE||{}).notice;if(!NT||!NT.en)return;var end=NT.until?new Date(NT.until+"T23:59:59"):null;if(end&&end<new Date())return;
var id=NT.en.slice(0,24)+"|"+(NT.until||""),gone=false;try{gone=localStorage.getItem("hve_nd")===id}catch(e){}if(gone)return;
function E(x){return String(x).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var b=document.createElement("div");b.id="gnote";b.setAttribute("role","status");b.style.cssText="background:#fff3c4;color:#4a3b00;border-bottom:2px solid #e0b400;padding:8px 14px;font-size:16px;line-height:1.45;display:flex;gap:10px;align-items:flex-start";
b.innerHTML='<span style="font-size:20px" aria-hidden="true">\uD83D\uDCE2</span><div style="flex:1"><b>'+E(NT.en)+'</b>'+(NT.ta?'<div lang="ta" style="display:block;color:#6b5800;font-size:.95em">'+E(NT.ta)+'</div>':'')+'</div><button type="button" aria-label="Close notice" style="font:inherit;border:0;background:transparent;color:inherit;font-size:20px;cursor:pointer">\u2715</button>';
nav.parentNode.insertBefore(b,nav.nextSibling);b.querySelector("button").onclick=function(){try{localStorage.setItem("hve_nd",id)}catch(e){}b.remove()};
var st=document.createElement("style");st.textContent="html.pm #gnote{display:none!important}@media print{#gnote{display:none!important}}";document.head.appendChild(st)})();
 var st=document.createElement("style");st.textContent=".gnav{position:sticky;top:0;z-index:30;background:#1f3864;display:flex;flex-wrap:wrap;gap:0 2px;justify-content:center;padding:0 8px}.gnav .dd{position:relative}.gnav .dd summary{list-style:none;cursor:pointer;color:#fff;padding:12px 10px;font-weight:700;font-size:15px;border-bottom:3px solid transparent}.gnav .dd summary::-webkit-details-marker{display:none}.gnav .dd summary:after{content:' \\25BE'}.gnav .dd[open] summary,.gnav .dd summary:hover{border-bottom-color:#fff}.gnav .dm{position:absolute;left:0;top:100%;min-width:230px;background:#1f3864;border:1px solid rgba(255,255,255,.35);border-radius:0 0 8px 8px;padding:4px 0;box-shadow:0 6px 16px rgba(0,0,0,.25)}.gnav .dm>a{display:block;color:#fff;font-size:15px;padding:11px 16px;text-decoration:none}.gnav .dm>a:hover{background:rgba(255,255,255,.14)}html[data-th=saarathi]{--bg:#fbf6ef;--card:#fff;--ink:#1d1b3a;--mut:#5f5a78;--navy:#2c2f86;--line:#e5dac9;--ok:#1b7f3b;--bad:#b3261e;color-scheme:light}html[data-th=night]{--bg:#0e1119;--card:#181d2b;--ink:#e8edf7;--mut:#9aa6bd;--navy:#9db8ee;--line:#2d374c;--ok:#74d08f;--bad:#ff9a92;color-scheme:dark}html[data-th=saarathi] .gnav,html[data-th=saarathi] .gnav .dm,html[data-th=saarathi] nav.nav{background:#2c2f86}html[data-th=saarathi] .gnav .dd[open] summary,html[data-th=saarathi] .gnav .dd summary:hover,html[data-th=saarathi] .gnav .sr:hover{border-bottom-color:#f4a21a}html[data-th=night] .gnav,html[data-th=night] .gnav .dm{background:#161b2b}html[data-th=night] .big,html[data-th=night] .btn.p,html[data-th=night] button.big{color:#10151f}.gnav .sr,nav.nav .sr{color:#fff;padding:12px 10px;font-weight:700;font-size:15px;text-decoration:none;border-bottom:3px solid transparent}.gnav .sr:hover,nav.nav .sr:hover{border-bottom-color:#fff}";
 document.head.appendChild(st)}
var vs=document.createElement("style");
vs.textContent=".nav .dm>a{display:block}html.tamiloff [lang=ta],html.tamiloff .ta,html.tamiloff .tx{display:none!important}"+
".nav .dm .fam,.gnav .dm .fam{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px;padding:6px 12px 6px 16px;color:#fff;font-size:15px}.nav .dm .fam .fl,.gnav .dm .fam .fl{flex-basis:100%}.nav .dm .fam .fc,.gnav .dm .fam .fc{display:flex;gap:6px;width:100%}.nav .dm .fam a,.gnav .dm .fam a{display:block!important;flex:1;text-align:center;width:auto!important;padding:7px 4px!important;margin:0;border:1px solid rgba(255,255,255,.5);border-radius:8px;color:#fff;text-decoration:none;font-weight:700}.nav .dm .fam a:hover,.gnav .dm .fam a:hover{background:rgba(255,255,255,.2)}"+
".nav .tl,.gnav .tl{flex-basis:100%;display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:6px 4px 8px;border-top:1px solid rgba(255,255,255,.22)}.tl button{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.55);border-radius:8px;font:inherit;font-weight:700;font-size:13.5px;padding:6px 9px;cursor:pointer;line-height:1.2}.tl button[aria-pressed=true]{background:#fff;color:#1f3864}.tl button.on{background:#ffe08a;color:#1f3864}.tl b{font-weight:800}"+
"html.hc a{text-decoration:underline}html.pm nav,html.pm .kbanner,html.pm footer,html.pm #gfoot{display:none!important}"+
"#vpres{display:none;position:fixed;right:14px;bottom:14px;z-index:60;border:2px solid #fff;background:#1f3864;color:#fff;border-radius:999px;padding:11px 18px;font:700 16px system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.35);cursor:pointer}html.pm #vpres{background:#b00020}#vtoast{position:fixed;left:50%;bottom:70px;transform:translateX(-50%);background:#1b2437;color:#fff;border-radius:10px;padding:10px 14px;z-index:70;max-width:90vw;font-size:15px}"+
"@media(min-width:700px){#vpres{display:block}}@media(max-width:600px){.nav .dd summary,.gnav .dd summary{padding:11px 7px;font-size:14.5px}}"+
"@media(min-width:1024px){html:not(.home) main{max-width:980px}body[data-u] main{max-width:1180px}body[data-u] #app{column-count:2;column-gap:18px}body[data-u] #app .card,body[data-u] #app .step{break-inside:avoid}body[data-u] #app .hd,body[data-u] #app .wide,body[data-u] #app .toc{column-span:all}}"+
"html.hc body,html.hc body *{background-color:#000!important;color:#fff!important;border-color:#fff!important;box-shadow:none!important;text-shadow:none!important}html.hc a,html.hc a *{color:#ffeb3b!important}html.hc .card,html.hc .block,html.hc button,html.hc .btn,html.hc details,html.hc .dm{border:2px solid #fff!important}";
document.head.appendChild(vs);
if(!window.hveSaarathi){var ks=document.createElement("script");ks.src="saarathi.js?v=20261227b";document.head.appendChild(ks)}
if(!window.hveJoin){var js=document.createElement("script");js.src="join.js?v=20261226j";document.head.appendChild(js)}
var xb=document.createElement("button");xb.id="vpres";xb.type="button";xb.textContent="\uD83D\uDDA5 Present";document.body.appendChild(xb);
/* footer: contact on every inner page */
if(!home){var mn=document.querySelector("main");if(mn&&!document.getElementById("gfoot")){var gf=document.createElement("p");gf.id="gfoot";gf.className="sub";gf.style.cssText="text-align:center;margin:26px 0 8px";gf.innerHTML='<a href="index.html#contact">Contact your teacher</a> \u00B7 <a href="index.html">Course home</a>';mn.appendChild(gf)}}
/* toast */
function toast(t){var e=document.getElementById("vtoast");if(!e){e=document.createElement("div");e.id="vtoast";document.body.appendChild(e)}e.textContent=t;e.hidden=false;clearTimeout(e._t);e._t=setTimeout(function(){e.hidden=true},4200)}
/* Listen to this page: English and Tamil are each spoken in a matching voice, in page order */
var spk=false;
function vlist(){return(window.speechSynthesis&&speechSynthesis.getVoices())||[]}
function vfor(lang){var v=vlist(),k=lang==="ta"?["ta-in","ta"]:["en-in","en-gb","en"],i,j;for(i=0;i<k.length;i++)for(j=0;j<v.length;j++)if(v[j].lang.replace("_","-").toLowerCase().indexOf(k[i])===0)return v[j];return null}
function blocks(){var m=document.querySelector("main")||document.body,w=document.createTreeWalker(m,NodeFilter.SHOW_TEXT,null),out=[],last=null,L;
 while(w.nextNode()){var x=w.currentNode,t=x.nodeValue.replace(/\s+/g," ").trim(),p=x.parentElement;if(!t||!p)continue;
  if(p.closest("button,script,style,textarea,select,nav,#vpres,#vtoast,.noprint,[aria-hidden=true]")||!p.getClientRects().length)continue;
  var lg=/[\u0B80-\u0BFF]/.test(t)?"ta":"en";if(lg==="ta"&&to)continue;
  var b=p.closest("p,li,h1,h2,h3,h4,td,th,summary,label,blockquote,.step")||p;
  if(last&&last.b===b&&last.lg===lg)last.t+=" "+t;else{last={b:b,lg:lg,t:t};out.push(last)}}
 return out}
function chunks(t){var o=[],s=t.split(/(?<=[.!?\u0964])\s+/),cur="";s.forEach(function(x){if((cur+" "+x).length>180&&cur){o.push(cur);cur=x}else cur=cur?cur+" "+x:x});if(cur)o.push(cur);return o}
function stopSay(){spk=false;try{speechSynthesis.cancel()}catch(e){}var b=document.getElementById("vlis");if(b)b.innerHTML="\uD83D\uDD0A Listen"}
function listen(){if(!window.speechSynthesis){toast("Listen is not available on this phone or browser.");return}
 if(spk){stopSay();return}
 var q=[],noTa=false;blocks().forEach(function(b){if(b.lg==="ta"&&!vfor("ta")){noTa=true;return}chunks(b.t).forEach(function(c){q.push({t:c,lg:b.lg})})});
 if(!q.length){toast("Nothing to read on this page.");return}
 if(noTa)toast("No Tamil voice on this phone, so only English will be read. Install a Tamil voice in your phone's text-to-speech settings.");
 spk=true;document.getElementById("vlis").innerHTML="\u23F9 Stop";var i=0;
 (function next(){if(!spk||i>=q.length){stopSay();return}var it=q[i++],u=new SpeechSynthesisUtterance(it.t),v=vfor(it.lg);if(v){u.voice=v;u.lang=v.lang}else u.lang=it.lg==="ta"?"ta-IN":"en-IN";u.rate=it.lg==="ta"?0.9:0.95;u.onend=next;u.onerror=next;speechSynthesis.speak(u)})()}
/* controls */
function sv(k,v){wr(k,v?"1":"0")}
function setPM(on){pm=on;try{sessionStorage.setItem("hve_pm",on?"1":"0")}catch(e){}
 try{if(on&&H.requestFullscreen&&!document.fullscreenElement)H.requestFullscreen().catch(function(){});if(!on&&document.fullscreenElement)document.exitFullscreen()}catch(e){}if(on)window.scrollTo(0,0)}
nav.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-v]");if(!b)return;var v=b.getAttribute("data-v");
 if(v==="ls"){listen();return}
 if(v==="fm"&&fi>0){fi--;wr("hve_fi",String(fi))}
 if(v==="fp"&&fi<4){fi++;wr("hve_fi",String(fi))}
 if(v==="ta"){to=!to;sv("hve_to",to);if(spk)stopSay()}
 if(v==="hc"){hc=!hc;sv("hve_hc",hc)}
 sync()});
document.addEventListener("toggle",function(e){var d=e.target;if(!d.open||!d.classList||!d.classList.contains("dd"))return;var m=d.querySelector(".dm");if(!m)return;m.style.left="";m.style.right="";var W=document.documentElement.clientWidth,dl=d.getBoundingClientRect().left,z=(+document.body.style.zoom||1),w=m.offsetWidth*z,L=Math.max(6,Math.min(dl,W-6-w));m.style.right="auto";m.style.left=((L-dl)/z)+"px"},true);
xb.onclick=function(){setPM(!pm);sync()};
document.addEventListener("fullscreenchange",function(){if(!document.fullscreenElement&&pm){setPM(false);sync()}});
function hop(d){var hs=[].slice.call(document.querySelectorAll("main h1,main h2")).filter(function(x){return x.offsetParent!==null}),t=null,i;
 if(d>0){for(i=0;i<hs.length;i++)if(hs[i].getBoundingClientRect().top>40){t=hs[i];break}}else{for(i=hs.length-1;i>=0;i--)if(hs[i].getBoundingClientRect().top<-40){t=hs[i];break}}
 if(t)t.scrollIntoView({behavior:"smooth",block:"start"});else window.scrollTo({top:d>0?document.body.scrollHeight:0,behavior:"smooth"})}
document.addEventListener("keydown",function(e){if(!pm||e.ctrlKey||e.metaKey||e.altKey)return;if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||""))return;var k=e.key;
 if(k==="Escape"){setPM(false);sync()}else if(k==="ArrowRight"||k==="ArrowDown"||k==="PageDown"){hop(1);e.preventDefault()}else if(k==="ArrowLeft"||k==="ArrowUp"||k==="PageUp"){hop(-1);e.preventDefault()}});
window.addEventListener("pagehide",function(){try{speechSynthesis.cancel()}catch(e){}});
new MutationObserver(function(){if(!to)return;clearTimeout(tmr);tmr=setTimeout(strip,150)}).observe(document.body,{childList:true,subtree:true});
sync();
document.addEventListener("click",function(e){var n=document.querySelectorAll("nav .dd[open]");for(var i=0;i<n.length;i++){if(!n[i].contains(e.target)||(e.target.tagName==="A"))n[i].removeAttribute("open")}});
/* first-visit card on the home page */
if(home&&!rd("hve_diag")&&rd("hve_fv")!=="1"){var t=document.getElementById("today");var c=document.createElement("section");c.className="block";c.id="firstvisit";
 c.innerHTML='<div style="background:#eaf1ff;border:2px solid #1f3864;border-radius:12px;padding:14px;margin:12px 0;color:#1b2437"><h2 style="margin:0 0 6px;font-size:20px">New here? Start with Day 0</h2><p style="margin:4px 0 10px">Join your class with your register number, then take five small steps and a 10-question starter check. About 15 minutes, no marks.<br><span lang="ta" style="color:#44506b">புதிதாக வருகிறீர்களா? முதலில் register number-உடன் class-ல் join செய்யுங்கள்; பிறகு Day 0-ல் தொடங்குங்கள். ஐந்து சிறிய படிகள், 10 கேள்விகள் கொண்ட starter check. சுமார் 15 நிமிடம், மதிப்பெண் கிடையாது.</span></p><a class="btn" href="join.html" style="display:inline-block;background:#1f3864;color:#fff;padding:9px 14px;border-radius:10px;text-decoration:none;font-weight:700">Join your class</a> <a class="btn" href="orientation.html" style="display:inline-block;background:#fff;color:#1f3864;border:2px solid #1f3864;padding:7px 12px;border-radius:10px;text-decoration:none;font-weight:700">Begin Day 0</a> <button type="button" id="fvx" style="font:inherit;padding:8px 12px;border-radius:10px;border:2px solid #1f3864;background:#fff;color:#1f3864;font-weight:700;cursor:pointer">Not now</button></div>';
 t.parentNode.insertBefore(c,t);document.getElementById("fvx").onclick=function(){wr("hve_fv","1");c.remove()}}
}
function go(){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot()}
if(window.SITE&&window.hveExamOn)return go();
var s=document.createElement("script");s.src="site-config.js?v=20261226d";s.onload=go;s.onerror=go;document.head.appendChild(s);
})();
