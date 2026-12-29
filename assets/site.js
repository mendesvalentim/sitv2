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

  document.querySelectorAll('[data-service]').forEach(function(link){
    link.addEventListener('click',function(){
      document.getElementById('fType').value=link.dataset.service;
    });
  });
  var nameInput=document.getElementById('fName');
  nameInput.addEventListener('input',function(){ nameInput.setCustomValidity(''); });
  document.getElementById('quoteForm').addEventListener('submit',function(e){
    e.preventDefault();
    var name=nameInput.value.trim();
    if(!name){
      nameInput.setCustomValidity('Informe seu nome para continuar.');
      nameInput.reportValidity();
      return;
    }
    var type=document.getElementById('fType').value;
    var msg=document.getElementById('fMsg').value.trim();
    var text='Olá! Meu nome é '+name+'. Vim pelo site da V2 Tecnologia e tenho interesse em: '+type+'.';
    if(msg) text+='\n\n'+msg;
    // Same-tab navigation avoids popup blockers; WhatsApp still requires confirmation.
    window.location.assign('https://wa.me/5511934733404?text='+encodeURIComponent(text));
  });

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


