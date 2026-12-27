/* Badges, streak and points for GE3791. Counted on the learner's phone from keys already stored. Marks are never used.
   Streak = days in a row when the learner opened a study page (unit, quiz, ticket, coach, role-play, story, vote, map). */
(function(){
function rd(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}}
function p2(n){return(n<10?"0":"")+n}function ymd(d){return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())}
var P=(location.pathname.split("/").pop()||"").toLowerCase();
if(/^(unit\d|practice|quiz|ticket|coach|roleplay|story|vote|mindmap|revision|last24|orientation|simulation)/.test(P)){var A=rd("hve_act",[]),t=ymd(new Date());if(A.indexOf(t)<0){A.push(t);try{localStorage.setItem("hve_act",JSON.stringify(A.slice(-150)))}catch(e){}}}
window.hveBadges=function(){
 var S=window.SITE||{},mapsOn=S.maps===true,Pp=rd("hve_p",{}),M=rd("hve_mm",{}),G=rd("hve_g",{}),T=rd("hve_today",{}),UP=rd("hve_up",{}),seenAll=Object.keys(M.seen||{}),WORDS=[17,17,15,20,16];
 var got=0,total=0,per=[],u,done=0,quizU=0;
 for(u=1;u<=5;u++){var seen=seenAll.filter(function(k){return k.indexOf("u"+u+"n")===0}).length,h=(G.h&&G.h[u])||[0,0],pd=(UP[u]||[]).filter(Boolean).length>=6;
  var f=[!!Pp["u"+u],seen>=Math.ceil(WORDS[u-1]/2),M.best&&M.best[u]!=null,h[1]>0,pd],set=mapsOn?f:[f[0],f[3],f[4]],n=set.filter(Boolean).length;total+=set.length;got+=n;per.push(n);if(pd)done++;if(f[3])quizU++}
 var days=(rd("hve_act",[])||[]).concat(T.days||[]).filter(function(x,i,a){return a.indexOf(x)===i}).sort(),best=0,run=0,i;
 for(i=0;i<days.length;i++){run=(i&&Math.round((new Date(days[i])-new Date(days[i-1]))/864e5)===1)?run+1:1;if(run>best)best=run}
 var now=new Date(),td=ymd(now),yd=ymd(new Date(now.getFullYear(),now.getMonth(),now.getDate()-1)),cur=0,L=days.length;
 if(L&&(days[L-1]===td||days[L-1]===yd)){cur=1;for(i=L-1;i>0&&Math.round((new Date(days[i])-new Date(days[i-1]))/864e5)===1;i--)cur++}
 var ex=rd("hve_exit",[]).length,rp=0;try{for(var k=0;k<localStorage.length;k++){var key=localStorage.key(k);if(/^hve_rp\d?$/.test(key)){var o=JSON.parse(localStorage.getItem(key)||"null");if(o&&(o.role!==""&&o.role!=null||(o.a5||"").trim()))rp++}}}catch(e){}
 var pr=rd("hve_pair",{}),pairDone=0;for(var pk in pr)pairDone+=(pr[pk]||[]).filter(Boolean).length;
 var j=rd("hve_join",null),ai=localStorage.getItem("hve_ai")==="1",all=per.every(function(n){return n>0});
 var B=[
  ["first",got>0,"\uD83C\uDF31","First step","Earned your first stamp","முதல் stamp கிடைத்தது"],
  ["streak3",best>=3,"\uD83D\uDD25","3-day streak","Studied here 3 days in a row","தொடர்ந்து 3 நாள் படித்தீர்கள்"],
  ["streak7",best>=7,"\u26A1","7-day streak","Studied here 7 days in a row","தொடர்ந்து 7 நாள் படித்தீர்கள்"],
  ["explorer",mapsOn&&seenAll.filter(function(k){return /^u\dn\d+$/.test(k)}).length>=40,"\uD83E\uDDED","Explorer","Opened 40 map words","40 map சொற்களைத் திறந்தீர்கள்"],
  ["all",all,"\uD83C\uDFAF","All-rounder","A stamp in every unit","ஒவ்வொரு unit-லும் ஒரு stamp"],
  ["reflect",ex>=3,"\uD83D\uDCDD","Reflector","Wrote three exit tickets","மூன்று exit ticket எழுதினீர்கள்"],
  ["finisher",done>=1,"\uD83D\uDCC5","Unit finisher","Ticked 6 periods in a unit","ஒரு unit-ல் 6 periods tick செய்தீர்கள்"],
  ["quiz",quizU>=3,"\u2753","Quiz star","Practised the quiz in 3 units","3 units-ல் quiz பயிற்சி செய்தீர்கள்"],
  ["role",rp>=1,"\uD83C\uDFAD","Role-player","Tried a role-play","ஒரு role-play முயற்சி செய்தீர்கள்"],
  ["ai",ai,"\uD83E\uDD16","AI-smart","Copied a prompt from the AI Coach","AI Coach-ல் prompt copy செய்தீர்கள்"],
  ["team",pairDone>=3,"\uD83D\uDC65","Team player","Did 3 pair-and-share prompts","3 pair-and-share செயல்களைச் செய்தீர்கள்"],
  ["member",!!j,"\uD83E\uDD1D","Class member","Joined your class online","உங்கள் class-ல் online-ல் join செய்தீர்கள்"]];
 var earned=B.filter(function(x){return x[1]}).length;
 return{got:got,total:total,per:per,streak:cur,best:best,badges:B,earned:earned,score:got+2*earned+Math.min(best,14)}};
})();
