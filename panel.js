(function(){
var SV={
 car:'<svg viewBox="0 0 120 48"><path d="M8 34l3-7q3-4 17-6l11-9q4-3 11-3h22q8 0 14 5l9 8q12 2 14 8v4"/><path d="M42 12l-5 10h50l-8-10"/><circle cx="32" cy="35" r="6"/><circle cx="92" cy="35" r="6"/></svg>',
 suv:'<svg viewBox="0 0 120 48"><path d="M8 34v-9q1-4 8-5l8-1 8-8q3-3 9-3h38q7 0 11 4l8 9q8 1 9 6v7"/><path d="M40 10l-6 11h60l-8-11"/><circle cx="32" cy="35" r="6"/><circle cx="92" cy="35" r="6"/></svg>',
 truck:'<svg viewBox="0 0 120 48"><path d="M6 34v-8q0-3 4-4l24-2 9-9q2-2 6-2h14q4 0 6 3l4 8h40v14"/><path d="M50 11l-4 9h26l-3-9"/><path d="M78 20v14"/><circle cx="30" cy="35" r="6"/><circle cx="96" cy="35" r="6"/></svg>',
 big:'<svg viewBox="0 0 120 48"><path d="M5 35v-14q0-4 5-5l18-2 6-7q2-2 6-2h60q8 0 12 6l3 10q3 2 3 6v8"/><path d="M36 9v13M60 9v13M84 9v13M30 22h76"/><circle cx="28" cy="36" r="6"/><circle cx="96" cy="36" r="6"/></svg>'};
var VEH=[['car','Car','Sedan or coupe'],['suv','SUV','Crossover'],['truck','Truck','Pickup'],['big','Large','3-row or van']];
var SRV=[['Exterior Reset','Hand wash, wheels, glass, tire dressing','from $60',60],['Interior Reset','Vacuum, dash, panels, interior glass','from $60',60],['Full Detail','Inside and out, plus paint sealant','from $325',325],['Fleet or school route','A repeating schedule at your lot','Custom',0]];
var CND=[['Light dust','A quick refresh','assets/clean.jpg'],['Daily grime','Road film and fingerprints','assets/suv.jpg'],['Heavy mess','Mud, salt, buildup','assets/dirty.jpg']];
var S={veh:'',srv:'',cnd:'',day:'',win:''};
var el,scr,built=false;
function days(){var o=[],d=new Date();for(var i=1;o.length<6;i++){var x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i);if(x.getDay()===0)continue;o.push(x.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}))}return o}
function build(){
 if(built)return;built=true;
 scr=document.createElement('div');scr.className='qp-scrim';
 el=document.createElement('aside');el.className='qp';el.setAttribute('role','dialog');el.setAttribute('aria-label','Request a quote');
 el.innerHTML='<div class="qp-h"><h3>Request your detail</h3><p>Mobile detailing in Ventura County. No payment, nothing reserved until we confirm.</p><button class="qp-x" type="button" aria-label="Close">&times;</button><div class="qp-bar"><i></i><i></i><i></i><i></i><i></i></div></div>'+
 '<div class="qp-b">'+
 '<div class="qp-s" data-k="veh"><h4><span>1</span>Your vehicle</h4><div class="qp-g g4">'+VEH.map(function(v){return '<button type="button" class="qt" data-v="'+v[1]+'">'+SV[v[0]]+v[1]+'<small>'+v[2]+'</small></button>'}).join('')+'</div></div>'+
 '<div class="qp-s" data-k="srv"><h4><span>2</span>The work</h4><div class="qp-g">'+SRV.map(function(v){return '<button type="button" class="qt qr" data-v="'+v[0]+'" data-p="'+v[3]+'"><span><b>'+v[0]+'</b><small>'+v[1]+'</small></span><i>'+v[2]+'</i></button>'}).join('')+'</div></div>'+
 '<div class="qp-s" data-k="cnd"><h4><span>3</span>How is it looking?</h4><div class="qp-g g3">'+CND.map(function(v){return '<button type="button" class="qt qph" data-v="'+v[0]+'"><img src="'+v[2]+'" alt="" loading="lazy"><span>'+v[0]+'<small>'+v[1]+'</small></span></button>'}).join('')+'</div></div>'+
 '<div class="qp-s" data-k="day"><h4><span>4</span>Preferred time</h4><div class="chips" id="qd">'+days().map(function(d){return '<button type="button" class="qt" data-v="'+d+'">'+d+'</button>'}).join('')+'</div><div class="chips" id="qw" style="margin-top:10px">'+['Morning','Midday','Afternoon'].map(function(d){return '<button type="button" class="qt" data-v="'+d+'">'+d+'</button>'}).join('')+'</div></div>'+
 '<div class="qp-s" data-k="info"><h4><span>5</span>Your details</h4><label>Your name<input id="qn" autocomplete="name"></label><label>Phone or email<input id="qc" autocomplete="tel"></label><label>City or neighborhood<input id="ql"></label><label>Anything we should know? (optional)<textarea id="qm" rows="2"></textarea></label></div>'+
 '</div>'+
 '<div class="qp-f"><div class="qp-est"><span>Starting price</span><b id="qe">Choose a service</b></div><button class="qp-go" id="qg" type="button" disabled>Prepare my request</button><p>This prepares a message for you to send. Final price is confirmed before we start.</p></div>'+
 '<div class="qp-ok"><button class="qp-x" type="button" aria-label="Close" data-c>&times;</button><svg class="qp-chk" viewBox="0 0 84 84"><circle cx="42" cy="42" r="40"/><path d="M26 43l11 11 21-23"/></svg><h3 id="qh">Your request is ready.</h3><p>Copy it or send it as a text to 323-395-1134. We reply with a price and available times.</p><textarea id="qo" readonly></textarea><div class="row2"><a class="p" id="qs" href="sms:3233951134">Text it</a><button type="button" id="qy">Copy</button><a href="tel:3233951134">Call</a></div></div>';
 document.body.appendChild(scr);document.body.appendChild(el);
 scr.addEventListener('click',close);
 el.querySelectorAll('.qp-x').forEach(function(b){b.addEventListener('click',close)});
 el.addEventListener('click',function(e){var b=e.target.closest('.qt');if(!b)return;var s=b.closest('.qp-s'),k=s.dataset.k;
  if(k==='day'){var w=b.parentNode.id==='qw'?'win':'day';b.parentNode.querySelectorAll('.qt').forEach(function(x){x.classList.remove('on')});b.classList.add('on');S[w]=b.dataset.v}
  else{s.querySelectorAll('.qt').forEach(function(x){x.classList.remove('on')});b.classList.add('on');S[k]=b.dataset.v;if(k==='srv')S.p=+b.dataset.p}
  upd();if(k==='veh')scrollTo2(1);if(k==='srv')scrollTo2(2);if(k==='cnd')scrollTo2(3)});
 ['qn','qc','ql','qm'].forEach(function(i){document.getElementById(i).addEventListener('input',upd)});
 document.getElementById('qg').addEventListener('click',finish);
 document.getElementById('qy').addEventListener('click',function(){var t=document.getElementById('qo');t.select();try{navigator.clipboard.writeText(t.value)}catch(e){document.execCommand('copy')}this.textContent='Copied'});
 addEventListener('keydown',function(e){if(e.key==='Escape')close()});
}
function scrollTo2(i){var s=el.querySelectorAll('.qp-s')[i];if(s)el.querySelector('.qp-b').scrollTo({top:s.offsetTop-70,behavior:'smooth'})}
function ok(){return S.veh&&S.srv&&document.getElementById('qn').value.trim()&&document.getElementById('qc').value.trim()}
function upd(){
 var ss=el.querySelectorAll('.qp-s'),bars=el.querySelectorAll('.qp-bar i');
 var done=[S.veh,S.srv,S.cnd,S.day&&S.win,document.getElementById('qn').value.trim()&&document.getElementById('qc').value.trim()];
 done.forEach(function(d,i){ss[i].classList.toggle('ok',!!d);bars[i].classList.toggle('d',!!d)});
 var e=document.getElementById('qe');
 if(!S.srv)e.textContent='Choose a service';else if(S.p===0)e.textContent='Custom quote';else{var big=S.veh&&S.veh!=='Car';e.textContent='From $'+S.p+(big?' + size':'')}
 document.getElementById('qg').disabled=!ok();
}
function finish(){
 var v=function(i){return document.getElementById(i).value.trim()||'-'};
 var opt=function(i){return document.getElementById(i).value.trim()};
 var cnd={'Light dust':'It only needs a light refresh.','Daily grime':'It has the usual daily grime.','Heavy mess':'It is in rough shape (heavy mud and buildup).'}[S.cnd]||'';
 var veh=S.veh.toLowerCase(),when=S.day?(S.day+(S.win?' in the '+S.win.toLowerCase():'')):'';
 var isF=/fleet/i.test(S.srv);
 var t='Hi Herman, this is '+v('qn')+'.\n\n'+(isF?'I would like a quote for our '+S.srv.toLowerCase()+'.':'I would like a quote for the '+S.srv+' on my '+veh+'.')+(cnd?' '+cnd:'')+'\n\n'+(opt('ql')?'Where: '+opt('ql')+'\n':'')+(when?'Best time: '+when+'\n':'')+'Reach me at: '+v('qc')+(opt('qm')?'\n\nNotes: '+opt('qm'):'')+'\n\nSent from the Zero 2 60 Experience website.';
 document.getElementById('qo').value=t;document.getElementById('qh').textContent='Your request is ready, '+v('qn').split(' ')[0]+'.';
 document.getElementById('qs').href='sms:3233951134?&body='+encodeURIComponent(t);
 try{var ib=JSON.parse(localStorage.getItem('z260inbox')||'[]');ib.push({id:Date.now(),ts:Date.now(),n:v('qn'),c:v('qc'),v:S.veh||'Car',s:S.srv,cd:S.cnd||'Daily grime',d:S.day||'Flexible',w:S.win||'Any time',city:opt('ql')||'Ventura County',nt:opt('qm'),val:S.p||0,src:isF?'Fleet planner':'Website'});localStorage.setItem('z260inbox',JSON.stringify(ib))}catch(e){}
 el.classList.add('done');
}
function open(o){build();o=o||{};
 el.classList.remove('done');
 if(o.srv){var b=el.querySelector('[data-k=srv] [data-v="'+o.srv+'"]');if(b){el.querySelectorAll('[data-k=srv] .qt').forEach(function(x){x.classList.remove('on')});b.classList.add('on');S.srv=o.srv;S.p=+b.dataset.p}}
 if(o.note){document.getElementById('qm').value=o.note}
 upd();scr.classList.add('on');requestAnimationFrame(function(){el.classList.add('on')});
 document.documentElement.style.overflow='hidden';
}
function close(){if(!el)return;el.classList.remove('on');scr.classList.remove('on');document.documentElement.style.overflow=''}
window.z60Open=open;
document.addEventListener('click',function(e){
 var a=e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');
 if(/^book\.html/.test(h)||h==='#book'){e.preventDefault();var o={},q=h.split('?')[1];
  if(q){var r=new URLSearchParams(q).get('route');if(r){o.srv='Fleet or school route';o.note=r}}
  if(a.dataset.svc)o.srv=a.dataset.svc;
  var m=document.getElementById('mo');if(m&&m.classList.contains('open')){m.classList.remove('open');var bb=document.getElementById('burger');if(bb)bb.setAttribute('aria-expanded',false)}
  open(o)}
},true);
if(/\/book(\.html)?\/?$/.test(location.pathname)){var _r=new URLSearchParams(location.search).get('route');setTimeout(function(){open(_r?{srv:'Fleet or school route',note:_r}:{})},400)}
})();
