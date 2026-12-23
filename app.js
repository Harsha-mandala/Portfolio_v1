const icons = {
 energy:'<path d="M3 20h18M5 17v-6m5 6V5m5 12v-9m5 9V3"/>',
 engagement:'<path d="M3 18l6-7 4 4 7-10M15 5h5v5"/><circle cx="3" cy="18" r="1"/>',
 fraud:'<path d="M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM9 12l2 2 4-4"/>',
 vision:'<path d="M2 8V4h4m12 0h4v4m0 8v4h-4M6 20H2v-4"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
 football:'<circle cx="12" cy="12" r="9"/><path d="M12 7l5 4-2 6H9l-2-6zM12 7V3M17 11l4-2M15 17l2 4M9 17l-2 4M7 11L3 9"/>',
 ledger:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/>',
 news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h4v4H7zM14 12h3m-3 4h3"/>',
 halo:'<path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5"/>',
 model:'<path d="M2 19h20M4 17c4 0 3-12 8-12s4 12 8 12M4 17c3 0 4-7 7-7s4 7 8 7"/>'
};
const el = (tag, cls, txt) => {const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node};
const chipList=items=>{const chips=el('div','chips');items.forEach(item=>chips.append(el('span','',item)));return chips};
const link=(text,url,cls='')=>{const a=el('a',cls,text);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a};
skills.forEach(s=>{const card=el('article','card skill-card');card.append(el('h3','',s.title),chipList(s.items));document.querySelector('#skills-grid').append(card)});
const projectGrid=document.querySelector('#project-grid'),projectDialog=document.querySelector('#project-dialog'),resumeDialog=document.querySelector('#resume-dialog');
let lastFocus=null;
function openDialog(dialog,trigger){lastFocus=trigger||document.activeElement;dialog.showModal();document.body.style.overflow='hidden';dialog.querySelector('.close').focus()}
for(const dialog of [projectDialog,resumeDialog]){
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
  dialog.addEventListener('close',()=>{document.body.style.overflow='';lastFocus?.focus();lastFocus=null});
}
function showProject(p,trigger){
 document.querySelector('#modal-category').textContent=p.group;
 document.querySelector('#modal-title').textContent=p.title;
 document.querySelector('#modal-context').textContent=p.context+' · '+p.date;
 const body=document.querySelector('#modal-body');body.replaceChildren();
 [['Problem',p.problem],['Approach',p.approach],['Outcome',p.outcome]].forEach(([heading,copy])=>{const block=el('section','modal-section');block.append(el('h3','',heading),el('p','',copy));body.append(block)});
 const tech=el('section','modal-section');tech.append(el('h3','','Tech used'),chipList(p.tags));body.append(tech);
 const actions=el('div','modal-actions');actions.append(link('View on GitHub',p.github,'btn primary'));if(p.demo)actions.append(link('Live demo',p.demo,'btn secondary'));else actions.append(el('span','btn secondary muted','Demo link to be added'));body.append(actions);openDialog(projectDialog,trigger);
}
function renderProjects(filter='All'){
 projectGrid.replaceChildren();
 projects.filter(p=>filter==='All'||p.group===filter).forEach(p=>{
  const article=el('article','card project-card');
  const top=el('div','project-top'), icon=el('span','project-icon');
  icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 24 24">'+icons[p.icon]+'</svg>';
  top.append(icon,el('span','project-category',p.group));article.append(top,el('h3','',p.title),el('p','',p.description),chipList(p.tags));
  const buttons=el('div','project-actions'),repo=link('GitHub',p.github),details=el('button','details-btn','Details');details.type='button';details.setAttribute('aria-label','Details about '+p.title);
  buttons.append(repo);
  if(p.demo)buttons.append(link('Demo',p.demo));else {const disabled=el('button','demo-placeholder','Demo pending');disabled.disabled=true;disabled.title='Demo URL not supplied';buttons.append(disabled)}
  buttons.append(details);article.append(buttons);
  details.addEventListener('click',()=>showProject(p,details));
  article.addEventListener('click',e=>{if(!e.target.closest('a,button'))showProject(p,details)});
  projectGrid.append(article);
 });
}
renderProjects();
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});renderProjects(b.dataset.filter)}));
document.querySelector('#resume-button').addEventListener('click',e=>openDialog(resumeDialog,e.currentTarget));
const toggle=document.querySelector('.menu-toggle'), nav=document.querySelector('#nav-links');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus()}});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal');observer.unobserve(entry.target)}}),{threshold:.15});
 document.querySelectorAll('.section-heading,.timeline-item,.about-grid,.skills-grid,.education-grid,.achievement-grid,.contact-card').forEach(n=>observer.observe(n));
}
