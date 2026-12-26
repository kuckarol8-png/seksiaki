document.getElementById('y').textContent=new Date().getFullYear();
var D=[
{q:'Ktoś mówi „tak” na pocałunek. Co to oznacza?',o:['Że zgadza się też na wszystko inne','Że zgadza się na pocałunek, a o resztę trzeba zapytać','Że nie może już zmienić zdania'],a:1,e:'Zgoda jest konkretna. „Tak” na jedną rzecz dotyczy tylko tej rzeczy.'},
{q:'Ktoś w trakcie intymnej sytuacji mówi „stop”. Co robisz?',o:['Przestaję od razu','Pytam „na pewno?” i próbuję przekonać'],a:0,e:'Zgodę można odwołać w każdej chwili. „Stop” oznacza stop, bez negocjacji.'},
{q:'Mit czy fakt: po wyglądzie można poznać, że ktoś ma infekcję przenoszoną drogą płciową.',o:['Fakt','Mit'],a:1,e:'Mit. Wiele infekcji nie daje objawów, więc po wyglądzie niczego nie poznasz. Pomagają badania i prezerwatywa.'},
{q:'Ktoś pisze: „Jak mnie kochasz, to wyślij zdjęcie”. Co to jest?',o:['Dowód uczuć','Presja, na którą nie musisz się godzić'],a:1,e:'Miłość nie polega na wymuszaniu. Masz prawo powiedzieć „nie” bez tłumaczenia się.'},
{q:'Mit czy fakt: za pierwszym razem nie da się zajść w ciążę.',o:['Fakt','Mit'],a:1,e:'Mit. Ciąża jest możliwa za każdym razem, także za pierwszym.'},
{q:'Ktoś odpowiedział „nie, dziękuję” na Twoje zaproszenie. Co robisz?',o:['Szanuję decyzję i daję sobie czas na emocje','Namawiam, aż się zgodzi'],a:0,e:'Odrzucenie boli, ale „nie” trzeba uszanować. Pomaga rozmowa z kimś bliskim.'}
],di=0,dl=false;
function g(i){return document.getElementById(i)}
function dRender(){
  var q=D[di];dl=false;
  g('dCnt').textContent='Mini-quiz · pytanie '+(di+1)+' z '+D.length;
  g('dBar').style.width=((di+1)/D.length*100)+'%';
  g('dQ').textContent=q.q;
  g('dFb').hidden=true;g('dNext').hidden=true;
  var box=g('dOpts');box.innerHTML='';
  q.o.forEach(function(t,k){var b=document.createElement('button');b.type='button';b.className='opt';b.textContent=t;b.onclick=function(){dAnswer(k)};box.appendChild(b)});
}
function dAnswer(k){
  if(dl)return;dl=true;
  var q=D[di],ok=k===q.a,bs=g('dOpts').children;
  for(var i=0;i<bs.length;i++){
    if(i===q.a)bs[i].classList.add('ok');else if(i===k)bs[i].classList.add('no');else bs[i].classList.add('dim');
  }
  var f=g('dFb');f.className='fb '+(ok?'':'bad');
  f.innerHTML='<b>'+(ok?'✅ Dokładnie!':'❌ Nie do końca.')+'</b> ';
  f.appendChild(document.createTextNode(q.e));
  f.hidden=false;g('dNext').hidden=false;
}
g('dNext').onclick=function(){di=(di+1)%D.length;dRender()};
dRender();
(function(){try{
  var c=document.createElement('canvas');c.width=c.height=180;var x=c.getContext('2d'),s=180;
  x.fillStyle='#2A1442';x.fillRect(0,0,s,s);x.translate(s/2,s/2);x.rotate(-6*Math.PI/180);
  var w=s*.5,r=s*.12,rb=s*.03,l=-w/2;
  x.beginPath();x.moveTo(l+r,l);x.arcTo(l+w,l,l+w,l+w,r);x.arcTo(l+w,l+w,l,l+w,r);x.arcTo(l,l+w,l,l,rb);x.arcTo(l,l,l+w,l,r);x.closePath();
  x.fillStyle='#F0306E';x.fill();x.fillStyle='#fff';x.font='900 '+(s*.3)+'px "Trebuchet MS",Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('S',0,s*.01);
  var k=document.createElement('link');k.rel='apple-touch-icon';k.href=c.toDataURL('image/png');document.head.appendChild(k);
}catch(e){}})();
/* zakładki „Dla kogo” */
var TABS=['mlodziez','rodzice','szkoly'];
function setTab(id){TABS.forEach(function(k){var on=k===id,b=g('t-'+k);b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;g(k).hidden=!on})}
document.querySelectorAll('[data-tab]').forEach(function(el){el.addEventListener('click',function(){setTab(el.dataset.tab)})});
g('tablist').addEventListener('keydown',function(e){
  var i=TABS.indexOf(document.activeElement.dataset.tab);
  if(i<0||(e.key!=='ArrowRight'&&e.key!=='ArrowLeft'))return;
  i=(i+(e.key==='ArrowRight'?1:TABS.length-1))%TABS.length;setTab(TABS[i]);g('t-'+TABS[i]).focus();
});
function tabFromHash(){var h=location.hash.slice(1);if(h==='prywatnosc'){g('prywatnosc').open=true;g('prywatnosc').scrollIntoView();return}if(h==='moduly')h='mlodziez';if(TABS.indexOf(h)<0)return;setTab(h);g('dla-kogo').scrollIntoView()}
window.addEventListener('hashchange',tabFromHash);
window.addEventListener('load',function(){setTimeout(tabFromHash,60)});
/* instalacja: Android / iPhone */
function setOS(os){['android','ios'].forEach(function(k){g('os-'+k).hidden=k!==os;g('b-'+k).setAttribute('aria-pressed',k===os?'true':'false')})}
g('b-android').onclick=function(){setOS('android')};
g('b-ios').onclick=function(){setOS('ios')};
setOS(/iphone|ipad|ipod/i.test(navigator.userAgent)?'ios':'android');
/* aktywna sekcja w menu */
(function(){
  var ids=['o-projekcie','dla-kogo','instalacja','faq'],links={},vis={};
  ids.forEach(function(id){var a=document.querySelector('.links a[href="#'+id+'"]:not([data-tab])');if(a)links[id]=a});
  function mark(id){Object.keys(links).forEach(function(k){var on=k===id;links[k].classList.toggle('on',on);if(on)links[k].setAttribute('aria-current','true');else links[k].removeAttribute('aria-current')})}
  if(!('IntersectionObserver' in window))return;
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){vis[e.target.id]=e.isIntersecting});
    var cur=null;ids.forEach(function(id){if(vis[id])cur=id});mark(cur);
  },{rootMargin:'-30% 0px -60% 0px'});
  ids.forEach(function(id){var el=g(id);if(el)io.observe(el)});
})();
/* przycisk „Do góry” */
(function(){
  var up=g('toTop');
  function onScroll(){up.hidden=window.scrollY<600}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  up.onclick=function(){window.scrollTo({top:0,behavior:'smooth'})};
})();