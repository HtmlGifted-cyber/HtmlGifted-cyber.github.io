import profile from './resume-profile.js';
import { projects,groupedCards,alphabetical } from './portfolio.js';
const chapters=[
 ['overview','Overview'],['about','About'],['projects','Projects'],['skills','Skills'],['experience','Experience'],['education','Education'],['ministry','Ministry'],['connect','Let’s connect']
];
const ui=id=>document.getElementById(id);
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
const A=(text,href,cls='profile-link',newTab=false)=>{const a=make('a',text,cls);a.href=href;if(newTab){a.target='_blank';a.rel='noopener';}return a;};
const B=(label,fn,cls='profile-button')=>{const e=make('button',label,cls);e.type='button';e.addEventListener('click',fn);return e;};
const box=(...children)=>{const e=make('div',null,'profile-box');e.append(...children);return e;};
const row=(...children)=>{const e=make('div',null,'profile-links');e.append(...children);return e;};
const chips=(items)=>{const e=make('ul',null,'profile-chips');e.append(...alphabetical(items).map(x=>make('li',x)));return e;};
const bullets=(items)=>{const e=make('ul');e.append(...alphabetical(items).map(x=>make('li',x)));return e;};
const img=(src,alt)=>{const e=make('img');e.src=src;e.alt=alt;e.loading='lazy';return e;};
function expandable(name,subtitle,body){
 const d=make('details',null,'profile-details'),s=make('summary',name);
 if(subtitle)s.append(make('span',subtitle));
 const inner=make('div',null,'profile-details-body');inner.append(...body);d.append(s,inner);return d;
}
export function createProfileFlow(onFinish){
 const topics=ui('profile-topics'), page=ui('profile-page'), next=ui('profile-next'), prev=ui('profile-prev'), counter=ui('profile-counter');
 let current=0;
 const go=(target,focus=false)=>{
  const n=typeof target==='number'?target:chapters.findIndex(([id])=>id===target);
  if(n<0||n>=chapters.length)return;
  current=n;const [id,title]=chapters[n];
  const h=make('h3',id==='overview'?profile.name:title,id==='overview'?'profile-name':'profile-page-title');h.tabIndex=-1;
  page.replaceChildren();
  if(id==='overview'){
   const hero=make('div',null,'profile-hero'),main=make('div'),portrait=img(profile.photo,'Jeremy A. Henry, smiling');
   portrait.className='profile-portrait';
   main.append(make('p','INTRODUCTION','eyebrow'),h,make('p',profile.title,'profile-role'),make('p',profile.lead),row(B('See my projects',()=>go('projects',true),'profile-button primary'),A('Visit my site',profile.website,'profile-link',true),A('Print résumé','resume/?print=1','profile-link',true)));
   const facts=make('ul',null,'profile-facts');
   for(const [n,label] of profile.facts){const li=make('li');li.append(make('strong',n),make('span',label));facts.append(li);}
   hero.append(main,portrait);page.append(hero,facts);
  } else {
   page.append(h);
   if(id==='about')page.append(box(...profile.about.map(p=>make('p',p)),row(B('Ask me about my ministry',()=>go('ministry',true)),B('How do I connect?',()=>go('connect',true)))));
   if(id==='projects'){
    const t=make('div',null,'profile-projects');t.append(...groupedCards(projects));page.append(make('p','Open a demo or explore the public code. The workshop stations tell the story behind each project.'),t);
   }
   if(id==='skills'){
    page.append(make('p','Open a category to see the tools and systems behind my projects.'));
    for(const s of alphabetical(profile.skills))page.append(expandable(s.name,s.items.length+' skills',[chips(s.items)]));
   }
   if(id==='experience'){
    for(const e of profile.experience)page.append(expandable(e.role,e.date,[e.url?A(e.org,e.url,'profile-link',true):make('p',e.org),bullets(e.items)]));
   }
   if(id==='education'){
    for(const e of profile.education){const link=A('Open image: '+e.alt,e.image,'profile-link',true);const image=img(e.image,e.alt);image.className='education-proof';page.append(expandable(e.name,e.date,[...e.details.map(x=>make('p',x)),image,link]));}
   }
   if(id==='ministry'){
    const response=box(make('p','I’ve been an ordained minister with the Universal Life Church since January 17, 2016. I’m also an ordained minister with the Church of Spiritual Humanism.'),make('h4','Ceremonies I officiate'),chips(profile.ceremonies),make('p',profile.note),row(A('Ministry inquiries: view my directory listing',profile.ministerLink,'profile-link primary',true)));
    const ministry=expandable('Ask me about my ministry','Ordination and ceremonies',[response]);ministry.open=true;page.append(ministry);
   }
   if(id==='connect'){
    page.append(make('p','My website is the best way to reach me. You can also find me at these profiles.'));
    const links=profile.contact.filter(([kind])=>['GitHub','Facebook','Instagram'].includes(kind));
    const grid=make('div',null,'profile-projects connect-grid');
    for(const [kind,url] of alphabetical([...links,['Website',profile.website]],x=>x[0])){const tile=box(make('h4',kind),A(kind==='Website'?'Visit my site':'Open my '+kind+' profile',url,'profile-link',true));grid.append(tile);}
    page.append(grid);
   }
  }
  topics.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',i===current?'step':'false'));
  prev.disabled=current===0;next.textContent=current===chapters.length-1?'Next: Interview Desk':'Next';
  counter.textContent=(current+1)+' of '+chapters.length+' · '+title;
  if(focus){
   h.focus({preventScroll:true});
   const dlg=page.closest('dialog');const target=topics.getBoundingClientRect().top-dlg.getBoundingClientRect().top+dlg.scrollTop-8;dlg.scrollTop=Math.max(0,target);
  }
 };
 for(const [id,label] of chapters)topics.append(B(label,()=>go(id,true),'profile-topic'));
 next.addEventListener('click',()=>{if(current===chapters.length-1){onFinish();return;}go(current+1,true);});prev.addEventListener('click',()=>go(current-1,true));
 return {go};
}
