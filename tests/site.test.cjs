const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const root = path.resolve(__dirname,'..');

function element(value='') {
  const classes=new Set(), handlers={}, attrs={};
  return { value, handlers, attrs, textContent:'', focused:false,
    classList:{toggle(k,force){const next=force===undefined?!classes.has(k):force;next?classes.add(k):classes.delete(k);return next},contains:k=>classes.has(k),add:k=>classes.add(k)},
    addEventListener:(k,f)=>handlers[k]=f, setAttribute:(k,v)=>attrs[k]=v,
    focus(){this.focused=true} };
}
function setup(){
  const els=Object.fromEntries(['header','menuBtn','mobileMenu','quoteForm','fName','fType','fMsg','year'].map(k=>[k,element()]));
  const link=element(), faq=element(), q=element(), rev=element(), doc=element();
  els.mobileMenu.querySelectorAll=()=>[link];
  faq.querySelector=()=>q;
  let url;
  const window={scrollY:0,innerWidth:390,handlers:{},addEventListener(k,f){this.handlers[k]=f},location:{assign(x){url=x}}};
  const document=Object.assign(doc,{getElementById:id=>els[id],querySelector:()=>null,querySelectorAll:s=>s==='.faq-item'?[faq]:[rev]});
  vm.runInNewContext(fs.readFileSync(path.join(root,'assets/site.js'),'utf8'),{window,document,Date,encodeURIComponent});
  return {els,link,faq,q,window,document,readUrl:()=>url};
}
test('mobile: open, navigate, Escape and desktop resize update accessible label',()=>{
  const {els,link,window,document}=setup();
  const check=(open)=>{assert.equal(els.mobileMenu.classList.contains('open'),open);assert.equal(els.menuBtn.attrs['aria-expanded'],String(open));assert.equal(els.menuBtn.attrs['aria-label'],open?'Fechar menu':'Abrir menu')};
  els.menuBtn.handlers.click();check(true);link.handlers.click();check(false);
  els.menuBtn.handlers.click();document.handlers.keydown({key:'Escape'});check(false);assert.equal(els.menuBtn.focused,true);
  els.menuBtn.handlers.click();window.innerWidth=1200;window.handlers.resize();check(false);
});
test('FAQ expands and collapses with aria-expanded',()=>{
  const {faq,q}=setup();q.handlers.click();assert.equal(faq.classList.contains('open'),true);assert.equal(q.attrs['aria-expanded'],'true');q.handlers.click();assert.equal(faq.classList.contains('open'),false);assert.equal(q.attrs['aria-expanded'],'false');
});
test('proposal builds encoded WhatsApp link, does not send a message',()=>{
  const {els,readUrl}=setup();
  els.fName.value='João & Maria';els.fType.value='Aplicativo';els.fMsg.value='Café? Teste #1';
  let prevented=false;els.quoteForm.handlers.submit({preventDefault(){prevented=true}});
  const url=new URL(readUrl());assert.equal(prevented,true);assert.equal(url.origin,'https://wa.me');assert.equal(url.pathname,'/5511934733404');
  assert.equal(url.searchParams.get('text'),'Olá! Meu nome é João & Maria. Vim pelo site da V2 Tecnologia e tenho interesse em: Aplicativo.\n\nCafé? Teste #1');
});

test('form does not create a WhatsApp draft without an explicit selection',()=>{
  const {els,readUrl}=setup();
  els.fName.value='Pessoa Teste';els.fType.value='';
  els.quoteForm.handlers.submit({preventDefault(){}});
  assert.equal(readUrl(),undefined);
});
test('hero showcase preserves the first screen and has manual controls',()=>{
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.match(html,/<div class="hero-controls" id="heroControls" hidden>/);
  assert.equal((html.match(/class="hero-slide"/g)||[]).length,5);
  assert.match(html,/id="hero-gado" data-title="Gerencia Gado" aria-hidden="true">/);
  for(const id of ['campo','futuro','portal','crm']){
    assert.match(html,new RegExp('id="hero-'+id+'"[^>]+hidden>'));
  }
  assert.equal((html.match(/class="product case-card"/g)||[]).length,2);
  assert.match(html,/<select id="fType" required>\s*<option value="" disabled selected>/);
});
