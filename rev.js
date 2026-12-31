(function(){
var sec=document.getElementById('rv');if(!sec)return;
var Q=[].slice.call(sec.querySelectorAll('.rq')),num=sec.querySelector('.num'),st=[].slice.call(sec.querySelectorAll('.st svg')),sub=sec.querySelector('.rvn p'),dots=[].slice.call(sec.querySelectorAll('.rvh i'));
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;if(reduce){num.textContent='5.0';return}
var cl=function(x,a,b){return Math.min(b,Math.max(a,x))},sg=function(p,a,b){return cl((p-a)/(b-a),0,1)},ez=function(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2};
var W=[[.16,.34,.38,.42],[.46,.62,.66,.70],[.74,.88,.93,.97]];
var raf=0;
function up(){raf=0;var r=sec.getBoundingClientRect(),p=cl(-r.top/(sec.offsetHeight-innerHeight),0,1);
 var c=ez(sg(p,0,.14));num.textContent=(5*c).toFixed(1);
 st.forEach(function(s,i){s.classList.toggle('on',c>(i+.6)/5-.001)});sub.classList.toggle('on',p>.14);var rs=document.getElementById('rsc');if(rs)rs.classList.toggle('gone',p>.05);
 Q.forEach(function(q,i){var w=W[i],a=sg(p,w[0]-.04,w[0]),o=a*(1-sg(p,w[2],w[3])),m=ez(sg(p,w[0],w[1]))*104;
  q.style.opacity=o;q.style.transform='translateY('+((1-a)*24)+'px)';
  var cm=q.querySelector('.clean'),ln=q.querySelector('.ln'),g='linear-gradient(90deg,#000 '+(m-.5)+'%,transparent '+(m+.5)+'%)';
  cm.style.webkitMaskImage=g;cm.style.maskImage=g;ln.style.left=Math.min(m,100)+'%';ln.style.opacity=(m>1&&m<99)?1:0;
  var dm=q.querySelector('.dirty');dm.style.filter='blur('+(7*(1-sg(m,0,100)*.9))+'px)';
  dots[i].style.setProperty('--k',sg(p,w[0],w[2]))});
}
addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(up)},{passive:true});addEventListener('resize',up);up();
})();
