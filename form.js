(function(){
  var go=document.getElementById('go');
  if(go){go.addEventListener('click',function(){var v=function(i){return document.getElementById(i).value.trim()||'-'};
    var o=function(i){return document.getElementById(i).value.trim()},nm=v('f1');
    var t='Hi Herman, this is '+nm+'.\n\nI would like a quote for the '+v('f5')+' on my '+v('f3').toLowerCase()+(o('f4')?' ('+o('f4')+')':'')+'.\n\n'+(o('f6')?'Where: '+o('f6')+'\n':'')+'Reach me at: '+v('f2')+'\n\nSent from the Zero 2 60 Experience website.';
    document.getElementById('msg').value=t;document.getElementById('out').hidden=false});
   document.getElementById('cp').addEventListener('click',function(){var m=document.getElementById('msg');m.select();try{navigator.clipboard.writeText(m.value)}catch(e){document.execCommand('copy')}this.textContent='Copied'});
   document.querySelectorAll('.row').forEach(function(r){r.addEventListener('click',function(){document.getElementById('f5').value=r.getAttribute('data-svc')})})}

})();