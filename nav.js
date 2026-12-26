/* Shared menu for every page, view options (Tamil first, bigger text, high contrast) and the first-visit card.
   EDIT THE MENU HERE ONLY. The home page replaces its static menu with this one when the page loads. */
(function(){
function boot(){
var S=window.SITE||{};var home=!!document.getElementById("today");
var exam=window.hveExamOn?hveExamOn():false;
function rd(k){try{return localStorage.getItem(k)}catch(e){return null}}
function wr(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var H=document.documentElement;
if(rd("hve_tf")==="1")H.classList.add("tf");
if(rd("hve_hc")==="1")H.classList.add("hc");
var fs=+rd("hve_fs")||0;if(fs)document.body.style.zoom=[1,1.12,1.25][fs];
var G=[
["Course",[["orientation.html","Day 0: begin here"],["syllabus.html","Syllabus and outcomes"],["index.html#overview","Overview"],["index.html#resources","Learning resources"],["index.html#schedule","Weekly schedule"],["index.html#assessment","Assessment"],["index.html#contact","Contact"]]],
["Units",[["unit1.html","Unit I Democratic Values"],["unit2.html","Unit II Secular Values"],["unit3.html","Unit III Scientific Values"],["unit4.html","Unit IV Social Ethics"],["unit5.html","Unit V Scientific Ethics"]]],
["Learn together",[["story.html","Campus story"],["vote.html","Class vote"],S.maps===true?["mindmap.html","Concept maps"]:null,["simulation.html","Simulation"],["agent.html","Class agent"]]],
["Practise",[["practice.html","Practice quiz"],["quiz.html","Case quiz"],["ticket.html","After class"],["orientation.html?mode=end","End check"]]]
];
if(exam)G.push(["Exam",[["revision.html","Exam revision"],["last24.html","Last 24 hours"]]]);
var h=G.map(function(g){return '<details class="dd"'+(g[0]==="Exam"?' id="examgrp"':'')+'><summary>'+g[0]+'</summary><div class="dm">'+g[1].filter(Boolean).map(function(l){return '<a href="'+l[0]+'">'+l[1]+'</a>'}).join("")+'</div></details>'}).join("");
h+='<a class="solo" href="passport.html">My passport</a>';
h+='<details class="dd vw"><summary aria-label="View options">Aa</summary><div class="dm"><button type="button" data-v="tf">Tamil first · தமிழ் முதலில்</button><button type="button" data-v="fs">Bigger text</button><button type="button" data-v="hc">High contrast</button></div></details>';
var nav=document.querySelector("nav.nav");
if(nav){nav.innerHTML=h}
else{var kb=document.querySelector(".kbanner");nav=document.createElement("nav");nav.className="gnav";nav.setAttribute("aria-label","Sections");nav.innerHTML=h;
 if(kb)kb.parentNode.insertBefore(nav,kb.nextSibling);else document.body.insertBefore(nav,document.body.firstChild);
 var st=document.createElement("style");st.textContent=".gnav{position:sticky;top:0;z-index:30;background:#1f3864;display:flex;flex-wrap:wrap;gap:0 2px;justify-content:center;padding:0 8px}.gnav a.solo{color:#fff;text-decoration:none;padding:12px 10px;font-weight:700;font-size:15px}.gnav .dd{position:relative}.gnav .dd summary{list-style:none;cursor:pointer;color:#fff;padding:12px 10px;font-weight:700;font-size:15px;border-bottom:3px solid transparent}.gnav .dd summary::-webkit-details-marker{display:none}.gnav .dd summary:after{content:' \\25BE'}.gnav .dd[open] summary,.gnav .dd summary:hover{border-bottom-color:#fff}.gnav .dm{position:absolute;left:0;top:100%;min-width:210px;background:#1f3864;border:1px solid rgba(255,255,255,.35);border-radius:0 0 8px 8px;padding:4px 0;box-shadow:0 6px 16px rgba(0,0,0,.25)}.gnav .dm a,.gnav .dm button{display:block;width:100%;text-align:left;background:none;border:0;color:#fff;font:inherit;font-size:15px;padding:11px 16px;text-decoration:none;cursor:pointer}.gnav .dm a:hover,.gnav .dm button:hover{background:rgba(255,255,255,.14)}@media(max-width:760px){.gnav .dd:nth-last-child(-n+3) .dm{left:auto;right:0}}";
 document.head.appendChild(st)}
var vs=document.createElement("style");vs.textContent="html.tf .bi{display:flex;flex-direction:column}html.tf .bi .ta,html.tf .bi [lang=ta]{order:-1}html.hc body{background:#fff!important;color:#000!important}html.hc a{text-decoration:underline}html.hc .sub,html.hc .ta{color:#000!important}.nav .dd.vw .dm,.gnav .dd.vw .dm{left:auto;right:0}.nav .dm button{display:block;width:100%;text-align:left;background:none;border:0;color:#fff;font:inherit;font-size:16px;padding:11px 16px;cursor:pointer}.nav .dm button:hover{background:rgba(255,255,255,.14)}";
document.head.appendChild(vs);
nav.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button[data-v]");if(!b)return;var v=b.getAttribute("data-v");
 if(v==="tf"){var on=!H.classList.contains("tf");H.classList.toggle("tf",on);wr("hve_tf",on?"1":"0")}
 if(v==="hc"){var o=!H.classList.contains("hc");H.classList.toggle("hc",o);wr("hve_hc",o?"1":"0")}
 if(v==="fs"){fs=(fs+1)%3;document.body.style.zoom=[1,1.12,1.25][fs];wr("hve_fs",String(fs))}});
document.addEventListener("click",function(e){var n=document.querySelectorAll("nav .dd[open]");for(var i=0;i<n.length;i++){if(!n[i].contains(e.target)||(e.target.tagName==="A"))n[i].removeAttribute("open")}});
/* first-visit card on the home page */
if(home&&!rd("hve_diag")&&rd("hve_fv")!=="1"){var t=document.getElementById("today");var c=document.createElement("section");c.className="block";c.id="firstvisit";
 c.innerHTML='<div style="background:#eaf1ff;border:2px solid #1f3864;border-radius:12px;padding:14px;margin:12px 0;color:#1b2437"><h2 style="margin:0 0 6px;font-size:20px">New here? Start with Day 0</h2><p style="margin:4px 0 10px">Five small steps and a 10-question starter check. About 15 minutes, no marks.<br><span lang="ta" style="color:#44506b">புதிதாக வருகிறீர்களா? Day 0-ல் தொடங்குங்கள். ஐந்து சிறிய படிகள், 10 கேள்விகள் கொண்ட starter check. சுமார் 15 நிமிடம், மதிப்பெண் கிடையாது.</span></p><a class="btn" href="orientation.html" style="display:inline-block;background:#1f3864;color:#fff;padding:9px 14px;border-radius:10px;text-decoration:none;font-weight:700">Begin Day 0</a> <button type="button" id="fvx" style="font:inherit;padding:8px 12px;border-radius:10px;border:2px solid #1f3864;background:#fff;color:#1f3864;font-weight:700;cursor:pointer">Not now</button></div>';
 t.parentNode.insertBefore(c,t);document.getElementById("fvx").onclick=function(){wr("hve_fv","1");c.remove()}}
}
function go(){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot()}
if(window.SITE&&window.hveExamOn)return go();
var s=document.createElement("script");s.src="site-config.js?v=20261226d";s.onload=go;s.onerror=go;document.head.appendChild(s);
})();
