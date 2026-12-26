/* Shared menu for every page and the View panel (text size, Tamil on/off, Tamil first, high contrast, present mode) and the first-visit card.
   EDIT THE MENU HERE ONLY. The home page replaces its static menu with this one when the page loads. */
(function(){
function boot(){
var S=window.SITE||{};var home=!!document.getElementById("today");
var exam=window.hveExamOn?hveExamOn():false;
function rd(k){try{return localStorage.getItem(k)}catch(e){return null}}
function wr(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var H=document.documentElement;
var SIZES=[0.9,1,1.12,1.25,1.4],PCT=["90%","100%","112%","125%","140%"];
var fi=rd("hve_fi");if(fi===null){var o=rd("hve_fs");fi=o?[1,2,3][+o]||1:1}fi=+fi;if(!(fi>=0&&fi<5))fi=1;
var tf=rd("hve_tf")==="1",hc=rd("hve_hc")==="1",to=rd("hve_to")==="1",pm=false;
try{pm=sessionStorage.getItem("hve_pm")==="1"}catch(e){}
var TA=/[\u0B80-\u0BFF]+(?:[\s,.\u00B7\-\u2013?!:;()]+[\u0B80-\u0BFF]+)*/g,tmr=null;
function strip(){if(!document.body)return;var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(x){var p=x.parentNode;if(!p||!/[\u0B80-\u0BFF]/.test(x.nodeValue))return 3;if(p.closest&&p.closest("nav,script,style,textarea,.tx,[lang=ta],.ta,#vexit"))return 3;return 1}});
 var L=[];while(w.nextNode())L.push(w.currentNode);
 L.forEach(function(x){var s=x.nodeValue,f=document.createDocumentFragment(),i=0,m;TA.lastIndex=0;while((m=TA.exec(s))){if(m.index>i)f.appendChild(document.createTextNode(s.slice(i,m.index)));var sp=document.createElement("span");sp.className="tx";sp.textContent=m[0];f.appendChild(sp);i=m.index+m[0].length}if(i<s.length)f.appendChild(document.createTextNode(s.slice(i)));x.parentNode.replaceChild(f,x)})}
function sync(){H.classList.toggle("tf",tf&&!to);H.classList.toggle("tamiloff",to);H.classList.toggle("hc",hc);H.classList.toggle("pm",pm);
 var z=pm?1.35:SIZES[fi];document.body.style.zoom=z===1?"":z;
 var q=function(k,t){var e=document.querySelectorAll('[data-s="'+k+'"]');for(var i=0;i<e.length;i++)e[i].textContent=t};
 q("fs",PCT[fi]);q("ta",to?"Off":"On");q("tf",tf?"On":"Off");q("hc",hc?"On":"Off");q("pm",pm?"On":"Off");
 var x=document.getElementById("vexit");if(x)x.hidden=!pm;
 if(to)strip()}
var G=[
["Home",[["index.html","Home page"],["join.html","Join your class"],["orientation.html","Day 0: begin here"],["syllabus.html","Syllabus and outcomes"],["index.html#schedule","Weekly schedule"],["index.html#assessment","Assessment"],["index.html#resources","Learning resources"],["index.html#overview","Overview"],["index.html#contact","Contact"]]],
["Units",[["unit1.html","Unit I Democratic Values"],["unit2.html","Unit II Secular Values"],["unit3.html","Unit III Scientific Values"],["unit4.html","Unit IV Social Ethics"],["unit5.html","Unit V Scientific Ethics"]]],
["Visualise and Learn",[["story.html","Campus story"],S.maps===true?["mindmap.html","Concept maps"]:null,["simulation.html","Simulation"],["roleplay.html","Role-play (Unit IV)"]]],
["AI Coach",[["agent.html","Class agent"],["ticket.html","After class ticket"],["orientation.html?mode=end","End check"]]],
["Team arena",[["vote.html","Class vote"],["practice.html","Practice quiz and game"],["quiz.html","Case quiz"],["passport.html","My passport"]]]
];
if(exam)G.push(["Exam",[["revision.html","Exam revision"],["last24.html","Last 24 hours"]]]);
var h=G.map(function(g){return '<details class="dd"'+(g[0]==="Exam"?' id="examgrp"':'')+'><summary>'+g[0]+'</summary><div class="dm">'+g[1].filter(Boolean).map(function(l){return '<a href="'+l[0]+'">'+l[1]+'</a>'}).join("")+'</div></details>'}).join("");
h+='<details class="dd vw"><summary aria-label="View options">View</summary><div class="dm vwp"><div class="vl">Text size: <b data-s="fs"></b></div><div class="two"><button type="button" data-v="fm" aria-label="Smaller text">A\u2212 Smaller</button><button type="button" data-v="fp" aria-label="Bigger text">A+ Bigger</button></div><button type="button" data-v="ta">Tamil \u00B7 \u0BA4\u0BAE\u0BBF\u0BB4\u0BCD: <b data-s="ta"></b></button><button type="button" data-v="tf">Tamil first: <b data-s="tf"></b></button><button type="button" data-v="hc">High contrast: <b data-s="hc"></b></button><button type="button" data-v="pm">Present mode (projector): <b data-s="pm"></b></button><button type="button" data-v="rs">Reset all</button></div></details>';
var nav=document.querySelector("nav.nav");
if(nav){nav.innerHTML=h}
else{var kb=document.querySelector(".kbanner");nav=document.createElement("nav");nav.className="gnav";nav.setAttribute("aria-label","Sections");nav.innerHTML=h;
 if(kb)kb.parentNode.insertBefore(nav,kb.nextSibling);else document.body.insertBefore(nav,document.body.firstChild);
 var st=document.createElement("style");st.textContent=".gnav{position:sticky;top:0;z-index:30;background:#1f3864;display:flex;flex-wrap:wrap;gap:0 2px;justify-content:center;padding:0 8px}.gnav a.solo{color:#fff;text-decoration:none;padding:12px 10px;font-weight:700;font-size:15px}.gnav .dd{position:relative}.gnav .dd summary{list-style:none;cursor:pointer;color:#fff;padding:12px 10px;font-weight:700;font-size:15px;border-bottom:3px solid transparent}.gnav .dd summary::-webkit-details-marker{display:none}.gnav .dd summary:after{content:' \\25BE'}.gnav .dd[open] summary,.gnav .dd summary:hover{border-bottom-color:#fff}.gnav .dm{position:absolute;left:0;top:100%;min-width:210px;background:#1f3864;border:1px solid rgba(255,255,255,.35);border-radius:0 0 8px 8px;padding:4px 0;box-shadow:0 6px 16px rgba(0,0,0,.25)}.gnav .dm a,.gnav .dm button{display:block;width:100%;text-align:left;background:none;border:0;color:#fff;font:inherit;font-size:15px;padding:11px 16px;text-decoration:none;cursor:pointer}.gnav .dm a:hover,.gnav .dm button:hover{background:rgba(255,255,255,.14)}@media(max-width:760px){.gnav .dd:nth-last-child(-n+3) .dm{left:auto;right:0}}";
 document.head.appendChild(st)}
var vs=document.createElement("style");vs.textContent="html.tf .bi{display:flex;flex-direction:column}html.tf .bi .ta,html.tf .bi [lang=ta]{order:-1}html.hc a{text-decoration:underline}.nav .dd.vw .dm,.gnav .dd.vw .dm{left:auto;right:0}.nav .dm button{display:block;width:100%;text-align:left;background:none;border:0;color:#fff;font:inherit;font-size:16px;padding:11px 16px;cursor:pointer}.nav .dm button:hover{background:rgba(255,255,255,.14)}";
vs.textContent+="html.tamiloff [lang=ta],html.tamiloff .ta,html.tamiloff .tx{display:none!important}.vwp .vl{color:#fff;padding:10px 16px 2px;font-size:15px}.vwp .two{display:flex}.vwp .two button{flex:1;text-align:center;border:1px solid rgba(255,255,255,.35)!important}.vwp b{color:#ffe08a}html.pm .kbanner,html.pm footer{display:none!important}#vexit{position:fixed;right:10px;bottom:10px;z-index:99;background:#b00020;color:#fff;border:2px solid #fff;border-radius:10px;padding:10px 14px;font:700 16px system-ui,sans-serif;cursor:pointer}#vexit[hidden]{display:none}html.hc body,html.hc body *{background-color:#000!important;color:#fff!important;border-color:#fff!important;box-shadow:none!important;text-shadow:none!important}html.hc a,html.hc a *{color:#ffeb3b!important}html.hc .card,html.hc .block,html.hc button,html.hc .btn,html.hc details,html.hc .dm{border:2px solid #fff!important}@media(max-width:600px){.nav .dd summary,.gnav .dd summary{padding:11px 7px;font-size:14.5px}}";
document.head.appendChild(vs);
if(!window.hveJoin){var js=document.createElement("script");js.src="join.js?v=20261226f";document.head.appendChild(js)}
var xb=document.createElement("button");xb.id="vexit";xb.type="button";xb.hidden=true;xb.textContent="Exit present mode (Esc)";document.body.appendChild(xb);
function sv(k,v){wr(k,v?"1":"0")}
function setPM(on){pm=on;try{sessionStorage.setItem("hve_pm",on?"1":"0")}catch(e){}}
nav.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-v]");if(!b)return;var v=b.getAttribute("data-v");
 if(v==="fm"&&fi>0){fi--;wr("hve_fi",String(fi))}
 if(v==="fp"&&fi<4){fi++;wr("hve_fi",String(fi))}
 if(v==="ta"){to=!to;sv("hve_to",to)}
 if(v==="tf"){tf=!tf;sv("hve_tf",tf)}
 if(v==="hc"){hc=!hc;sv("hve_hc",hc)}
 if(v==="pm"){setPM(!pm)}
 if(v==="rs"){fi=1;tf=false;hc=false;to=false;setPM(false);wr("hve_fi","1");sv("hve_tf",0);sv("hve_hc",0);sv("hve_to",0)}
 sync()});
document.addEventListener("toggle",function(e){var d=e.target;if(!d.open||!d.classList||!d.classList.contains("dd"))return;var m=d.querySelector(".dm");if(!m)return;m.style.left="";m.style.right="";var W=document.documentElement.clientWidth,dl=d.getBoundingClientRect().left,w=m.offsetWidth*(+document.body.style.zoom||1),L=Math.max(6,Math.min(dl,W-6-w));m.style.right="auto";m.style.left=((L-dl)/(+document.body.style.zoom||1))+"px"},true);
xb.onclick=function(){setPM(false);sync()};
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&pm){setPM(false);sync()}});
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
