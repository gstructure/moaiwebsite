(function(){
 var tabs=[].slice.call(document.querySelectorAll('.tab')),ps=[].slice.call(document.querySelectorAll('.panel'));
 function sel(i){tabs.forEach(function(t,j){t.setAttribute('aria-selected',j==i)});ps.forEach(function(p,j){p.classList.toggle('on',j==i);p.hidden=j!=i})}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)});t.addEventListener('keydown',function(e){if(e.key=='ArrowRight'){sel((i+1)%3);tabs[(i+1)%3].focus()}if(e.key=='ArrowLeft'){sel((i+2)%3);tabs[(i+2)%3].focus()}})});
 document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var d=new FormData(e.target);
  var m='Hola, soy '+d.get('n')+(d.get('e')?' de '+d.get('e'):'')+'. Quisiera solicitar una visita técnica en '+d.get('u')+'. Me interesa: '+d.get('q')+'.'+(d.get('d')?' '+d.get('d'):'');
  window.open('https://wa.me/593986875121?text='+encodeURIComponent(m),'_blank')});
})();
