"use strict";
/* Both domains include exactly this file. The animation is an outbound wipe followed
 * by an inbound reveal. Native cross-document transitions require same-origin. */
(function(){
 const active=document.querySelector('.brand-toggle');
 if(!active)return;
 const current=active.dataset.activeBrand;
 const params=new URLSearchParams(location.search);
 const incoming=params.get('brand_from');
 const incomingLang=params.get('lang');
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const languageKey=current==='luma'?'luma-language':'raben-language';
 if(incomingLang==='de'||incomingLang==='en'){
   try{localStorage.setItem(languageKey,incomingLang)}catch(e){}
   const btn=document.querySelector('[data-lang="'+incomingLang+'"]');
   if(btn)btn.click();
 }
 if(incoming==='luma'||incoming==='raben'){
   params.delete('brand_from');params.delete('lang');
   const left=params.toString();
   try{history.replaceState(null,'',location.pathname+(left?'?'+left:'')+location.hash)}catch(e){}
   if(!reduce){
     document.body.style.setProperty('--brand-wipe',current==='luma'?'#606B35':'#9A5933');
     document.body.classList.add('brand-entering');
     window.setTimeout(()=>document.body.classList.remove('brand-entering'),650);
   }
 }
 const localPreview=['localhost','127.0.0.1'].includes(location.hostname) && /\/(luma|raben)(\/|$)/.test(location.pathname);
 const parts=location.pathname.split('/').filter(Boolean);
 const pagePath=localPreview?'/'+parts.slice(1).join('/')+'/':location.pathname;
 function destinationPath(brand){
   if(pagePath.startsWith('/brauerei/innenausbau/'))return '/brauerei/innenausbau/';
   if(pagePath.startsWith('/brauerei/neue-anlage/'))return '/brauerei/neue-anlage/';
   return '/';
 }
 for(const link of active.querySelectorAll('[data-brand-choice]')){
   const target=link.dataset.brandChoice;
   if(target===current)continue;
   link.addEventListener('click',event=>{
     if(event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
     event.preventDefault();
     if(active.dataset.switchingTo)return;
     let lang='de';
     const pressed=document.querySelector('[data-lang][aria-pressed="true"]');
     if(pressed)lang=pressed.dataset.lang;
     const host=target==='luma'?'https://luma-brauerei.ch':'https://rabenbrau.ch';
     const dest=localPreview?(location.origin+'/'+target+destinationPath(target)):host+destinationPath(target);
     const final=dest+'?brand_from='+encodeURIComponent(current)+'&lang='+encodeURIComponent(lang);
     if(reduce){location.assign(final);return;}
     active.dataset.switchingTo=target;
     document.body.style.setProperty('--brand-wipe',target==='luma'?'#606B35':'#9A5933');
     document.body.classList.add('brand-leaving');
     window.setTimeout(()=>location.assign(final),510);
   });
 }
})();
