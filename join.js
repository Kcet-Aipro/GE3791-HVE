/* Class sign-in for GE3791. Optional: learners who do not join stay anonymous.
   After joining, progress counts, exit tickets and reflections the learner chooses to send reach the teacher's register.
   Stored on the phone: hve_join {reg, tok, mask}, hve_q (outbox for items not yet sent). Marks are never shown or sent. */
(function(){
if(!window.hveBadges){var bs=document.createElement("script");bs.src="badges.js?v=20261226j";document.head.appendChild(bs)}
var S=window.SITE||{},EP=(S.analytics||{}).endpoint;
function rd(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function J(){return rd("hve_join",null)}
function post(b){if(!EP)return Promise.reject(new Error("noep"));return fetch(EP,{method:"POST",body:JSON.stringify(b)}).then(function(r){return r.json()})}
function auth(b){var j=J();if(!j)return null;b.reg=j.reg;b.tok=j.tok;return b}
var busy=false;
function flush(){var j=J();if(!j||busy||(navigator.onLine===false))return;var q=rd("hve_q",[]);if(!q.length)return;busy=true;
 (function next(){var it=q[0];if(!it){busy=false;return}
  post(auth(Object.assign({op:"sub"},it))).then(function(r){
   if(r&&(r.ok||r.err==="noreg")){q.shift();wr("hve_q",q);next()}
   else{if(r&&r.err==="auth")wr("hve_authfail",1);busy=false}
  }).catch(function(){busy=false})})()}
function send(item){var q=rd("hve_q",[]);item.cid=item.cid||Math.random().toString(36).slice(2)+Date.now().toString(36);q.push(item);wr("hve_q",q.slice(-40));flush();return item.cid}
function snap(){var d0=rd("hve_diag",null),d2=rd("hve_diag2",null),ur=rd("hve_ur",{}),n=0;for(var k in ur)if(ur[k]&&String(ur[k]).trim())n++;
 var bb=window.hveBadges?hveBadges():null,nk=rd("hve_nick",null);return{d0:d0?d0.tot:null,d2:d2?d2.tot:null,up:rd("hve_up",{}),uq:rd("hve_uq",{}),refl:n,b:bb?{score:bb.score,badges:bb.earned,streak:bb.best,nk:nk&&nk.nk||"",lo:nk&&nk.lo?1:0}:null}}
function sync(force){var j=J();if(!j||!EP)return;var t=+localStorage.getItem("hve_ls")||0;if(!force&&Date.now()-t<600000)return;
 try{localStorage.setItem("hve_ls",String(Date.now()))}catch(e){}
 var b=JSON.stringify(auth({op:"sync",s:snap()}));
 try{if(navigator.sendBeacon&&navigator.sendBeacon(EP,new Blob([b],{type:"text/plain"})))return}catch(e){}
 try{fetch(EP,{method:"POST",mode:"no-cors",body:b,keepalive:true})}catch(e){}}
function out(){try{localStorage.removeItem("hve_join");localStorage.removeItem("hve_authfail");localStorage.removeItem("hve_ls")}catch(e){}}
window.hveJoin={get:J,post:post,auth:auth,send:send,flush:flush,sync:sync,snap:snap,signout:out,save:function(o){wr("hve_join",o)}};
if(J()){setTimeout(function(){flush();sync(false)},2500);window.addEventListener("online",flush);
 document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")sync(false)})}
})();
