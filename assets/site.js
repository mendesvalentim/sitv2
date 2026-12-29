(function(){
  var header=document.getElementById('header');
  function onScroll(){ header.classList.toggle('scrolled', window.scrollY>8); }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  var menuBtn=document.getElementById('menuBtn');
  var mobileMenu=document.getElementById('mobileMenu');
  function setMenu(open){
    mobileMenu.classList.toggle('open',open);
    menuBtn.setAttribute('aria-expanded',open?'true':'false');
    menuBtn.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
  }
  menuBtn.addEventListener('click',function(){
    setMenu(!mobileMenu.classList.contains('open'));
  });
  mobileMenu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click',function(){ setMenu(false); });
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape' && mobileMenu.classList.contains('open')){
      setMenu(false); menuBtn.focus();
    }
  });
  window.addEventListener('resize',function(){
    if(window.innerWidth>1100) setMenu(false);
  });

  document.querySelectorAll('.faq-item').forEach(function(item){
    var q=item.querySelector('.faq-q');
    q.addEventListener('click',function(){
      var open=item.classList.toggle('open');
      q.setAttribute('aria-expanded', open?'true':'false');
    });
  });

  document.getElementById('quoteForm').addEventListener('submit',function(e){
    e.preventDefault();
    var name=document.getElementById('fName').value.trim();
    var type=document.getElementById('fType').value;
    if(!type || !name) return;
    var msg=document.getElementById('fMsg').value.trim();
    var text='Olá! Meu nome é '+(name||'...')+'. Vim pelo site da V2 Tecnologia e tenho interesse em: '+type+'.';
    if(msg) text+='\n\n'+msg;
    // Same-tab navigation avoids popup blockers; WhatsApp still requires confirmation.
    window.location.assign('https://wa.me/5511934733404?text='+encodeURIComponent(text));
  });

  // Cases: progressive enhancement; without JS every project remains readable.
  var nav=document.getElementById('caseNavigation');
  if(nav){
    var slides=Array.from(document.querySelectorAll('.case-slide'));
    var selectors=Array.from(nav.querySelectorAll('[data-case]'));
    var count=document.getElementById('caseCount');
    var selected=0;
    function showCase(index){
      selected=(index+slides.length)%slides.length;
      slides.forEach(function(slide,i){slide.hidden=i!==selected;});
      selectors.forEach(function(button,i){button.setAttribute('aria-pressed',String(i===selected));});
      count.textContent=(selected+1)+' / '+slides.length;
    }
    if(slides.length && slides.length===selectors.length){
      selectors.forEach(function(button,i){
        button.addEventListener('click',function(){showCase(i);});
      });
      document.getElementById('casePrev').addEventListener('click',function(){showCase(selected-1);});
      document.getElementById('caseNext').addEventListener('click',function(){showCase(selected+1);});
      showCase(0);
      nav.hidden=false;
    }
  }
  document.getElementById('year').textContent=new Date().getFullYear();

  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
      });
    },{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  }else{
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('in'); });
  }
})();
