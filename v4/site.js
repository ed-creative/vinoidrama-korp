/* Корпоративный театр «Вино и драма»: общие сценарии всех страниц */
(function(){
  var body=document.body, reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* появление блоков */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -8% 0px',threshold:.05});
    document.querySelectorAll('.rise').forEach(function(n){io.observe(n)});

    /* счётчики */
    var co=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return; co.unobserve(e.target);
        var el=e.target,to=+el.getAttribute('data-count'),t0=null;
        if(reduce){el.textContent=to;return;}
        function step(t){ if(!t0)t0=t; var k=Math.min(1,(t-t0)/1600); el.textContent=Math.round(to*(1-Math.pow(1-k,3))); if(k<1)requestAnimationFrame(step); }
        requestAnimationFrame(step);
      });
    },{threshold:.6});
    document.querySelectorAll('[data-count]').forEach(function(n){co.observe(n)});
  } else {
    document.querySelectorAll('.rise').forEach(function(n){n.classList.add('in')});
  }

  /* свет за курсором на первом экране */
  var st=document.querySelector('.stage');
  if(st&&!reduce){ st.addEventListener('mousemove',function(e){ var r=st.getBoundingClientRect();
    st.style.setProperty('--x',(e.clientX-r.left)+'px'); st.style.setProperty('--y',(e.clientY-r.top)+'px'); }); }

  /* репертуар: вкладки актов */
  var tabs=[].slice.call(document.querySelectorAll('.rep-tab'));
  function show(i,focus){
    tabs.forEach(function(t,j){
      var on=j===i, p=document.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected',on?'true':'false'); t.tabIndex=on?0:-1;
      p.hidden=!on; p.classList.toggle('is-on',on);
    });
    var c=tabs[i].parentNode; if(c.scrollWidth>c.clientWidth+4) c.scrollTo({left:tabs[i].offsetLeft-20,behavior:reduce?'auto':'smooth'});
    if(focus) tabs[i].focus();
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){show(i)});
    t.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){ e.preventDefault(); show((i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length,true); }
    });
  });
  function fromHash(){
    var m=location.hash.match(/^#act-(\d)$/);
    if(m&&tabs[m[1]-1]){ show(m[1]-1); var r=document.getElementById('repertuar'); if(r) r.scrollIntoView({behavior:reduce?'auto':'smooth'}); }
  }
  if(tabs.length){ window.addEventListener('hashchange',fromHash); fromHash(); }

  /* меню */
  var menu=document.getElementById('menu'), lastFocus=null;
  var openers=[].slice.call(document.querySelectorAll('[data-menu-open]'));
  function setOpen(on){
    if(!menu) return;
    if(on){ lastFocus=document.activeElement; menu.hidden=false; requestAnimationFrame(function(){menu.classList.add('is-open')}); body.classList.add('menu-open');
      var f=menu.querySelector('a,button'); if(f) f.focus(); }
    else { menu.classList.remove('is-open'); body.classList.remove('menu-open');
      setTimeout(function(){menu.hidden=true},320); if(lastFocus) lastFocus.focus(); }
    openers.forEach(function(b){b.setAttribute('aria-expanded',on?'true':'false')});
  }
  openers.forEach(function(b){b.addEventListener('click',function(){setOpen(true)})});
  document.querySelectorAll('[data-menu-close]').forEach(function(b){b.addEventListener('click',function(){setOpen(false)})});
  if(menu){ menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setOpen(false)})}); }
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&body.classList.contains('menu-open')) setOpen(false); });

  /* плавающая шапка и нижняя панель */
  var dock=document.querySelector('.dock'), bar=document.querySelector('.mbar'), hero=document.querySelector('.stage,.phead'), end=document.getElementById('kassa');
  function onScroll(){
    var lim=hero?hero.offsetHeight-80:400, y=window.scrollY||window.pageYOffset, showIt=y>lim;
    if(dock) dock.classList.toggle('show',showIt);
    if(bar){ var nearEnd=false; if(end){ nearEnd=end.getBoundingClientRect().top<window.innerHeight*.9; } bar.classList.toggle('show',showIt&&!nearEnd); }
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
})();
