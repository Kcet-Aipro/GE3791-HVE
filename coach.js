/* AI Coach: builds a prompt the learner copies into an AI chat. Nothing is sent from this site. */
(function(){
var D=window.COACHD,I=window.INTENTS,U=window.UNITS||{},RM=['','I','II','III','IV','V'];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function two(k){return esc(D[k].en)+'<span class="ta"> · '+esc(D[k].ta)+'</span>'}
function $(i){return document.getElementById(i)}
window.hveBuildPrompt=function(u,ti,iid,slow,mine){
 var un=U[u]||{name:''},tp=(un.topics||[])[ti]||{t:''},it=I.filter(function(x){return x.id===iid})[0]||I[0];
 var s='I am a B.E. Mechanical student in a college in Tamil Nadu, studying GE3791 Human Values and Ethics, Unit '+RM[u]+(un.name?' ('+un.name+')':'')+'. Topic: '+tp.t+'.\n';
 if(slow)s+='I am a first-time learner. Please go slow and use small steps.\n';
 s+=it.p+'\nUse simple English with a few Thanglish words (Tamil written in English letters). Do not invent facts, laws or article numbers; if you are not sure, say so.';
 if(mine&&mine.trim())s+='\n\nMy answer:\n'+mine.trim();
 return s};
window.hveCopy=function(text,d0){var done=function(ok){if(ok)try{localStorage.setItem('hve_ai','1')}catch(e){}d0(ok)};
 function fb(){var t=document.createElement('textarea');t.value=text;t.style.cssText='position:fixed;opacity:0';document.body.appendChild(t);t.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}document.body.removeChild(t);done(ok)}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(function(){done(true)},fb);else fb()};
if(!$('build'))return;
$('h').innerHTML=two('title');$('lead').innerHTML=two('lead');
var h=location.hash.match(/u=([1-5])/),tt=location.hash.match(/t=(\d+)/),S={u:h?+h[1]:1,t:tt?+tt[1]:0,i:'explain',slow:false,mine:''};
function opts(a,sel){return a.map(function(x,i){return '<option value="'+x[0]+'"'+(String(x[0])===String(sel)?' selected':'')+'>'+esc(x[1])+'</option>'}).join('')}
function build(){
 var us=[1,2,3,4,5].map(function(u){return[u,'Unit '+RM[u]+' '+(U[u]?U[u].name:'')]});
 var ts=((U[S.u]||{}).topics||[]).map(function(t,i){return[i,t.t]});
 var is=I.map(function(x){return[x.id,x.en]});
 $('build').innerHTML='<h2>'+two('build')+'</h2><label style="display:block"><b>'+two('unit')+'</b><select id="cu">'+opts(us,S.u)+'</select></label><label style="display:block"><b>'+two('topic')+'</b><select id="ct">'+opts(ts,S.t)+'</select></label><label style="display:block"><b>'+two('want')+'</b><select id="ci">'+opts(is,S.i)+'</select></label><label><input type="checkbox" id="cs"><span>'+two('slow')+'</span></label><label style="display:block"><b>'+two('mine')+'</b><textarea id="cm" aria-label="My answer"></textarea></label><b>'+two('out')+'</b><textarea id="co" class="out" aria-label="Prompt"></textarea><div class="row"><button type="button" class="big" id="cc">'+esc(D.copy.en)+' · '+esc(D.copy.ta)+'</button></div><p class="sub" id="cn" aria-live="polite"></p><p><b>'+two('open')+'</b></p><div class="row"><a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">Claude</a><a class="btn" href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT</a><a class="btn" href="https://gemini.google.com/app" target="_blank" rel="noopener">Gemini</a></div><p class="sub">'+two('nosend')+'</p>';
 $('cs').checked=S.slow;$('cm').value=S.mine;upd()}
function upd(){$('co').value=window.hveBuildPrompt(S.u,S.t,S.i,S.slow,S.mine)}
document.addEventListener('change',function(e){var t=e.target;if(t.id==='cu'){S.u=+t.value;S.t=0;build()}else if(t.id==='ct'){S.t=+t.value;upd()}else if(t.id==='ci'){S.i=t.value;upd()}else if(t.id==='cs'){S.slow=t.checked;upd()}});
document.addEventListener('input',function(e){if(e.target.id==='cm'){S.mine=e.target.value;upd()}});
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#cc');if(!b)return;window.hveCopy($('co').value,function(ok){$('cn').innerHTML=ok?two('copied'):two('nocopy');if(!ok){$('co').focus();$('co').select()}})});
build();
$('cmp').innerHTML='<h2>'+two('cmp')+'</h2><div class="cp">'+two('weak')+'</div><p class="sub">'+two('weakwhy')+'</p><div class="cp" style="background:#e3f6ee;color:#0b3d2e">'+two('strong')+'</div>';
$('rules').innerHTML='<h2>'+two('rules')+'</h2><ol>'+['r1','r2','r3','r4','r5'].map(function(k){return '<li>'+two(k)+'</li>'}).join('')+'</ol>';
$('after').innerHTML='<h2>'+two('after')+'</h2><ul><li>'+two('a1')+'</li><li>'+two('a2')+'</li><li>'+two('a3')+'</li></ul><div class="row"><a class="btn big" href="ticket.html">'+two('ticket')+'</a></div><p><a href="agent.html">'+two('agent')+'</a></p>';
})();
