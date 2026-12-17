// Reflect the result the classroom already shows for this learner. Independent
// of the "Estudiada" switch, practice rounds and unsubmitted exam drafts.
(() => {
  'use strict';
  if(new URLSearchParams(location.search).get('clasico')==='1')return;
  function badge(label){
    const tag=document.createElement('span');
    tag.className='tag ok nf-exam-done';
    tag.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="10" fill="currentColor"/><path d="m5.5 10 3 3 6-6" stroke="var(--white)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    tag.append(label);
    return tag;
  }
  function decorate(list){
    const tab=list.closest('.tools')?.querySelector('[data-act="view"][aria-pressed="true"]')?.dataset.value;
    if(tab!=='lessons'&&tab!=='exams')return;
    for(const row of list.querySelectorAll('button.row[data-act="session"]')){
      const meta=row.querySelector('.num');
      // rows() in aula.js adds the best score after submission, including 0/100.
      if(!meta||!/(?:^|·\s*)(?:100|\d{1,2})\/100(?:\s*·|$)/.test(meta.textContent)||row.querySelector('.nf-exam-done'))continue;
      if(tab==='lessons'){
        const tag=row.querySelector('.tagline .tag:not(.warm):not(.ok)');
        if(tag)tag.replaceWith(badge('Examen entregado'));
      }else{
        const link=row.querySelector('.openKind');
        if(!link)continue;
        link.querySelector('svg:first-child')?.remove();
        link.prepend(badge('Entregado'));
        link.classList.add('nf-exam-link');
      }
      if(meta.textContent.endsWith('· En curso'))meta.textContent=meta.textContent.replace(/En curso$/,'Nuevo intento en curso');
    }
  }
  // Navigation replaces the root contents. Search and bookmarks only replace
  // the list. Observe those two boundaries, never inputs or exam answers.
  function attach(){
    const root=document.querySelector('body > #root');
    if(!root)return false;
    const rows=new MutationObserver(([change])=>decorate(change.target));
    const refresh=()=>{
      rows.disconnect();
      const list=root.querySelector('.tools #list');
      if(list){decorate(list);rows.observe(list,{childList:true})}
    };
    new MutationObserver(refresh).observe(root,{childList:true});
    refresh();
    return true;
  }
  if(!attach()){
    const mount=new MutationObserver(()=>{if(attach())mount.disconnect()});
    mount.observe(document.body,{childList:true});
  }
})();
