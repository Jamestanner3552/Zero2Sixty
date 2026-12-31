
(function(){
  var mob=matchMedia('(max-width:700px)').matches;
  var pin=document.getElementById('pin'), dirty=document.getElementById('dirty'), clean=document.getElementById('clean'), cwrap=document.getElementById('cwrap'),
      edge=document.getElementById('edge'), macro=document.getElementById('macro'), vid=document.getElementById('vid'),
      bar=document.getElementById('pbar'), hint=document.getElementById('hint'),
      shd=document.querySelector('.shade'),fin=document.getElementById('fin'),
      L=[1,2,3,4].map(function(n){return document.getElementById('l'+n)});
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp=function(x,a,b){return Math.min(b,Math.max(a,x))};
  var seg=function(p,a,b){return clamp((p-a)/(b-a),0,1)};
  var ease=function(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2};

  function show(el,p,a,b,c,d){ // fade in a..b, hold, fade out c..d
    var o=seg(p,a,b)*(1-seg(p,c,d));
    el.style.opacity=o; el.style.transform='translateY('+((1-seg(p,a,b))*18-(seg(p,c,d))*10)+'px)';
  }

  var raf=0;
  function update(){
    raf=0;
    var r=pin.getBoundingClientRect();
    var total=pin.offsetHeight-innerHeight;
    var p=clamp(-r.top/total,0,1);
    if(reduce)p=1;

    // 0 - .28 dirty slow push in
    var push=1+.16*ease(seg(p,0,.3));
    dirty.style.transform='scale('+push+')';
    clean.style.transform='scale('+push+')';

    // .28 - .56 lavender wipe, left to right
    var w=ease(seg(p,.28,.56))*101;
    var m='linear-gradient(90deg,#000 '+(w-.6)+'%,transparent '+(w+.6)+'%)';cwrap.style.webkitMaskImage=m;cwrap.style.maskImage=m;
    edge.style.transform='translateX('+(Math.min(w,100)/100*innerWidth-1)+'px)';
    edge.style.opacity=(w>0.4&&w<99.4)?1:0;

    // .58 - .66 move into macro
    macro.style.opacity=seg(p,.56,.62)*(1-seg(p,.74,.78));
    macro.style.transform='scale('+(1.02+.06*seg(p,.56,.76))+')';
    // dim base layers once macro is in
    var base=1-seg(p,.56,.62);
    dirty.style.opacity=base; cwrap.style.opacity=base;
    edge.style.opacity=edge.style.opacity*base;

    // .74 - 1 pull back video, crossfade to clean still at the very end
    var vp=seg(p,.74,.96);
    if(mob){fin.style.opacity=seg(p,.72,.8);fin.style.transform='scale('+(1.55-.55*ease(seg(p,.72,.96)))+')'}
    else{vid.style.opacity=seg(p,.74,.78);}
    if(!mob&&vid.duration&&isFinite(vid.duration)){
      var t=vp*(vid.duration-.08);
      if(Math.abs(vid.currentTime-t)>.03)vid.currentTime=t;
    }

    // copy
    show(L[0],p,.02,.07,.2,.27);
    show(L[1],p,.3,.35,.5,.56);
    show(L[2],p,.6,.65,.72,.77);
    L[3].style.opacity=seg(p,.9,.97);
    shd.style.opacity=1-seg(p,.84,.95);
    if(!mob)fin.style.opacity=seg(p,.93,.975);
    L[3].style.transform='translateY('+((1-seg(p,.9,.97))*18)+'px)';
    L[3].style.pointerEvents=p>.93?'auto':'none';

    bar.style.width=(p*100)+'%';
    hint.style.opacity=p>.02?0:1;
  }
  function req(){if(!raf)raf=requestAnimationFrame(update)}
  addEventListener('scroll',req,{passive:true});
  addEventListener('resize',req);
  vid.addEventListener('loadedmetadata',req);
  if(mob){['dirty','clean','fin'].forEach(function(i){var e=document.getElementById(i);if(e)e.src='assets/'+(i=='dirty'?'dirty':'clean')+'-m.jpg'});vid.style.display='none';vid.removeAttribute('src');vid.removeAttribute('preload');try{vid.load()}catch(e){}}else vid.load();
  update();

})();
