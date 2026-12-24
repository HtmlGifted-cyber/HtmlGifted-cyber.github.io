'use strict';
const projects = [
 {id:'phone',station:'studio',name:'Virtual Phone 1.0',summary:'A lightweight browser phone with a customizable launcher, widgets, and built-in tools. The public demo runs with fictional data and no sign-in.',tech:'HTML · CSS · JavaScript · browser storage',links:[['Play the demo','https://htmlgifted-cyber.github.io/virtual-phone/'],['Demo source code','https://github.com/HtmlGifted-cyber/HtmlGifted-cyber.github.io/tree/main/virtual-phone']]},
 {id:'valerie',station:'studio',name:'Valerie Assistant',summary:'A local Linux assistant with voice and hands-free talk, separate workspaces, and a desktop interface.',tech:'Python · Tkinter · Ollama · voice',links:[['Visit Valerie','https://valerie-assistant.github.io/'],['GitHub repository','https://github.com/valerie-assistant/valerie-assistant']]},
 {id:'ai-skills',station:'studio',name:'AI Skills',summary:'A shared library of reusable AI workflows, with universal skills and platform-specific versions for Claude, ChatGPT, Gemini, Kimi, and other assistants. The same approach can move across platforms instead of being locked to one.',tech:'Cross-platform AI skills · Claude · ChatGPT · Gemini · Kimi',links:[['Visit AI Skills','https://htmlgifted-cyber.github.io/ai-skills/'],['GitHub repository','https://github.com/HtmlGifted-cyber/ai-skills']]},
 {id:'tanks',station:'arcade',name:'Lab Tanks',summary:'A tank battle game with campaigns, map making, and local Wi-Fi play. The project site and download are separate.',tech:'Godot · GDScript · LAN multiplayer',links:[['Visit Lab Tanks','https://lab-tanks.github.io/'],['Play on itch.io','https://htmlgifted-cyber.itch.io/labtanks'],['GitHub project site','https://github.com/lab-tanks/lab-tanks.github.io']]},
 {id:'configs',station:'tools',name:'configs',summary:'Bash configs and a command-line toolbox for Ubuntu, including networking, Git sync, and dependency checks.',tech:'Bash · Linux · nmap',links:[['GitHub repository','https://github.com/HtmlGifted-cyber/configs']]},
 {id:'gitscripts',station:'tools',name:'gitscripts',summary:'Shell scripts for pushing, merging, SSH, and syncing local work.',tech:'Shell · Bash · Git',links:[['GitHub repository','https://github.com/HtmlGifted-cyber/gitscripts']]},
 {id:'resume',station:'tools',name:'Interactive Résumé Workshop',summary:'A walkable 3D portfolio and interview experience with searchable project exhibits, accessible navigation, and a printable résumé.',tech:'Three.js · HTML · CSS · JavaScript · accessibility',links:[['Visit interactive workshop','https://htmlgifted-cyber.github.io/'],['Read printable résumé','resume/'],['GitHub repository','https://github.com/HtmlGifted-cyber/HtmlGifted-cyber.github.io']]},
 {id:'root',station:'archive',name:'Root & Ritual',summary:'An interactive fictional worldbuilding archive with character dossiers, a searchable directory, and artwork.',tech:'HTML · CSS · JavaScript · CSV',links:[['Explore Root & Ritual','https://root-and-ritual.github.io/'],['GitHub project site','https://github.com/Root-and-Ritual/root-and-ritual.github.io']]},
 {id:'orbital',station:'archive',name:'2746 Orbital Observatory',summary:'An interactive 3D observatory and research exhibit for exploring Earth-system observations and clearly labeled hypothetical scenarios.',tech:'HTML · JavaScript · 3D interactive exhibits',links:[['Visit the Observatory','https://2746-orbital-observatory.github.io/'],['Explore the 3D world','https://2746-orbital-observatory.github.io/world.html'],['GitHub project site','https://github.com/2746-Orbital-Observatory/2746-Orbital-Observatory.github.io']]},
 {id:'nomad',station:'archive',name:'Nomad Coin',summary:'A continuing software project documented on its own public project site.',tech:'C++ · Bitcoin Core · Python',links:[['Visit the Nomad Coin site','https://htmlgifted-cyber.github.io/nomadcoin/'],['GitHub repository','https://github.com/HtmlGifted-cyber/nomadcoin']]},
 {id:'wordpress-plugins',station:'tools',name:'WordPress Plugins',summary:'Free WordPress plugins by Jeremy A. Henry. The Office Mail Connector brings department mailboxes into the WordPress dashboard so a team can read and reply in one place.',tech:'WordPress · PHP · IMAP · SMTP',links:[['Visit WordPress Plugins','https://htmlgifted-cyber.github.io/wordpress-plugins/'],['GitHub repository','https://github.com/HtmlGifted-cyber/wordpress-plugins']]},
 {id:'patch-desk',station:'tools',name:'Patch IT Desk',summary:'A technical-issue desk built around Google Sheets, with ticket tracking, recurring error detection, a local dashboard, and worker handoffs.',tech:'Google Sheets · Apps Script · Python · JavaScript',links:[['GitHub repository','https://github.com/HtmlGifted-cyber/patch-it-desk']]},
 {id:'mini-me',station:'studio',name:'Dot Mini-Me Worker',summary:'An independent local AI companion inspired by ChatGPT Dot, with bounded reviews, persistent conversation continuity, and separate task sessions.',tech:'Python · SQLite · local AI · MCP',links:[['GitHub repository','https://github.com/HtmlGifted-cyber/dot-mini-me-worker']]},
 {id:'mobile-template',station:'tools',name:'Mobile Site Template',summary:'A starting point for a small, responsive website.',tech:'HTML · CSS · responsive layout',links:[['GitHub repository','https://github.com/HtmlGifted-cyber/mobile-site-template']]},
 {id:'hamburger',station:'tools',name:'Mobile Menu Hamburger',summary:'A compact mobile menu used on an earlier version of the résumé.',tech:'CSS · jQuery · mobile navigation',links:[['GitHub repository','https://github.com/HtmlGifted-cyber/mobile-menu-hamburger-github-resume']]}
];
const publicRepos=new Set(["htmlgifted-cyber/patch-it-desk","htmlgifted-cyber/dot-mini-me-worker","htmlgifted-cyber/ai-skills","htmlgifted-cyber/wordpress-plugins","valerie-assistant/valerie-assistant","lab-tanks/lab-tanks.github.io","htmlgifted-cyber/configs","htmlgifted-cyber/gitscripts","htmlgifted-cyber/htmlgifted-cyber.github.io","root-and-ritual/root-and-ritual.github.io","2746-orbital-observatory/2746-orbital-observatory.github.io","htmlgifted-cyber/nomadcoin","htmlgifted-cyber/mobile-site-template","htmlgifted-cyber/mobile-menu-hamburger-github-resume"]);
const organizations=Object.freeze({valerie:'valerie-assistant',tanks:'lab-tanks',root:'Root-and-Ritual',orbital:'2746-Orbital-Observatory'});
export function card(project) {
  const output=document.createElement('article');
  output.className='card';
  const title=document.createElement('h3'); title.textContent=project.name;
  const summary=document.createElement('p'); summary.textContent=project.summary;
  const tools=document.createElement('p'); tools.className='tools'; tools.textContent=project.tech;
  const links=document.createElement('div'); links.className='links';
  for(const [label,url] of project.links) {
    const link=document.createElement('a'); link.href=url;
    const match=/^https:\/\/github\.com\/([^/]+\/[^/]+)\/?$/.exec(url);
    const canStar=match&&publicRepos.has(match[1].toLowerCase());
    const action=canStar ? (label==='GitHub project site'?'View or star site repo':label==='Source code repository'?'View or star source repository':'View or star on GitHub') : label;
    link.textContent=action;
    link.setAttribute('aria-label',action+' — '+project.name);
    if(canStar){link.target='_blank';link.rel='noopener';link.title='Open this repository and choose Star on GitHub';}
    links.append(link);
  }
  const org=organizations[project.id];
  if(org){
    const link=document.createElement('a');
    link.href='https://github.com/'+org;
    link.target='_blank';
    link.rel='noopener';
    link.textContent='Follow organization';
    link.setAttribute('aria-label','Follow '+project.name+' organization on GitHub');
    link.title='Open the GitHub organization and choose Follow';
    links.append(link);
  }
  output.append(title,summary,tools,links);
  return output;
}
export const alphabetical=(items,label=x=>x.name??x)=>[...items].sort((a,b)=>String(label(a)).localeCompare(String(label(b)),'en',{sensitivity:'base',numeric:true}));
export function projectSearchText(project,stationName='') {
  const org=organizations[project.id];
  return [project.name,project.summary,project.tech,stationName,org||'',org?'GitHub organization organizations':'GitHub repository repositories personal repos'].join(' ').toLowerCase();
}
export const featuredCategories=Object.freeze([
  ['orbital','Featured organization'],
  ['resume','Featured repository · Interactive experience'],
  ['ai-skills','Featured utility repository'],
  ['patch-desk','Featured business automation repository'],
  ['mini-me','Featured local AI engineering repository']
]);
export function featuredCards(items) {
  return featuredCategories.flatMap(([id,label])=>{
    const project=items.find(p=>p.id===id);
    if(!project)return [];
    const section=document.createElement('section');section.className='featured-project';section.setAttribute('aria-label',label);
    const heading=document.createElement('h4');heading.className='project-group-heading';heading.textContent=label;
    section.append(heading,card(project));return [section];
  });
}
export function groupedCards(items) {
  const groups=[['Organizations',items.filter(p=>organizations[p.id])],['Repositories',items.filter(p=>!organizations[p.id])]];
  return groups.flatMap(([label,members])=>{
    if(!members.length)return [];
    const group=document.createElement('section');group.className='project-group';group.setAttribute('aria-label',label);
    const heading=document.createElement('h4');heading.className='project-group-heading';heading.textContent=label+' ('+members.length+')';
    const grid=document.createElement('div');grid.className='project-group-grid';grid.append(...alphabetical(members).map(card));
    group.append(heading,grid);return [group];
  });
}
export function renderIndex() {
  const terms=get('query').value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const found=projects.filter(p=>terms.every(term=>projectSearchText(p,({studio:"App Studio",arcade:"Game Bench",tools:"Linux Desk",archive:"Archive"})[p.station]).includes(term)));
  get('results').replaceChildren(...groupedCards(found));
  get('result-count').textContent=found.length===0?'No projects match. Try a different search.':found.length+' '+(found.length===1?'project':'projects');
}

export { projects };
const get=(id)=>document.getElementById(id);
