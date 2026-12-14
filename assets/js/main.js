"use strict";
const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');
menuToggle?.addEventListener('click',()=>{
 const open=mainNav?.classList.toggle('open')??false;
 menuToggle.setAttribute('aria-expanded',String(open));
 menuToggle.setAttribute('aria-label',open?'Menü schliessen':'Menü öffnen');
});
mainNav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
 mainNav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false');
}));
const slides=Array.from(document.querySelectorAll('[data-current-slide]'));
const dots=Array.from(document.querySelectorAll('[data-current-dot]'));
let current=0,timer;
function showSlide(n){if(!slides.length)return;current=(n+slides.length)%slides.length;
 slides.forEach((slide,i)=>{let on=i===current;slide.classList.toggle('active',on);slide.setAttribute('aria-hidden',String(!on));});
 dots.forEach((d,i)=>{d.classList.toggle('active',i===current);d.setAttribute('aria-current',String(i===current));});
}
function start(){if(slides.length>1)timer=setInterval(()=>showSlide(current+1),8500)}
function go(n){clearInterval(timer);showSlide(n);start()}
document.getElementById('prevCurrent')?.addEventListener('click',()=>go(current-1));
document.getElementById('nextCurrent')?.addEventListener('click',()=>go(current+1));
dots.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
const slider=document.getElementById('currentSlider');
slider?.addEventListener('mouseenter',()=>clearInterval(timer));
slider?.addEventListener('mouseleave',()=>{clearInterval(timer);start()});
slider?.addEventListener('focusin',()=>clearInterval(timer));
slider?.addEventListener('focusout',()=>{clearInterval(timer);start()});
showSlide(0);start();
(function(){
 const controls=Array.from(document.querySelectorAll('[data-lang]'));
 const els=Array.from(document.querySelectorAll('[data-en]'));
 // data-en applies to text-only nodes. Never destroy nested anchors.
 for(const el of els){if(!el.dataset.de)el.dataset.de=el.textContent.trim();}
 const initialTitle=document.title;
 const titleEn=document.querySelector('meta[name=description]')?.dataset.titleEn||'Rabenbräu – traditional beers from Aarau';
 function apply(lang){const target=lang==='en'?'en':'de';document.documentElement.lang=target==='en'?'en':'de-CH';
  for(const el of els){el.textContent=target==='en'?el.dataset.en:el.dataset.de;}
  for(const b of controls){b.setAttribute('aria-pressed',String(b.dataset.lang===target));}
  document.title=target==='en'?titleEn:initialTitle;
  try{localStorage.setItem('raben-language',target)}catch(e){}
 }
 controls.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.lang)));
 try{apply(localStorage.getItem('raben-language')||'de')}catch(e){apply('de')}
})();
