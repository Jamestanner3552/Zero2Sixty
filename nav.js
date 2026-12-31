(function(){
  var bar=document.getElementById('bar'),b=document.getElementById('burger'),m=document.getElementById('mo'),last=0;
  function sc(){var y=scrollY;bar.classList.toggle('solid',y>40||document.body.dataset.solid==='1');bar.classList.toggle('hide',y>last&&y>520&&!m.classList.contains('open'));last=y}
  addEventListener('scroll',sc,{passive:true});sc();
  b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);m.classList.toggle('open',o);document.documentElement.style.overflow=o?'hidden':''});
  m.addEventListener('click',function(e){if(e.target.closest('a')){m.classList.remove('open');b.setAttribute('aria-expanded',false);document.documentElement.style.overflow=''}});
  addEventListener('keydown',function(e){if(e.key==='Escape'){m.classList.remove('open');b.setAttribute('aria-expanded',false);document.documentElement.style.overflow=''}});
})();