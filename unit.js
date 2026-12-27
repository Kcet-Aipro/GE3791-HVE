/* Unit page renderer. Content comes from unit-data.js, openers-data.js, mindmap-data.js, story-data.js, vote-data.js, materials.js and the practice bank. Everything the student ticks or writes stays on the phone. */
(function(){
var u=+document.body.getAttribute("data-u"),S=window.SITE||{},D=(window.UNITS||{})[u],app=document.getElementById("app");
if(!D){app.textContent="Unit content is not available.";return}
var COL=["","--u1","--u2","--u3","--u4","--u5"],NAMES=["","Democratic Values","Secular Values","Scientific Values","Social Ethics","Scientific Ethics"],ROM=["","I","II","III","IV","V"];
function rd(k,d){try{var v=JSON.parse(localStorage.getItem(k)||"null");return v==null?d:v}catch(e){return d}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function bi(en,ta){return '<span class="bi"><span class="en">'+esc(en)+'</span>'+(ta?'<span class="ta" lang="ta">'+esc(ta)+'</span>':'')+'</span>'}
document.documentElement.style.setProperty("--c","var("+COL[u]+")");
var O=(window.OPENERS||{})[u]||{},M=((window.MAPS||{})[u])||null,MAT=(window.MATERIALS||{})[u]||{};
var h='';
h+='<div class="hd"><span class="sub">Unit '+ROM[u]+' · R2021 syllabus</span><h1>'+esc(D.name)+'</h1><p class="sub">'+bi('6 + 1 practice periods · no marks in the practice period','6 + 1 practice periods · practice period-ல் மதிப்பெண் கிடையாது')+'</p></div>';
/* period strip */
h+='<div class="toc row wide" style="margin:4px 0 8px">'+[['path','Path'],['topics','Topics'],['words','Key words'],['together','Together'],['quiz','Quiz'],['reflect','Write'],['materials','Slides']].map(function(x){return '<a class="btn" style="padding:5px 11px;font-size:14px" href="#'+x[0]+'">'+x[1]+'</a>'}).join('')+'</div>';
var UP=rd("hve_up",{}),st=UP[u]||[0,0,0,0,0,0,0];
/* today's path */
h+='<div class="card path wide" id="path"><h2>'+bi('Today\'s path','இன்றைய பாதை')+'</h2><div class="step"><b class="n">1</b><div>'+bi('Read the topics in plain words below (about 3 minutes).','கீழே உள்ள topics-ஐ எளிய வார்த்தைகளில் படியுங்கள் (சுமார் 3 நிமிடம்).')+'</div></div><div class="step"><b class="n">2</b><div>'+bi('Do the campus story and the class vote together.','campus story-யையும் class vote-ஐயும் சேர்ந்து செய்யுங்கள்.')+'</div></div><div class="step"><b class="n">3</b><div>'+bi('Check yourself with five questions.','ஐந்து கேள்விகளால் உங்களைச் சோதித்துக் கொள்ளுங்கள்.')+'</div></div><p class="sub" style="margin:10px 0 4px">'+bi('Tick each period when it is done. It stays on this phone.','ஒவ்வொரு period முடிந்ததும் tick செய்யுங்கள். இது உங்கள் phone-லேயே இருக்கும்.')+'</p><div class="strip7" id="s7"></div><p class="sub" id="s7t"></p><p class="sub">'+bi('Your ticks show on your passport. If you have joined your class, your teacher can see them too.','நீங்கள் tick செய்வது passport-ல் தெரியும். class-ல் join செய்திருந்தால் teacher-க்கும் தெரியும்.')+'</p></div>';
/* opener */
var L=[["hook","Start with this"],["why","Why it matters"],["how","How we will learn"],["what","What you must know"]];
if(O.hook){h+='<div class="card"><h2>Why, how, what</h2>'+L.map(function(x){var p=O[x[0]];return p?'<p><b>'+x[1]+'</b><br>'+bi(p.en,p.ta)+'</p>':''}).join("")+(O.rem?'<p class="rem"><b>Remember this</b><br>'+bi(O.rem.en,O.rem.ta)+'</p>':'')+'</div>'}
/* topics */
h+='<div class="card" id="topics"><h2>'+bi('Topics in plain words','எளிய வார்த்தைகளில் topics')+'</h2><p class="sub">'+bi('These are the topics from the syllabus. Open each one.','இவை syllabus-ல் உள்ள topics. ஒவ்வொன்றையும் திறந்து பாருங்கள்.')+'</p>'+D.topics.map(function(t){return '<details class="tp"><summary>'+esc(t.t)+'</summary><p>'+bi(t.p,t.ta)+'</p></details>'}).join("")+'</div>';
/* key terms */
if(M){var lv=[];M.branches.forEach(function(b){b.leaves.forEach(function(l){lv.push(l)})});
 h+='<div class="card" id="words"><h2>Key words <span class="sub">· முக்கிய சொற்கள்</span></h2><p class="sub">Tap the speaker to listen.</p>'+lv.map(function(l,i){return '<div class="kw"><div><b>'+esc(l.en)+'</b> <span class="ta" lang="ta">'+esc(l.ta)+'</span><br><span class="sub">'+esc(l.m)+'</span></div><button type="button" class="lis" data-i="'+i+'" aria-label="Listen to '+esc(l.en)+'">🔊</button></div>'}).join("")+'</div>';
 var LV=lv}
/* reading */
var R=D.reading,RT=R.ta||{};
h+='<div class="card"><h2>'+bi('Reading text','படிக்க வேண்டிய text')+'</h2><p><b>'+esc(R.book)+'</b></p><p>'+bi(R.idea,RT.idea)+'</p><p class="sub">'+bi('Get the excerpt from your teacher or the library. These questions help you read it.','excerpt-ஐ ஆசிரியரிடமோ library-யிலோ பெறுங்கள். படிக்க இந்தக் கேள்விகள் உதவும்.')+'</p>'+[['Before you read','படிப்பதற்கு முன்','before'],['While you read','படிக்கும் போது','while'],['After you read','படித்த பின்','after']].map(function(g){return '<p><b>'+bi(g[0],g[1])+'</b></p><ul>'+R[g[2]].map(function(x,i){return '<li>'+bi(x,RT[g[2]]&&RT[g[2]][i])+'</li>'}).join('')+'</ul>'}).join('')+'</div>';
/* do together */
var ST=window.STORY,VO=window.VOTE||[],vs=VO.filter(function(d){return d.u===u});
var epT=ST&&ST.episodes&&ST.episodes[u-1]&&ST.episodes[u-1].t;
h+='<div class="card" id="together"><h2>'+bi('Do together','சேர்ந்து செய்யுங்கள்')+'</h2><div class="row"><a class="btn p" href="story.html#e'+u+'">Campus story, episode '+u+'</a>'+vs.map(function(d){return '<a class="btn" href="vote.html#d'+d.id+'">Vote: '+esc(d.t)+'</a>'}).join("")+(u===4?'<a class="btn" href="roleplay.html">Private role-play</a>':'')+(S.maps===true?'<a class="btn" href="mindmap.html#u'+u+'">Concept map</a>':'')+'</div></div>';
/* pair and share */
if(window.PAIR&&window.PAIR[u]){var pdn=[];try{pdn=(JSON.parse(localStorage.getItem('hve_pair')||'{}')[u])||[]}catch(e){}
h+='<div class="card" id="pair"><h2>'+bi('Pair and share','ஜோடியாகப் பகிருங்கள்')+'</h2><p class="sub">'+bi('Turn to your neighbour. One speaks for 1 minute, the other listens, then swap.','உங்கள் அருகில் இருப்பவரிடம் திரும்புங்கள். ஒருவர் 1 நிமிடம் பேசுங்கள், மற்றவர் கேளுங்கள்; பிறகு மாறுங்கள்.')+'</p>'+window.PAIR[u].map(function(p,i){return '<div class="pp" style="border-top:1px solid var(--line);padding:8px 0"><p><b>'+(i+1)+'.</b> '+bi(p[0],p[1])+'</p><div class="row"><button type="button" class="btn ptm" data-i="'+i+'">'+bi('Start 2-minute timer','2 நிமிட timer தொடங்கு')+'</button><label style="display:flex;gap:8px;align-items:center"><input type="checkbox" class="pdn" data-i="'+i+'"'+(pdn[i]?' checked':'')+'><span>'+bi('We did it','நாங்கள் செய்துவிட்டோம்')+'</span></label></div><p class="sub" id="pt'+i+'" aria-live="polite"></p></div>'}).join('')+'<p class="sub">'+bi('No partner? Say it aloud to yourself, or write one line in your reflection.','துணை இல்லையா? உங்களுக்கே சத்தமாகச் சொல்லுங்கள், அல்லது reflection-ல் ஒரு வரி எழுதுங்கள்.')+'</p></div>';
var ptI=null;document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button.ptm');if(!b)return;var i=b.getAttribute('data-i'),box=document.getElementById('pt'+i),n=120;clearInterval(ptI);document.querySelectorAll('[id^=pt]').forEach(function(x){if(/^pt\d$/.test(x.id))x.textContent=''});
 function t(){var m=Math.floor(n/60),sc=n%60;box.textContent=m+':'+(sc<10?'0':'')+sc}t();ptI=setInterval(function(){n--;if(n<=0){clearInterval(ptI);box.innerHTML=bi('Time is up! Swap now.','நேரம் முடிந்தது! இப்போது மாறுங்கள்.');return}t()},1000)});
document.addEventListener('change',function(e){var c=e.target;if(!c.classList||!c.classList.contains('pdn'))return;var o={};try{o=JSON.parse(localStorage.getItem('hve_pair')||'{}')}catch(x){}var a=o[u]||[false,false,false];a[+c.getAttribute('data-i')]=c.checked;o[u]=a;try{localStorage.setItem('hve_pair',JSON.stringify(o))}catch(x){}})}
/* quiz */
h+='<div class="card wide" id="quiz"><h2>'+bi('Check yourself: 5 questions','உங்களைச் சோதியுங்கள்: 5 கேள்விகள்')+'</h2><p class="sub">'+bi('Practice only. Nothing is marked.','பயிற்சி மட்டும். மதிப்பெண் எதுவும் கிடையாது.')+'</p><div id="qz"></div></div>';
/* ask AI about this unit */
if(window.COACHD&&window.INTENTS){var CD=window.COACHD,tops=(D&&D.topics)||[];
h+='<div class="card" id="askai"><h2>'+bi(CD.ucard.en,CD.ucard.ta)+'</h2><p class="sub">'+bi(CD.uhelp.en,CD.uhelp.ta)+'</p><select id="aiT" aria-label="Topic" style="width:100%;font:inherit;padding:9px;border-radius:8px;margin:4px 0 8px">'+tops.map(function(t,i){return'<option value="'+i+'">'+esc(t.t)+'</option>'}).join('')+'</select><div class="row"><button type="button" class="btn aib" data-i="explain">'+bi(CD.ub1.en,CD.ub1.ta)+'</button><button type="button" class="btn aib" data-i="quiz">'+bi(CD.ub2.en,CD.ub2.ta)+'</button><button type="button" class="btn aib" data-i="check">'+bi(CD.ub3.en,CD.ub3.ta)+'</button><a class="btn" id="aiM" href="coach.html#u='+u+'">'+bi(CD.umore.en,CD.umore.ta)+'</a></div><p class="sub" id="aiN" aria-live="polite"></p></div>';
document.addEventListener('change',function(e){if(e.target.id==='aiT'){var a=document.getElementById('aiM');if(a)a.href='coach.html#u='+u+'&t='+e.target.value}});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button.aib');if(!b||!window.hveBuildPrompt)return;var t=+document.getElementById('aiT').value,id=b.getAttribute('data-i'),n=document.getElementById('aiN');
 var txt=window.hveBuildPrompt(u,t,id,false,id==='check'?CD.uyour.en:'');window.hveCopy(txt,function(ok){n.innerHTML=ok?bi(CD.copied.en,CD.copied.ta):bi(CD.nocopy.en,CD.nocopy.ta)})})}
/* reflection */
var RF=rd("hve_ur",{});
h+='<div class="card" id="reflect"><h2>'+bi('Think and write','சிந்தித்து எழுதுங்கள்')+'</h2><p>'+(O.ref?bi(O.ref.en,O.ref.ta):'What is one idea from this unit that you will use in daily life?')+'</p><textarea id="rf" rows="4" aria-label="My reflection" placeholder="Write here. Do not write names. It stays on this phone. · இங்கே எழுதுங்கள். பெயர்கள் எழுத வேண்டாம். இது உங்கள் phone-லேயே இருக்கும்."></textarea><div class="row"><button type="button" id="rfs">Save</button><button type="button" id="rft" hidden>Send to my teacher</button><span class="sub" id="rfm"></span></div></div>';
/* materials and exam */
var mat='';if(MAT.folder)mat='<a class="btn" href="https://drive.google.com/drive/folders/'+MAT.folder+'" target="_blank" rel="noopener">Class slides and handouts (Google Drive, view only) · வகுப்பு slides மற்றும் handouts (Google Drive, பார்க்க மட்டும்)</a>';
var ex='<a class="btn" href="revision.html#u'+u+'">Exam revision for this unit</a>';
var fl=(MAT.files||[]).map(function(f,i){return '<li><b>'+esc(f.t)+'</b> <span class="sub">('+esc(f.kind)+', '+esc(f.mb)+')</span><div class="row"><button type="button" class="btn vbtn" data-f="'+f.id+'" data-i="'+i+'" data-t="'+esc(f.t)+'">'+bi('View here','இங்கே பார்க்க')+'</button></div><div id="vf'+i+'" class="vfr" hidden></div></li>'}).join('');
var fl_html=fl?'<ul>'+fl+'</ul>':'';if(fl)mat='';   /* files listed: View here only. The folder link stays only as a fallback when no file list exists. */
if(mat||ex)h+='<div class="card wide" id="materials"><h2>'+bi('Materials','பாடப் பொருட்கள்')+'</h2><p class="sub">Tap View here to read on this page, or open in Google Drive. View only. Large slide files need Wi-Fi.</p>'+fl_html+'<div class="row">'+mat+ex+'</div></div>';

/* in-page viewer for slides and handouts */
document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button.vbtn");if(!b)return;var box=document.getElementById("vf"+b.getAttribute("data-i"));if(!box)return;
 var open=!box.hidden;document.querySelectorAll(".vfr").forEach(function(x){x.hidden=true;x.innerHTML=""});document.querySelectorAll("button.vbtn").forEach(function(x){x.innerHTML=x.__h||x.innerHTML;x.__h=x.__h});
 if(open)return;if(!b.__h)b.__h=b.innerHTML;
 box.innerHTML='<iframe src="https://drive.google.com/file/d/'+b.getAttribute("data-f")+'/preview" title="'+b.getAttribute("data-t")+'" loading="lazy" allow="autoplay" style="width:100%;height:72vh;min-height:360px;border:1px solid #c9d3e6;border-radius:10px;background:#fff"></iframe><p class="sub">If it does not load, check your internet and tap View here again.</p>';box.hidden=false;box.scrollIntoView({block:"nearest"})});
/* nav */
h+='<div class="row nx"><a class="btn" href="'+(u>1?'unit'+(u-1)+'.html':'syllabus.html')+'">← '+(u>1?'Unit '+ROM[u-1]:'Syllabus')+'</a><a class="btn" href="javascript:window.print()">Print this unit</a><a class="btn p" href="'+(u<5?'unit'+(u+1)+'.html':'orientation.html?mode=end')+'">'+(u<5?'Unit '+ROM[u+1]+' →':'End check →')+'</a></div>';
app.innerHTML=h;
/* strip */
var s7=document.getElementById("s7"),labels=["P1","P2","P3","P4","P5","P6","Practice"];
function drawS(){s7.innerHTML=st.map(function(v,i){return '<button type="button" class="p7'+(v?' on':'')+'" data-i="'+i+'" aria-pressed="'+(v?'true':'false')+'" aria-label="'+(i<6?'Period '+(i+1):'Practice period')+'">'+(v?'✓':'')+'<small>'+labels[i]+'</small></button>'}).join("");var n=st.filter(Boolean).length;document.getElementById("s7t").textContent=n+' of 7 done'+(n>=6?'. Unit stamp earned in your passport.':'')}
drawS();s7.onclick=function(e){var b=e.target.closest("button[data-i]");if(!b)return;var i=+b.getAttribute("data-i");st[i]=st[i]?0:1;UP[u]=st;wr("hve_up",UP);drawS()};
/* listen */
if(typeof LV!=="undefined"){document.querySelector(".card .kw")&&document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("button.lis");if(!b||!window.speechSynthesis)return;var l=LV[+b.getAttribute("data-i")];speechSynthesis.cancel();[[l.en,"en-IN"],[l.ta,"ta-IN"]].forEach(function(p){var x=new SpeechSynthesisUtterance(p[0]);x.lang=p[1];x.rate=.9;speechSynthesis.speak(x)})})}
/* reflection */
var ta=document.getElementById("rf");ta.value=RF[u]||"";document.getElementById("rfs").onclick=function(){RF[u]=ta.value;wr("hve_ur",RF);document.getElementById("rfm").textContent="Saved on this phone.";var tb=document.getElementById("rft");if(tb&&window.hveJoin&&hveJoin.get())tb.hidden=false};document.getElementById("rf").addEventListener("focus",function(){var t=document.getElementById("rft");if(t&&window.hveJoin&&hveJoin.get())t.hidden=false});
(function(){var tb=document.getElementById("rft");if(!tb)return;var on=window.hveJoin&&hveJoin.get();tb.hidden=!on;tb.onclick=function(){if(!ta.value.trim()){document.getElementById("rfm").textContent="Write something first.";return}RF[u]=ta.value;wr("hve_ur",RF);hveJoin.send({kind:"reflection",unit:u,a:ta.value.trim().slice(0,600)});document.getElementById("rfm").textContent="Sent to your teacher. It waits if there is no signal."}})();
/* quiz */
var QZ=document.getElementById("qz");
function loadQ(done){var list=(S.practiceBatches||[]).slice();(function next(){var f=list.shift();if(!f)return done();var s=document.createElement("script");s.src=f+"?v=20261112b";s.onload=next;s.onerror=next;document.head.appendChild(s)})()}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
loadQ(function(){var all=(window.PRACTICE||[]).concat(window.PRACTICE_ADD||[]).filter(function(q){return q.u===u});var Q=shuf(all).slice(0,5),i=0,ok=0;
 function draw(){if(i>=Q.length){var H=rd("hve_uq",{});H[u]=[ok,Q.length,new Date().toISOString().slice(0,10)];wr("hve_uq",H);QZ.innerHTML='<p><b>You got '+ok+' of '+Q.length+'.</b> '+(ok>=4?'Very good. Move on to the next unit or try the practice quiz.':'Read the topics again and try again. That is how learning works.')+'<span class="ta" lang="ta" style="display:block">'+(ok>=4?'மிகவும் நல்லது. அடுத்த unit-க்குச் செல்லுங்கள் அல்லது practice quiz முயற்சிக்கவும்.':'topics-ஐ மீண்டும் படித்து மறுபடியும் முயற்சிக்கவும். கற்றல் இப்படித்தான் நடக்கும்.')+'</span>'+'</p><div class="row"><button type="button" id="qa">Try five new questions</button></div>';document.getElementById("qa").onclick=function(){Q=shuf(all).slice(0,5);i=0;ok=0;draw()};return}
  var q=Q[i],idx=shuf([0,1,2,3].slice(0,q.o.length));QZ.innerHTML='<p class="sub">Question '+(i+1)+' of '+Q.length+'</p><div class="q"><b>'+esc(q.q)+'</b>'+idx.map(function(k){return '<button type="button" class="o" data-k="'+k+'">'+esc(q.o[k])+'</button>'}).join("")+'</div><div id="fb"></div>';
  [].forEach.call(QZ.querySelectorAll(".o"),function(b){b.onclick=function(){var k=+b.getAttribute("data-k"),c=k===q.a;if(c)ok++;[].forEach.call(QZ.querySelectorAll(".o"),function(x){x.disabled=true;if(+x.getAttribute("data-k")===q.a)x.classList.add("ok")});if(!c)b.classList.add("bad");document.getElementById("fb").innerHTML='<div class="ex">'+(c?"Correct. ":"Not quite. ")+esc(q.e||"")+'</div><div class="row"><button type="button" class="p" id="nq">'+(i+1<Q.length?"Next":"Finish")+'</button></div>';document.getElementById("nq").onclick=function(){i++;draw()}}})}
 if(!Q.length){QZ.textContent="Questions for this unit are not available yet.";return}draw()});
})();
