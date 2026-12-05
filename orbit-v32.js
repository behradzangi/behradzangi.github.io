/* Career Orbit v32: keyboard-friendly, bilingual interactive site navigation. */
(()=>{'use strict';
 const nodes=[...document.querySelectorAll('[data-orbit-target]')];
 const tabs=[...document.querySelectorAll('[data-opportunity]')];
 const descriptions={economic:['opportunityEconomic','opportunityEconomicDesc'],business:['opportunityBusiness','opportunityBusinessDesc'],trade:['opportunityTrade','opportunityTradeDesc'],automotive:['opportunityAutomotive','opportunityAutomotiveDesc'],research:['opportunityResearch','opportunityResearchDesc']};
 let chosen='economic';
 const t=(key)=>{const l=window.siteLanguage?.()||'en';return window.siteTranslations?.[l]?.[key]||key};
 const language=()=>window.siteLanguage?.()||'en';
 function renderOpportunity(){
   const keys=descriptions[chosen];if(!keys)return;
   const title=document.getElementById('opportunity-detail-title'),body=document.getElementById('opportunity-detail-text'),link=document.getElementById('opportunity-email');
   if(title)title.textContent=t(keys[0]);if(body)body.textContent=t(keys[1]);
   if(link){const sub=t('opportunityEmailSubject')+' — '+t(keys[0]);const message=t('opportunityEmailBody')+' '+t(keys[0])+'.\n\n';link.href='mailto:behradzangi80@gmail.com?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(message);}
   for(const tab of tabs){const on=tab.dataset.opportunity===chosen;tab.classList.toggle('is-selected',on);tab.setAttribute('aria-pressed',String(on));}
 }
 tabs.forEach(b=>b.addEventListener('click',()=>{chosen=b.dataset.opportunity;renderOpportunity();}));
 document.addEventListener('site-language',renderOpportunity);
 function activate(id){nodes.forEach(n=>{const on=n.dataset.orbitTarget===id;n.classList.toggle('is-active',on);if(on)n.setAttribute('aria-current','location');else n.removeAttribute('aria-current');});}
 nodes.forEach(a=>a.addEventListener('click',(event)=>{
   const id=a.dataset.orbitTarget,destination=document.getElementById(id);if(!destination)return;
   event.preventDefault();activate(id);
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.classList.contains('no-motion');
   destination.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});
   destination.classList.remove('orbit-destination');void destination.offsetWidth;destination.classList.add('orbit-destination');
   history.replaceState(null,'','#'+id);
   setTimeout(()=>destination.classList.remove('orbit-destination'),1700);
 }));
 if('IntersectionObserver' in window){
   const observation=new IntersectionObserver(entries=>{const e=entries.filter(x=>x.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(e)activate(e.target.id);},{rootMargin:'-20% 0px -45% 0px',threshold:[0,.1,.3,.5]});
   ['about','experience','expertise','opportunities','contact'].forEach(id=>{const el=document.getElementById(id);if(el)observation.observe(el)});
 }
 // Make static # links work without JavaScript and keep focusable controls readable.
 renderOpportunity();
})();