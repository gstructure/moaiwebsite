(function(){
  document.documentElement.classList.add('js');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  // menú móvil
  var mb=$('.menu-btn'),mn=$('.mnav');
  if(mb&&mn){mb.addEventListener('click',function(){var o=mn.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'CERRAR':'MENÚ';mb.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú')});
    $$('a',mn).forEach(function(a){a.addEventListener('click',function(){mn.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.textContent='MENÚ'})})}

  // revelado + contadores
  function count(el){var to=parseFloat(el.getAttribute('data-count')),pre=el.getAttribute('data-pre')||'';if(reduce){el.textContent=pre+to;return}
    var t0=null,d=1400;function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/d,1),e=1-Math.pow(1-p,3);el.textContent=pre+Math.round(to*e);if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');if(e.target.hasAttribute('data-count'))count(e.target);io.unobserve(e.target)}})},{threshold:.15});
    $$('.rv,[data-count]').forEach(function(el){io.observe(el)});
  }else{$$('.rv').forEach(function(el){el.classList.add('in')});$$('[data-count]').forEach(function(el){el.textContent=(el.getAttribute('data-pre')||'')+el.getAttribute('data-count')})}

  // riel de plomada
  var rail=$('.rail');
  if(rail){var fill=$('b',rail),dot=$('s',rail),lab=$('span',rail),secs=$$('[data-sec]');
    function upd(){var h=document.documentElement.scrollHeight-window.innerHeight,p=h>0?window.scrollY/h:0,H=rail.clientHeight;fill.style.height=(p*H)+'px';dot.style.top=(p*H)+'px';lab.style.top=(p*H-6)+'px';
      var cur='';secs.forEach(function(s){if(s.getBoundingClientRect().top<window.innerHeight*.45)cur=s.getAttribute('data-sec')});lab.textContent=cur}
    window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd()}

  // pestañas
  $$('[role=tablist]').forEach(function(tl){var tabs=$$('[role=tab]',tl);
    function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute('aria-controls'));if(p){p.hidden=!on;p.classList.toggle('on',on)}})}
    tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});
      t.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];if(e.key==='ArrowLeft')n=tabs[(i-1+tabs.length)%tabs.length];if(n){e.preventDefault();n.focus();sel(n)}})});
    var h=location.hash.replace('#','');tabs.forEach(function(t){if(t.id===h||t.getAttribute('aria-controls')===h)sel(t)})});

  // formularios -> WhatsApp
  var WA='593986875121';
  $$('form[data-wa]').forEach(function(f){
    var tema=new URLSearchParams(location.search).get('tema');
    var sel=f.querySelector('select[name=q]');
    if(tema&&sel){$$('option',sel).forEach(function(o){if(o.getAttribute('data-t')===tema)sel.value=o.value})}
    f.addEventListener('submit',function(e){e.preventDefault();var g=function(n){var x=f.elements[n];return x?x.value.trim():''};
      var lines=['Hola, soy '+g('n')+(g('e')?' ('+g('e')+')':'')+'.','Me interesa: '+g('q')+'.'];
      if(g('u'))lines.push('Ubicación: '+g('u')+'.');if(g('d'))lines.push(g('d'));
      var base=f.getAttribute('data-wa')||'';if(base)lines.unshift(base);
      window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener')})});
})();
// accesos directos de tema (contacto)
(function(){var f=document.querySelector('form[data-wa]');if(!f)return;var s=f.querySelector('select[name=q]');
  [].slice.call(document.querySelectorAll('[data-tema]')).forEach(function(a){a.addEventListener('click',function(){var t=a.getAttribute('data-tema');[].slice.call(s.options).forEach(function(o){if(o.getAttribute('data-t')===t)s.value=o.value});setTimeout(function(){var n=f.elements.n;if(n)n.focus({preventScroll:true})},500)})})})();
