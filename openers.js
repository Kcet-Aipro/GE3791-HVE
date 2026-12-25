/* Golden circle openers in each unit card on the home page: hook, why, how, what, remember, reflect. Shown when SITE.openers is true. Nothing is stored or sent. */
(function(){
function run(){var S=window.SITE||{},O=window.OPENERS;if(S.openers!==true||!O)return;
 var L=[['hook','Start with this','இதிலிருந்து தொடங்குங்கள்'],['why','Why it matters','ஏன் முக்கியம்'],['how','How we will learn','எப்படிக் கற்போம்'],['what','What you must know','என்ன தெரிந்திருக்க வேண்டும்'],['rem','Remember this','நினைவில் வையுங்கள்'],['ref','Think about it','சிந்தித்துப் பாருங்கள்']];
 function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
 for(var u=1;u<=5;u++){var a=document.getElementById('unit-'+u),d=O[u];if(!a||!d)continue;
  var h='<details class="op"><summary>Start here: why, how and what <span lang="ta">· ஏன், எப்படி, என்ன</span></summary>'+L.map(function(x){var p=d[x[0]];return p?'<p class="opl"><b>'+x[1]+' <span lang="ta" class="opt">'+x[2]+'</span></b><br>'+esc(p.en)+'<span class="opt" lang="ta" style="display:block">'+esc(p.ta)+'</span></p>':''}).join('')+'</details>';
  var meta=a.querySelector('.meta');if(meta)meta.insertAdjacentHTML('afterend',h);else a.insertAdjacentHTML('beforeend',h)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()
})();
