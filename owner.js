const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+Math.round(n).toLocaleString();
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const today=new Date();today.setHours(12,0,0,0);
const iso=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const addd=n=>{const d=new Date(today);d.setDate(d.getDate()+n);return iso(d)};
const T=t=>{const[h,m]=t.split(':');const hh=+h;return((hh+11)%12+1)+':'+m+(hh<12?' am':' pm')};
const fd=(s,o)=>new Date(s+'T12:00').toLocaleDateString('en-US',o||{month:'short',day:'numeric'});
const ini=n=>n.replace(/Sample /,'').split(' ').map(w=>w[0]).slice(0,2).join('');
let clients=[
 {id:1,g:'Personal',n:'Sample Client A',t:'Personal',v:'Exotic coupe',last:'Dec 9',note:'Garage access code on file. Prefers mornings.'},
 {id:2,g:'Personal',n:'Sample Client B',t:'Personal',v:'SUV',last:'Dec 4',note:'Pet hair in the back seat.'},
 {id:3,g:'Company fleet',n:'Sample Logistics Co.',t:'Fleet',v:'14 vans',last:'Dec 11',note:'Every 2 weeks at the lot. Gate opens at 7.'},
 {id:4,g:'School',n:'Sample School District',t:'Fleet',v:'9 buses',last:'Dec 2',note:'Monthly. Buses are free after 3:30 pm.'},
 {id:5,g:'Personal',n:'Sample Client C',t:'Personal',v:'Sedan',last:'Nov 28',note:''},
 {id:6,g:'Property',n:'Sample Property Group',t:'Fleet',v:'6 company cars',last:'Dec 12',note:'Weekly, Fridays.'}];
let jobs=[
 {id:1,c:1,s:'Full Detail',d:addd(0),t:'09:00',p:325,st:'In progress'},
 {id:2,c:2,s:'Interior Reset',d:addd(0),t:'11:30',p:60,st:'Booked'},
 {id:3,c:3,s:'Exterior Reset',d:addd(0),t:'13:30',p:840,st:'Booked'},
 {id:4,c:5,s:'Exterior Reset',d:addd(0),t:'16:00',p:60,st:'Booked'},
 {id:5,c:6,s:'Exterior Reset',d:addd(1),t:'08:00',p:360,st:'Booked'},
 {id:6,c:4,s:'Exterior Reset',d:addd(3),t:'15:30',p:540,st:'Booked'},
 {id:7,c:1,s:'Exterior Reset',d:addd(4),t:'10:00',p:60,st:'Booked'}];
let inv=[
 {id:'1042',c:3,a:840,s:'Unpaid',date:'Dec 11'},{id:'1041',c:1,a:325,s:'Paid',date:'Dec 9'},
 {id:'1040',c:6,a:360,s:'Paid',date:'Dec 5'},{id:'1039',c:4,a:540,s:'Unpaid',date:'Dec 2'},
 {id:'1038',c:2,a:60,s:'Paid',date:'Dec 4'},{id:'1037',c:5,a:60,s:'Paid',date:'Nov 28'}];
let reqs=[
 {id:1,n:'Sample Request One',v:'2021 Porsche 911',z:'Car',s:'Full Detail',w:'Oxnard',note:'Wants it before a weekend event.',p:325},
 {id:2,n:'Sample Request Two',v:'Ford F-250',z:'SUV or truck',s:'Exterior Reset',w:'Camarillo',note:'',p:0},
 {id:3,n:'Sample Request Three',v:'12 delivery vans',z:'Large or 3-row',s:'Fleet or school route',w:'Port Hueneme',note:'Fleet route: 12 vehicles, every 2 weeks, company lot.',p:0}];
const weekly=[620,840,710,1180,960,1320,1090,1475],monthly=[3900,4500,4200,5600,6100,6800];
const GR=['Personal','Company fleet','School','Property'],GC={'Personal':'#b9a3f0','Company fleet':'#7ea6f0','School':'#6cc4b4','Property':'#e2b877'};
let goal=2500,rng=8,tile='today';
const grp=id=>(clients.find(c=>c.id==id)||{g:'Personal'}).g||'Personal';
const ICO={req:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',today:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',up:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',un:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>'};
const ago=d=>d==='Today'?0:Math.max(0,Math.round((today-new Date(d+' '+today.getFullYear()+' 12:00'))/864e5));
const cn=id=>(clients.find(c=>c.id==id)||{n:'Client'}).n;
let toastT;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)};
let selDay=addd(0),cf='All',pf='All';

/* ---- login ---- */
const PW='60';
function enter(){$('#gate').classList.add('hid');$('#app').classList.remove('hid');$('#mnav').classList.remove('hid');scrollTo(0,0);render();go('ov')}
function leave(){try{sessionStorage.removeItem('z60own')}catch(_){}$('#app').classList.add('hid');$('#mnav').classList.add('hid');$('#gate').classList.remove('hid');$('#pw').value='';$('#pw').focus()}
$('#lf').onsubmit=e=>{e.preventDefault();
 if($('#pw').value.trim()===PW){try{sessionStorage.setItem('z60own','1')}catch(_){}$('#err').textContent='';enter()}
 else{$('#err').textContent="That password isn't right. Try again.";const i=$('#pw');i.classList.remove('shake');void i.offsetWidth;i.classList.add('shake');i.select()}};
$('#out1').onclick=leave;$('#out2').onclick=leave;

/* ---- helpers ---- */
function countUp(el,to,fmt){if(RM){el.textContent=fmt(to);return}const t0=performance.now(),D=800;
 (function f(n){const p=Math.min(1,(n-t0)/D),e=1-Math.pow(1-p,3);el.textContent=fmt(to*e);if(p<1)requestAnimationFrame(f)})(t0)}
function go(v){$$('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));$$('[data-v]').forEach(b=>b.setAttribute('aria-current',b.dataset.v===v));scrollTo(0,0);if(v==='ov')kpiAnim()}
let lastK=null;
function kpiAnim(){const k=lastK;if(!k)return;countUp($('#hf1'),k.wk,money);countUp($('#hf2'),k.un,money);if($('#gnum'))countUp($('#gnum'),k.wk,money)}
/* ---- chart: single series area, hover crosshair ---- */
function chart(){
 const data=rng===8?weekly:monthly,n=data.length,W=640,H=290,L=48,R=16,Tp=26,B=30;
 const rawMax=Math.max(...data),step=rawMax>3000?2000:500,max=Math.ceil(rawMax/step)*step;
 const x=i=>L+i*(W-L-R)/(n-1),y=v=>Tp+(H-Tp-B)*(1-v/max);
 const lab=data.map((_,i)=>{const d=new Date(today);if(rng===8){d.setDate(d.getDate()-7*(n-1-i));return d.toLocaleDateString('en-US',{month:'short',day:'numeric'})}d.setDate(1);d.setMonth(d.getMonth()-(n-1-i));return d.toLocaleDateString('en-US',{month:'short'})});
 const pk=data.indexOf(rawMax),total=data.reduce((a,b)=>a+b,0);
 $('#rv').textContent=money(total);$('#rvs').textContent=rng===8?'in the last 8 weeks':'in the last 6 months';
 const pts=data.map((v,i)=>x(i)+','+y(v));
 let g='';for(let v=0;v<=max;v+=step){g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="rgba(255,255,255,.07)" stroke-width="1"/><text x="${L-10}" y="${y(v)+4}" text-anchor="end" fill="#9a928a" font-size="16">${v?'$'+(v>=1000?(v/1000)+'K':v):'0'}</text>`}
 const xl=data.map((_,i)=>(rng===6||i%2===(n-1)%2)?`<text x="${x(i)}" y="${H-8}" text-anchor="middle" fill="#9a928a" font-size="16">${lab[i]}</text>`:'').join('');
 const pa=pk===n-1?'end':'middle',px=pk===n-1?x(pk)+4:x(pk);
 $('#ch').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Revenue, sample data, ${rng===8?'last 8 weeks':'last 6 months'}, from ${money(data[0])} to ${money(data[n-1])}">
 <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9a3f0" stop-opacity=".34"/><stop offset="1" stop-color="#b9a3f0" stop-opacity="0"/></linearGradient></defs>
 ${g}${xl}<path d="M${x(0)},${y(0)} L${pts.join(' L')} L${x(n-1)},${y(0)}Z" fill="url(#ag)"/>
 <polyline points="${pts.join(' ')}" fill="none" stroke="#b9a3f0" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
 <line id="cx" y1="${Tp}" y2="${H-B}" stroke="#9a928a" stroke-width="1" stroke-dasharray="3 3" opacity="0"/><circle id="cd" r="5" fill="#b9a3f0" stroke="#1a1411" stroke-width="2" opacity="0"/>
 <circle cx="${x(pk)}" cy="${y(rawMax)}" r="4.5" fill="#b9a3f0" stroke="#1a1411" stroke-width="2"/>
 <text x="${px}" y="${y(rawMax)-12}" text-anchor="${pa}" fill="#f1eee8" font-size="17" font-weight="500">${money(rawMax)}</text>
 <rect id="hit" x="${L}" y="0" width="${W-L-R}" height="${H}" fill="transparent"/></svg><div class="tip" id="tp"></div>
 <table class="sr"><caption>Revenue, sample data</caption>${data.map((v,i)=>`<tr><th>${lab[i]}</th><td>${money(v)}</td></tr>`).join('')}</table>`;
 const svg=$('#ch svg'),tp=$('#tp');
 const mv=e=>{const r=svg.getBoundingClientRect(),pxx=(e.clientX-r.left)/r.width*W;let i=Math.round((pxx-L)/((W-L-R)/(n-1)));i=Math.max(0,Math.min(n-1,i));
  $('#cx').setAttribute('x1',x(i));$('#cx').setAttribute('x2',x(i));$('#cx').setAttribute('opacity',1);$('#cd').setAttribute('cx',x(i));$('#cd').setAttribute('cy',y(data[i]));$('#cd').setAttribute('opacity',1);
  tp.innerHTML=`<b>${money(data[i])}</b><span>${rng===8?'Week of ':''}${lab[i]}</span>`;tp.style.left=(x(i)/W*r.width)+'px';tp.style.top=(y(data[i])/H*r.height)+'px';tp.style.opacity=1};
 const lv=()=>{tp.style.opacity=0;$('#cx').setAttribute('opacity',0);$('#cd').setAttribute('opacity',0)};
 const h=$('#hit');h.addEventListener('pointermove',mv);h.addEventListener('pointerdown',mv);h.addEventListener('pointerleave',lv);
}
/* ---- gauge: this week's bookings by customer type ---- */
function gauge(wk,by){
 const R=92,cx=120,cy=116,len=Math.PI*R,arc=`M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R},${cy}`;
 let off=0,seg='';const gap=3;
 GR.forEach(k=>{const v=by[k]||0;if(!v)return;const l=Math.min(v/goal,1)*len;seg+=`<path d="${arc}" fill="none" stroke="${GC[k]}" stroke-width="14" stroke-dasharray="${Math.max(0,l-gap)} ${len*2}" stroke-dashoffset="${-off}"/>`;off+=l});
 const pct=Math.min(100,Math.round(wk/goal*100)),left=Math.max(0,goal-wk);
 $('#gauge').innerHTML=`<div class="gw"><svg viewBox="0 0 240 130" role="img" aria-label="This week's bookings, ${money(wk)} of a ${money(goal)} goal"><path d="${arc}" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="14"/>${seg}</svg><div class="gt"><b id="gnum">${money(wk)}</b><span>from ${money(goal)}</span></div></div><p class="gs">${pct}% there${left?` · ${money(left)} to go`:' · goal reached'}</p>`;
 $('#glg').innerHTML=GR.map(k=>`<div><i style="background:${GC[k]}"></i><span>${k}</span><b>${money(by[k]||0)}</b></div>`).join('');
}
function bars(){
 const by={};GR.forEach(k=>by[k]=0);
 inv.forEach(i=>by[grp(i.c)]+=i.a);jobs.forEach(j=>by[grp(j.c)]+=j.p);
 const tot=Object.values(by).reduce((a,b)=>a+b,0)||1,mx=Math.max(...Object.values(by))||1;
 $('#bars').innerHTML=GR.map(k=>`<div class="br" tabindex="0" data-share="${Math.round(by[k]/tot*100)}% of revenue"><span>${k}</span><div class="bt"><i style="width:${Math.max(3,by[k]/mx*100)}%;background:${GC[k]}"></i></div><b>${money(by[k])}</b><em>${Math.round(by[k]/tot*100)}%</em></div>`).join('');
}

/* ---- render ---- */
function jobRow(j,showDate){const now=j.st==='In progress';return`<div class="job ${now?'now':''}"><div class="t">${showDate?(j.d===addd(0)?'Today':fd(j.d))+'<br>':''}${T(j.t)}</div><div><b>${cn(j.c)}</b><p>${j.s}, ${money(j.p)}${j.r&&j.r!=='One time'?', '+j.r.toLowerCase():''}</p></div>${now?'<span class="st l">In progress</span>':`<button class="btn ghost sm" data-done="${j.id}">Mark done</button>`}</div>`}
function invRow(i,btn){const a=ago(i.date),late=i.s!=='Paid'&&a>=7;return`<div class="li"><div class="av">${ini(cn(i.c))}</div><div class="m"><b>${cn(i.c)}</b><p>Invoice ${i.id}, ${a?a+(a===1?' day ago':' days ago'):'today'}</p></div><div class="am">${money(i.a)}</div>${i.s==='Paid'?'<span class="st ok">Paid</span>':btn}</div>`}
function render(){
 const h=new Date().getHours();
 $('#gr').innerHTML=(h<12?'Good morning':h<18?'Good afternoon':'Good evening')+', <b>Herman.</b>';
 $('#dt').textContent=today.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})+'. Sample data.';
 const srt=(a,b)=>(a.d+a.t).localeCompare(b.d+b.t);
 const tj=jobs.filter(j=>j.d===addd(0)).sort(srt),upj=jobs.filter(j=>j.d>addd(0)).sort(srt);
 const wkJ=jobs.filter(j=>j.d<=addd(6));
 const wk=wkJ.reduce((s,j)=>s+j.p,0);
 const paidI=inv.filter(i=>i.s==='Paid'),unI=inv.filter(i=>i.s!=='Paid');
 const paid=paidI.reduce((s,i)=>s+i.a,0),un=unI.reduce((s,i)=>s+i.a,0);
 const first=!lastK;lastK={n:tj.length,wk,paid,un};
 const sum=a=>a.reduce((s,x)=>s+(x.p!==undefined?x.p:x.a),0);
 const T5=[['req','New requests',reqs.length,'Reply today'],['today','Today',tj.length,money(sum(tj))],['up','Upcoming',upj.length,money(sum(upj))],['un','Unpaid',unI.length,money(un)],['ok','Paid',paidI.length,money(paid)]];
 $('#tiles').innerHTML=T5.map(([k,n,c,sub])=>`<button class="tile ${k}" role="tab" data-tile="${k}" aria-selected="${tile===k}"><span class="sq"><svg viewBox="0 0 24 24">${ICO[k]}</svg><em>${c}</em></span><b>${n}</b><small>${sub}</small></button>`).join('');
 const by={};GR.forEach(k=>by[k]=0);wkJ.forEach(j=>by[grp(j.c)]+=j.p);
 gauge(wk,by);
 if(first){kpiAnim()}else{$('#hf1').textContent=money(wk);$('#hf2').textContent=money(un)}
 chart();bars();
 // lower card follows the selected tile
 const titles={req:'New requests',today:"Today's route",up:'Upcoming washes',un:'Waiting on payment',ok:'Paid invoices'};
 $('#lt').innerHTML=titles[tile]+`<span class="cn">${{req:reqs.length,today:tj.length,up:upj.length,un:unI.length,ok:paidI.length}[tile]}</span>`;
 const empty=m=>`<div class="job"><p style="color:var(--mut)">${m}</p></div>`;
 $('#lbody').innerHTML={
  req:reqs.map(r=>`<div class="li"><div class="av">${ini(r.n)}</div><div class="m"><b>${r.n}</b><p>${r.s}, ${r.w}</p></div><button class="btn lav sm" data-acc="${r.id}">Accept</button><button class="btn ghost sm" data-go="rq">Open</button></div>`).join('')||empty('No new requests. New ones from the website show up here.'),
  today:tj.map(j=>jobRow(j)).join('')||empty('No washes today.'),
  up:upj.map(j=>jobRow(j,true)).join('')||empty('Nothing booked ahead. Add a wash.'),
  un:unI.map(i=>invRow(i,`<button class="btn ghost sm" data-remind="${i.id}">Remind</button>`)).join('')||empty('All caught up.'),
  ok:paidI.map(i=>invRow(i,'')).join('')||empty('Nothing paid yet.')}[tile];
 // rail: waiting on payment
 $('#wn').textContent=unI.length?unI.length+' waiting':'All paid';
 $('#wlist').innerHTML=unI.map(i=>{const a=ago(i.date),late=a>=7;return`<div class="wi"><div class="wt"><div class="m"><b>${cn(i.c)}</b><p>Invoice ${i.id}, ${a} ${a===1?'day':'days'} ago</p></div><b class="am">${money(i.a)}</b></div><div class="wb"><i class="${late?'late':''}" style="width:${Math.max(8,Math.min(100,a/14*100))}%"></i></div><div class="wa"><span class="${late?'lt':''}">${late?'Overdue':'Due soon'}</span><button class="btn ghost sm" data-remind="${i.id}">Remind</button><button class="btn ghost sm" data-link="${i.id}">Pay link</button></div></div>`}).join('')||'<p class="hint" style="padding:6px 22px 20px">Nothing waiting. Nice.</p>';
 // sidebar: next job
 const nx=[...tj.filter(j=>j.st!=='In progress'),...upj][0];
 $('#nextc').innerHTML=nx?`<small>Next wash, ${nx.d===addd(0)?'today':fd(nx.d,{weekday:'short'})} ${T(nx.t)}</small><b>${cn(nx.c)}</b><span>${nx.s}</span>`:'<small>Next wash</small><b>Nothing booked</b>';
 const rc=reqs.length;$$('#rqc,#rqc2').forEach(e=>{e.textContent=rc||'';e.style.display=rc?'':'none'});
 // requests
 $('#rq').innerHTML=reqs.map(r=>`<div class="rq"><div class="hd"><h3>${r.n}</h3><span class="st l">${r.s}</span></div><p class="meta">${r.v} (${r.z}), ${r.w}</p>${r.note?`<p class="nt">${r.note}</p>`:''}<div class="acts"><button class="btn lav sm" data-acc="${r.id}">Accept and schedule</button><button class="btn ghost sm" data-rep="${r.id}">Draft reply</button><button class="btn ghost sm" data-dec="${r.id}">Decline</button></div></div>`).join('')||'<div class="rq"><p style="color:var(--mut)">No requests right now. New ones from the website show up here.</p></div>';
 // schedule
 $('#days').innerHTML=[...Array(7)].map((_,i)=>{const k=addd(i),n=jobs.filter(j=>j.d===k).length,d=new Date(k+'T12:00');return`<button class="day" data-day="${k}" aria-pressed="${k===selDay}"><small>${i?d.toLocaleDateString('en-US',{weekday:'short'}):'Today'}</small><b>${d.getDate()}</b><span>${n} ${n===1?'wash':'washes'}</span></button>`}).join('');
 const sj=jobs.filter(j=>j.d===selDay).sort((a,b)=>a.t.localeCompare(b.t));
 $('#sd').innerHTML=fd(selDay,{weekday:'long',month:'long',day:'numeric'})+`<span>${sj.length} ${sj.length===1?'wash':'washes'}, ${money(sj.reduce((s,j)=>s+j.p,0))}</span>`;
 $('#sl').innerHTML=sj.map(j=>jobRow(j)).join('')||'<div class="job"><p style="color:var(--mut)">Nothing booked. Add a wash to fill this day.</p></div>';
 // clients
 const q=$('#q').value.toLowerCase();
 $('#ct').innerHTML=clients.filter(c=>(cf==='All'||c.t===cf)&&(c.n+c.v+c.t).toLowerCase().includes(q)).map(c=>{const b=inv.filter(i=>i.c===c.id).reduce((s,i)=>s+i.a,0);return`<div class="li click" data-c="${c.id}"><div class="av">${ini(c.n)}</div><div class="m"><b>${c.n}</b><p>${c.t}, ${c.v}. Last wash ${c.last}</p></div><div class="am">${money(b)}</div></div>`}).join('')||'<div class="li"><p style="color:var(--mut)">No clients match.</p></div>';
 // payments
 $('#p1').textContent=money(paid);$('#p2').textContent=money(un);$('#p3').textContent=inv.length;
 $('#pt').innerHTML=inv.filter(i=>pf==='All'||i.s===pf).map(i=>`<div class="li"><div class="av">${ini(cn(i.c))}</div><div class="m"><b>${cn(i.c)}</b><p>Invoice ${i.id}, ${i.date}</p></div><span class="st ${i.s==='Paid'?'ok':'r'}">${i.s}</span><div class="am" style="min-width:70px">${money(i.a)}</div>${i.s==='Paid'?'':`<div class="ra"><button class="btn ghost sm" data-link="${i.id}">Pay link</button><button class="btn ghost sm" data-paid="${i.id}">Mark paid</button></div>`}</div>`).join('')||'<div class="li"><p style="color:var(--mut)">Nothing here.</p></div>';
}
/* ---- payments: reads config.js, works with Stripe or any link-based provider ---- */
async function payLink(id){
 const i=inv.find(x=>x.id===id),cfg=(window.Z60&&Z60.payments)||{};
 const text=u=>`Hi ${cn(i.c).replace('Sample ','')}, thanks for choosing ${(window.Z60&&Z60.business.name)||'Zero 2 60 Experience'}. Your total is ${money(i.a)}. Pay here: ${u}`;
 const share=async u=>{const m=text(u);try{await navigator.clipboard.writeText(m);toast('Payment message copied. Paste it into a text.')}catch(_){open(`<h2>Payment message</h2><div class="draft">${m}</div>`)}};
 if(cfg.mode==='stripe-api'){
  try{toast('Creating pay link...');const r=await fetch('/.netlify/functions/create-payment-link',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({amount:i.a,description:'Invoice '+i.id,client:cn(i.c),invoice:i.id})});
   const d=await r.json();if(!r.ok||!d.url)throw 0;return share(d.url)}catch(_){return toast('Could not create a Stripe link. See SETUP.md.')}}
 const tpl=cfg.linkTemplate;
 if(tpl&&!/PASTE/.test(tpl))return share(tpl.replace('{amount}',i.a).replace('{invoice}',i.id));
 toast('Preview only. Add your payment link in config.js (see SETUP.md).')}
/* ---- drawer ---- */
function open(html){$('#dr').innerHTML='<button class="x" id="cx2" aria-label="Close">&times;</button>'+html;$('#dr').classList.add('on');$('#veil').classList.add('on')}
function close(){$('#dr').classList.remove('on');$('#veil').classList.remove('on')}
const PR={'Exterior Reset':60,'Interior Reset':60,'Full Detail':325};
function newWash(cid,svc){
 open(`<h2>New wash</h2><form class="fm" id="jf"><div class="w"><label>Client</label><select id="jc">${clients.map(c=>`<option value="${c.id}" ${c.id==cid?'selected':''}>${c.n}</option>`).join('')}</select></div>
 <div><label>Service</label><select id="js">${Object.keys(PR).map(s=>`<option ${s===svc?'selected':''}>${s}</option>`).join('')}</select></div>
 <div><label>Vehicle size</label><select id="jz"><option>Car</option><option>SUV or truck</option><option>Large or 3-row</option></select></div>
 <div><label>Day</label><input type="date" id="jd" value="${addd(1)}"></div><div><label>Time</label><input type="time" id="jt" value="10:00"></div>
 <div><label>Price ($)</label><input type="number" id="jp" value="${PR[svc||'Exterior Reset']}" min="0"></div>
 <div><label>Repeat</label><select id="jr"><option>One time</option><option>Weekly</option><option>Every 2 weeks</option><option>Monthly</option></select></div>
 <div class="w"><button class="btn lav" type="submit" style="width:100%;padding:16px">Add to schedule</button></div></form><div id="jm"></div>`);
 $('#js').onchange=()=>{$('#jp').value=PR[$('#js').value]};
 $('#jf').onsubmit=e=>{e.preventDefault();const c=+$('#jc').value;
  jobs.push({id:Date.now(),c,s:$('#js').value,d:$('#jd').value,t:$('#jt').value,p:+$('#jp').value||0,st:'Booked',r:$('#jr').value});
  const m=`Hi, this is Zero 2 60 Experience. You're booked for a ${$('#js').value} on ${fd($('#jd').value,{weekday:'long',month:'long',day:'numeric'})} at ${T($('#jt').value)}. Final price is confirmed before we start. Reply here if anything changes.`;
  $('#jm').innerHTML=`<div class="draft"><b>Confirmation drafted</b>\n${m}</div><button class="btn ghost sm" style="margin-top:12px" id="cpm">Copy message</button>`;
  $('#cpm').onclick=async()=>{try{await navigator.clipboard.writeText(m);toast('Copied')}catch(_){toast('Select the text to copy')}};
  selDay=$('#jd').value;render();toast('Added to schedule')}}
function addClient(){
 open(`<h2>Add client</h2><form class="fm" id="af"><div class="w"><label>Name</label><input id="an" required></div><div><label>Type</label><select id="at"><option>Personal</option><option>Fleet</option></select></div><div><label>Vehicles</label><input id="av" placeholder="e.g. 2022 Camry"></div><div class="w"><label>Notes</label><textarea id="ano" rows="3"></textarea></div><div class="w"><button class="btn lav" type="submit" style="width:100%;padding:16px">Save client</button></div></form>`);
 $('#af').onsubmit=e=>{e.preventDefault();clients.push({id:Date.now(),n:$('#an').value,t:$('#at').value,v:$('#av').value||'-',last:'Never',note:$('#ano').value});close();render();toast('Client added')}}
/* ---- events ---- */
document.addEventListener('click',e=>{
 const t=e.target.closest('button,.li.click,[data-go]');if(!t)return;
 if(t.id==='cx2'||t.id==='veil')return close();
 if(t.dataset.v)go(t.dataset.v);
 if(t.dataset.tile){tile=t.dataset.tile;render()}
 if(t.closest('#rng')&&t.dataset.r){rng=+t.dataset.r;$$('#rng button').forEach(b=>b.setAttribute('aria-pressed',b===t));chart()}
 if(t.id==='goalb'){open(`<h2>Weekly goal</h2><form class="fm" id="gf"><div class="w"><label>Goal for the next 7 days ($)</label><input type="number" id="gv" min="100" step="50" value="${goal}"></div><div class="w"><button class="btn lav" type="submit" style="width:100%;padding:16px">Save goal</button></div></form>`);$('#gf').onsubmit=e=>{e.preventDefault();goal=Math.max(100,+$('#gv').value||goal);close();render();toast('Goal updated')}}
 if(t.dataset.go)go(t.dataset.go);
 if(t.dataset.new)newWash();
 if(t.id==='addc')addClient();
 if(t.dataset.day){selDay=t.dataset.day;render()}
 if(t.dataset.remind)toast('Reminder drafted for invoice '+t.dataset.remind+'. Preview only.');
 if(t.dataset.link)payLink(t.dataset.link);
 if(t.dataset.paid){inv.find(i=>i.id===t.dataset.paid).s='Paid';render();toast('Marked paid')}
 if(t.dataset.done){const j=jobs.find(j=>j.id==t.dataset.done);jobs=jobs.filter(x=>x!==j);inv.unshift({id:String(1043+inv.length-6),c:j.c,a:j.p,s:'Unpaid',date:'Today'});render();toast('Done. Invoice created.')}
 if(t.dataset.acc){const r=reqs.find(r=>r.id==t.dataset.acc);const id=Date.now();clients.push({id,n:r.n,t:r.s.startsWith('Fleet')?'Fleet':'Personal',v:r.v,last:'New',note:r.note});
  const svc=PR[r.s]!==undefined?r.s:'Exterior Reset';jobs.push({id,c:id,s:svc,d:addd(1),t:'10:00',p:r.p||PR[svc],st:'Booked'});reqs=reqs.filter(x=>x!==r);selDay=addd(1);render();toast('Scheduled for tomorrow at 10:00 am')}
 if(t.dataset.dec){reqs=reqs.filter(r=>r.id!=t.dataset.dec);render();toast('Request declined')}
 if(t.dataset.rep){const r=reqs.find(r=>r.id==t.dataset.rep);const m=`Hi ${r.n.replace('Sample ','')}, thanks for reaching out to Zero 2 60 Experience about a ${r.s}. Here is your price and times: [add price]. Reply to lock in a time.`;navigator.clipboard&&navigator.clipboard.writeText(m).then(()=>toast('Reply copied'),()=>toast('Reply drafted'))}
 if(t.closest('#cf')&&t.dataset.f){cf=t.dataset.f;$$('#cf .chip').forEach(b=>b.setAttribute('aria-pressed',b===t));render()}
 if(t.closest('#pf')&&t.dataset.f){pf=t.dataset.f;$$('#pf .chip').forEach(b=>b.setAttribute('aria-pressed',b===t));render()}
 if(t.dataset.c){const c=clients.find(c=>c.id==t.dataset.c),b=inv.filter(i=>i.c===c.id);
  open(`<span class="st ${c.t==='Fleet'?'l':''}">${c.t}</span><h2>${c.n}</h2><div class="dr"><span>Vehicles</span><span>${c.v}</span></div><div class="dr"><span>Last wash</span><span>${c.last}</span></div><div class="dr"><span>Billed</span><span>${money(b.reduce((s,i)=>s+i.a,0))}</span></div><div class="dr"><span>Unpaid</span><span>${money(b.filter(i=>i.s!=='Paid').reduce((s,i)=>s+i.a,0))}</span></div><p style="margin:22px 0 6px;color:var(--mut);font-size:14px">Notes</p><p>${c.note||'No notes yet.'}</p><button class="btn lav" style="margin-top:26px;width:100%;padding:16px" id="cbk" data-cid="${c.id}">Book a wash</button>`)}
 if(t.id==='cbk'){const id=+t.dataset.cid;newWash(id)}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
$('#q').addEventListener('input',render);
$('#veil').addEventListener('click',close);
let ok=false;try{ok=sessionStorage.getItem('z60own')==='1'}catch(_){}
if(ok)enter();
