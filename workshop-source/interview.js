import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {projects,card,groupedCards,featuredCards,featuredCategories,projectSearchText,alphabetical} from './portfolio.js';
import {createProfileFlow} from './profile-ui.js';
const el=id=>document.getElementById(id);
const stationData={
 interview:{name:'Interview Desk',x:0,z:-7.1,color:0xf5bb80,intro:'A guided introduction to Jeremy’s work in local AI, browser apps, games, and Linux tools.',qs:[
 ['What kinds of things do you build?','The portfolio spans local Linux assistants, interactive web environments, and games. Valerie is a desktop assistant; Virtual Phone is a small browser interface; Lab Tanks combines a campaign, map tools, and local play.'],
 ['How do you take an idea to a working build?','Start with a concrete job the user needs to finish, build a small working version, and test it through the same screen visitors will use. Virtual Phone went from a Tech Lab prototype to a standalone browser package and then a public demo.'],
 ['Can I see your experience or contact you?','The regular résumé includes the experience timeline, Linux and web skills, and contact details. Use Read résumé at the top, or open the copy below.']]},
 studio:{name:'App Studio',x:-6.15,z:-4.75,color:0x90f3dc,intro:'Local apps and reusable workflows for AI assistants.',qs:[
 ['What did you build?','Virtual Phone packages a phone-style launcher, widgets, and built-in tools as a standalone web app. Valerie is a separate Linux assistant with a desktop interface and voice features. AI Skills takes a different approach: reusable workflows for multiple assistants.'],
 ['Why keep the phone lightweight?','The standalone phone doesn’t need Android emulation or a Tech Lab account. It uses browser storage for local settings so the working demo can stay small and run independently.'],
 ['What can I try?','Open the Virtual Phone demo to use its launcher or Calculator. Valerie’s site and repository show the separate Linux project. The phone-to-AI calling bridge is not part of this demo.']]},
 arcade:{name:'Game Bench',x:6.15,z:-4.75,color:0x91baff,intro:'Playable software with multiple ways in: solo campaigns, custom maps, and local play.',qs:[
 ['What does Lab Tanks demonstrate?','The project combines tank battles, a campaign, a map maker, and local Wi-Fi play. It is built in Godot using GDScript.'],
 ['What’s the interesting design choice?','Local battles let people on the same Wi-Fi play without relying on an internet match server. The map maker gives them a reason to come back and build something new.'],
 ['Where can I play or inspect it?','The official GitHub Pages site describes the game, and the itch.io page offers the game download. The linked GitHub repository contains the project website.']]},
 tools:{name:'Linux Desk',x:-6.15,z:2.95,color:0xe5b87e,intro:'Smaller tools that make repeat work less manual.',qs:[
 ['What’s on the Linux bench?','There are Bash configs and utilities for Linux, Git scripts for routine repository work, and smaller web templates. These are separate from the big demos.'],
 ['How do you make the tools useful?','The scripts package repeated commands into reusable tools. The résumé and mobile template use HTML and CSS so someone can inspect and change the layouts without a framework build.'],
 ['Can I look at the source?','Yes. Open the linked public repositories to read the scripts, the menu example, or the source for the original résumé.']]},
 archive:{name:'Archive',x:6.15,z:2.95,color:0xe2a9ef,intro:'Long-running independent builds and a fictional world visitors can explore.',qs:[
 ['What is Root & Ritual?','Root & Ritual is a fictional worldbuilding archive with dossiers, an illustrated directory, and lore. The interactive site organizes its material around exploration.'],
 ['What are these projects doing differently?','The archive is built around finding and exploring reference material. Nomad Coin is a separately documented software project, not part of the archive or the workshop.'],
 ['What can I explore here?','Open Root & Ritual to see how its directory and dossiers work, or visit the separate project sites and their public repositories.']]}
};
const viewport=el('viewport'), render=el('render'), dialog=el('interview-dialog');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let allProjects=false;
const profileFlow=createProfileFlow(()=>{deskMode('choose');dialog.scrollTop=0;el('mode-profile').focus({preventScroll:true});});
let current=null, closest='interview', travel=null, lastFocus=null, ready=false;
function question(i) {
  const s=stationData[current];if(!s)return;
  const q=s.qs[i];
  el('answer').textContent=q[1];
  el('questions').querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
}
function renderCatalog() {
 const s=stationData[current];if(!s)return;
 const choices=allProjects?projects:current==='interview'?projects.filter(p=>featuredCategories.some(([id])=>id===p.id)):projects.filter(p=>p.station===current);
 const input=el('query'), terms=(allProjects?input.value:'').toLowerCase().trim().split(/\s+/).filter(Boolean);
 const found=choices.filter(p=>terms.every(term=>projectSearchText(p,stationData[p.station]?.name).includes(term)));
 el('catalog-title').textContent=allProjects?'All projects':current==='interview'?'Featured projects':'At this station';
 el('all-projects').hidden=current!=='interview';
 el('all-projects').textContent=allProjects?'Back to this desk':'Browse all projects';
 el('all-projects').setAttribute('aria-expanded',String(allProjects));
 el('filter-wrap').hidden=!allProjects;
 el('result-count').textContent=found.length===0?'No projects match.':found.length+' '+(found.length===1?'project':'projects');
 el('evidence').replaceChildren(...(allProjects?groupedCards(found):current==='interview'?featuredCards(found):alphabetical(found).map(card)));
}
function deskMode(mode){
 const profile=mode==='profile', catalog=mode==='projects', questions=mode==='interview';
 el('desk-welcome').hidden=mode!=='choose';
 el('profile-panel').hidden=!profile;
 el('standard-interview').hidden=!(questions||catalog);
 el('interview-intro').hidden=catalog;
 el('questions').hidden=catalog;
 el('answer').hidden=catalog;
 el('all-projects').hidden=catalog;
 ['profile','projects','interview'].forEach(x=>el('mode-'+x).setAttribute('aria-pressed',String(x===mode)));
 if(profile){profileFlow.go('overview',true);return;}
 allProjects=catalog;el('query').value='';
 if(catalog||questions)renderCatalog();
 if(catalog){el('all-projects').hidden=true;el('query').focus({preventScroll:true});}
 if(questions)el('questions').querySelector('button')?.focus({preventScroll:true});
}
el('mode-profile').addEventListener('click',()=>deskMode('profile'));
el('mode-projects').addEventListener('click',()=>deskMode('projects'));
el('mode-interview').addEventListener('click',()=>deskMode('interview'));
function show(id) {
 const s=stationData[id];if(!s)return;
 current=id;allProjects=false;
 const desk=id==='interview';
 el('desk-modes').hidden=!desk;el('desk-print').hidden=!desk;el('desk-welcome').hidden=!desk;el('profile-panel').hidden=true;
 el('standard-interview').hidden=desk;el('interview-intro').hidden=false;el('questions').hidden=false;el('answer').hidden=false;el('query').value='';lastFocus=document.activeElement;held.clear();
 el('interview-heading').textContent=s.name;
 el('interview-intro').textContent=s.intro;
 el('questions').replaceChildren(...s.qs.map(([q],i)=>{
   const b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',()=>question(i));return b;
 }));
 renderCatalog();question(0);if(desk)deskMode('choose');
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 el('interview-heading').focus();
}
dialog.addEventListener('close',()=>{if(lastFocus instanceof HTMLElement&&lastFocus.isConnected)lastFocus.focus({preventScroll:true});else viewport.focus({preventScroll:true});});
el('close-interview').addEventListener('click',()=>dialog.close());
el('query').addEventListener('input',renderCatalog);
el('all-projects').addEventListener('click',()=>{
 allProjects=!allProjects;
 el('query').value='';renderCatalog();if(allProjects)el('query').focus();
});
const full=el('fullscreen');
if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){
 full.hidden=false;
 full.addEventListener('click',async()=>{
   try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}
   catch {el('movement-state').textContent='Browser full screen is unavailable. The room still fills the page.';}
 });
 document.addEventListener('fullscreenchange',()=>{full.textContent=document.fullscreenElement?'Exit full screen':'Full screen';});
}
let renderer,scene,camera,ray,XRWorkshop=null;
const hit=[], pins=new Map(), vec=new T.Vector3(), eye={x:0,z:8.55,yaw:0,pitch:-.04};
const held=new Set(), keys={w:'forward',arrowup:'forward',a:'left',arrowleft:'left',s:'back',arrowdown:'back',d:'right',arrowright:'right'};
const home={...eye};
const colliders=[];
const palette=new Map();
function material(color,opts={}){if(Object.keys(opts).length)return new T.MeshLambertMaterial({color,...opts});if(!palette.has(color))palette.set(color,new T.MeshLambertMaterial({color}));return palette.get(color);}
const mk=(geo,mat,parent,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;};
const box=(parent,x,y,z,w,h,d,mat)=>mk(new T.BoxGeometry(w,h,d),mat,parent,x,y,z);
const cylinder=(parent,x,y,z,r,h,mat)=>mk(new T.CylinderGeometry(r,r,h,20),mat,parent,x,y,z);
const solid=[0x283e3d,0x162726,0xb18562,0x503e31,0x685e4c,0x929890,0xe3d3b5].map(color=>material(color));
const [wall,metal,wood,woodDark,matte,silver,paper]=solid;
function emissive(color,intensity=.65){return material(color,{emissive:color,emissiveIntensity:intensity});}
function tex(draw,width=768,height=384) {
 const c=document.createElement('canvas');c.width=width;c.height=height;const ctx=c.getContext('2d');draw(ctx,width,height);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t;
}
function bitmap(ctx,x,y,text,size=24,color='#d9f2e5',bold=false){ctx.font=(bold?'700 ':'500 ')+size+'px system-ui, sans-serif';ctx.fillStyle=color;ctx.fillText(text,x,y);}
function sign(parent,x,y,z,w,h,label,detail,color) {
 const map=tex((c,W,H)=>{c.fillStyle='#132727';c.fillRect(0,0,W,H);c.strokeStyle='#426b66';c.lineWidth=7;c.strokeRect(7,7,W-14,H-14);c.fillStyle=color;c.fillRect(26,29,12,H-58);bitmap(c,62,105,label,label.length>18?45:55,color,true);bitmap(c,65,155,detail,26,'#b9d0c8');},768,190);
 return mk(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:false}),parent,x,y,z);
}
function monitor(parent,x,y,z,w,h,lines,tint='#98e1c6') {
 box(parent,x,y,z,w+.16,h+.14,.17,metal);
 const map=tex((c,W,H)=>{c.fillStyle='#081b1b';c.fillRect(0,0,W,H);c.fillStyle='#23403c';c.fillRect(0,0,W,48);['#f6b590','#d8c68a','#98e1c6'].forEach((v,i)=>{c.fillStyle=v;c.beginPath();c.arc(25+i*24,24,5,0,Math.PI*2);c.fill();});for(let i=0;i<lines.length;i++){bitmap(c,39,108+i*57,lines[i],i===0?41:26,i===0?tint:'#d5ebdf',i===0);c.fillStyle='#273c3a';c.fillRect(42,120+i*57,Math.min(650,lines[i].length*12),3);}},768,280);
 mk(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}),parent,x,y,z+.09);
 box(parent,x,y-h*.62,z,.14,h*.35,.16,silver);
 box(parent,x,y-h*.79,z+.09,w*.43,.045,.44,metal);
}
function plant(parent,x,y,z,scale=1) {
 const pot=material(0x956a47);const leaves=material(0x699d76);
 cylinder(parent,x,y+.23*scale,z,.24*scale,.46*scale,pot);
 for(let i=0;i<7;i++){const a=i*2.4;const leaf=mk(new T.SphereGeometry(.18*scale,9,6),leaves,parent,x+Math.cos(a)*.23*scale,y+(.61+(i%3)*.12)*scale,z+Math.sin(a)*.23*scale);leaf.scale.set(.65,2.55,.9);leaf.rotation.z=Math.sin(a)*.6;leaf.rotation.x=Math.cos(a)*.6;}
}
function chair(parent,x,z,color) {
 const m=material(color);
 box(parent,x,.52,z,.7,.15,.68,m);box(parent,x,.92,z+.29,.7,.68,.14,m);
 for(const dx of [-.27,.27])for(const dz of [-.25,.25])box(parent,x+dx,.26,z+dz,.06,.45,.06,metal);
}
function desk(g,width){
 box(g,0,1.05,0,width,.14,1.47,wood);
 box(g,0,.89,.22,width-.05,.2,.97,woodDark);
 for(const i of [-1,1]){box(g,i*(width/2-.18),.49,.14,.16,1.02,.91,metal);box(g,i*(width/2-.18),.15,.14,.33,.12,1.07,metal);}
 box(g,0,.89,.74,width-.52,.035,.015,emissive(0x84d4b7,.5));
}
function studio(g) {
 desk(g,4.75);
 monitor(g,-.8,1.92,-.25,2.18,1.05,['VIRTUAL PHONE 1.0','HTML  /  CSS  /  JAVASCRIPT','LOCAL BROWSER WORKSPACE']);
 monitor(g,1.17,1.69,-.25,1.49,.75,['VALERIE','LINUX  /  LOCAL AI']);
 box(g,-.62,1.15,.41,1.17,.045,.28,metal);
 for(let i=0;i<12;i++)box(g,-1.14+i*.092,1.175,.42,.055,.015,.07,matte);
 box(g,1.74,1.29,.31,.4,.07,.69,metal).rotation.y=-.23;
 box(g,1.74,1.335,.31,.34,.022,.6,emissive(0x9ce7c0,.74)).rotation.y=-.23;
 plant(g,-2,1.12,-.36,.64);
}
function arcade(g) {
 desk(g,4.75);
 monitor(g,.15,2.03,-.18,2.84,1.21,['LAB TANKS','CAMPAIGN  /  MAP MAKER','LOCAL MULTIPLAYER'],'#a9c7ff');
 const field=material(0x4c6659);box(g,-.7,1.135,.44,1.78,.035,.48,field);
 const little=new T.Group();little.position.set(-.75,1.19,.4);g.add(little);
 box(little,0,.08,0,.37,.15,.28,material(0x77966d));box(little,0,.18,0,.23,.12,.19,material(0x83aa7f));box(little,.15,.21,0,.25,.04,.043,metal);
 box(g,1.52,1.155,.42,.67,.11,.31,metal);
 for(let i=0;i<3;i++)cylinder(g,1.4+i*.13,1.224,.42,.034,.018,emissive(i===0?0xe6ab77:0x96c9ff));
 plant(g,2,1.12,-.35,.68);
}
function tools(g) {
 desk(g,4.75);
 monitor(g,-.35,1.9,-.2,2.1,1.02,['LINUX WORKBENCH','BASH  /  GIT  /  LINUX','PUBLIC TOOLS & CONFIGS'],'#f2c491');
 const peg=wall;box(g,1.32,1.87,-.4,1.12,1.22,.07,peg);
 for(let j=0;j<5;j++)for(let i=0;i<7;i++)cylinder(g,.88+i*.145,1.47+j*.18,-.356,.015,.026,silver).rotation.x=Math.PI/2;
 for(let i=0;i<4;i++)box(g,.99+i*.24,1.91,-.311,.045,.43,.05,i%2?silver:emissive(0xc9945f,.14)).rotation.z=(i-1.5)*.23;
 for(let j=0;j<3;j++)box(g,1.46,1.15+j*.08,.43,.66,.065,.39,j%2?metal:matte);
 plant(g,-1.95,1.12,-.39,.63);
}
function archive(g) {
 const shades=[0xa77a62,0x7ba78a,0x6d85a5,0xb2936a,0x987f9f];
 box(g,0,1.4,-.37,4.7,2.8,.27,woodDark);
 for(let y=.45;y<2.7;y+=.64){box(g,0,y,-.09,4.65,.08,.58,wood);for(let i=0;i<14;i++){const h=.28+(i%4)*.07;box(g,-2.05+i*.31,y+h/2+.04,-.03,.19+(i%3)*.03,h,.26,material(shades[(i+Math.round(y*9))%5]));}}
 for(const x of [-2.3,2.3])box(g,x,1.4,-.03,.12,2.8,.57,wood);
 box(g,0,1.05,.69,1.76,.1,1.03,wood);box(g,0,.48,.73,.16,.99,.25,metal);
 box(g,-.32,1.12,.73,.43,.075,.55,paper).rotation.y=.16;
 box(g,.25,1.12,.71,.48,.06,.58,material(0x644b67)).rotation.y=-.2;
 plant(g,1.91,.02,.68,.83);
}
function interviewer(g) {
 desk(g,4.8);
 chair(g,0,1.45,0x765d45);
 chair(g,0,-1.14,0x315d54);
 monitor(g,.57,1.73,-.14,1.81,.81,['JEREMY A. HENRY','VIRTUAL INTERVIEW'],'#f4cc9b');
 box(g,-1.14,1.145,.3,.52,.075,.57,paper).rotation.y=.22;
 box(g,-1.02,1.192,.24,.34,.026,.026,metal).rotation.y=.9;
 cylinder(g,1.79,1.25,.36,.11,.23,material(0xd6d1bc));
 plant(g,-1.98,1.12,-.38,.71);
}
function generateFloor() {
 const map=tex((c,W,H)=>{c.fillStyle='#35413b';c.fillRect(0,0,W,H);const n=8;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const h=48+((i*23+j*11)%16);c.fillStyle='rgb('+h+','+(h+10)+','+(h+3)+')';c.fillRect(i*W/n+2,j*H/n+2,W/n-4,H/n-4);c.strokeStyle='#a3b6a019';for(let k=0;k<4;k++){c.beginPath();c.moveTo(i*W/n+14,j*H/n+12+k*20);c.lineTo((i+1)*W/n-17,j*H/n+9+k*20);c.stroke();}}},768,768);
 map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(2.5,2.5);
 box(scene,0,-.12,0,25,.24,22,material(0xffffff,{map}));
 const runner=material(0x283d36);
 box(scene,0,.009,2.3,3.65,.019,14.5,runner);
 for(const x of [-1.76,1.76])box(scene,x,.024,2.3,.033,.014,14.4,emissive(0x94b8a3,.28));
}
function scenery() {
 generateFloor();
 box(scene,0,2.3,-10.9,25,4.6,.25,wall);
 box(scene,-12.5,2.3,0,.25,4.6,22,wall);box(scene,12.5,2.3,0,.25,4.6,22,wall);box(scene,0,2.3,10.9,25,4.6,.22,wall);
 const ceiling=material(0x1e302f,{side:T.DoubleSide});box(scene,0,4.62,0,25,.17,22,ceiling);
 const glow=emissive(0xdaf4e1,1.2);
 for(const z of [-7.7,-3,2.2,7.4]) {
   for(const x of [-6.7,0,6.7]){box(scene,x,4.47,z,3.8,.092,.31,metal);box(scene,x,4.407,z,3.5,.045,.16,glow);}
 }
 for(const x of [-10.8,-8.15,-4.3,-2.55,2.55,4.3,8.15,10.8]){box(scene,x,2.1,-10.73,.095,4.2,.15,woodDark);}
 for(const x of [-10.8,-3.5,3.5,10.8])box(scene,x,.1,-10.68,3.8,.21,.23,metal);
 for(const x of [-11.35,11.35])for(const z of [-8.3,.15,8.1])plant(scene,x,0,z,1.4);
 for(const x of [-12.34,12.34])for(const z of [-6.2,0,6.2]){
   box(scene,x,2.62,z,.071,1.55,4.18,metal);
   box(scene,x>0?x-.06:x+.06,2.58,z,.037,1.4,4.01,material(0x34605c,{emissive:0x234e48,emissiveIntensity:.7}));
   box(scene,x>0?x-.1:x+.1,2.58,z,.03,1.38,.047,silver);
 }
 sign(scene,0,3.73,-10.73,6,1.43,'JEREMY A. HENRY','INTERVIEW STUDIO  /  SOFTWARE PORTFOLIO','#c2f1d8');
 sign(scene,-8.72,3.18,-10.72,3.14,.77,'BUILD','SOFTWARE + SYSTEMS','#a6efd6');
 sign(scene,8.72,3.18,-10.72,3.14,.77,'EXPLORE','PROJECT EVIDENCE','#f2cc96');
}
function addStations(){
 const objects={interview:interviewer,studio,arcade,tools,archive};
 for(const [id,s] of Object.entries(stationData)) {
   const g=new T.Group();g.position.set(s.x,0,s.z);scene.add(g);objects[id](g);
   const contact=mk(new T.CircleGeometry(2.5,20),new T.MeshBasicMaterial({color:0x10211c,transparent:true,opacity:.39,depthWrite:false}),g,0,.026,0);contact.scale.y=.38;contact.rotation.x=-Math.PI/2;
   const plate=emissive(s.color,.49);
   box(g,0,.035,.88,4.9,.03,.055,plate);
   const standing=new T.CircleGeometry(.48,32);
   const halo=mk(standing,new T.MeshBasicMaterial({color:s.color,transparent:true,opacity:.24,depthWrite:false}),g,0,.041,id==='interview'?2.47:1.49);halo.rotation.x=-Math.PI/2;
   const hitBox=box(g,0,1.2,.15,4.8,2.45,1.75,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hitBox.userData.station=id;hitBox.castShadow=false;hit.push(hitBox);
   colliders.push({x:s.x,z:s.z,halfX:id==='archive'?2.45:2.45,halfZ:id==='interview'?1.73:.86});
   const p=document.createElement('button');p.type='button';p.className='world-pin';p.textContent=s.name;p.setAttribute('aria-label','Visit '+s.name);p.addEventListener('click',()=>approach(id,true));el('projections').append(p);pins.set(id,p);
 }
}
function updateCamera() {
 camera.position.set(eye.x,1.67,eye.z);
 camera.rotation.set(eye.pitch,eye.yaw,0,'YXZ');
 camera.updateMatrixWorld();
}
function directionTarget(x,z){return Math.atan2(eye.x-x,eye.z-z);}
function approach(id,open=true) {
 if(XRWorkshop?.active)return;
 const s=stationData[id];if(!s)return;
 closest=id;updateHint();
 if(!ready){if(open)show(id);return;}
 const stopZ=s.z+(id==='interview'?3.72:3.23), stopX=s.x*.88;
 const goal={x:stopX,z:stopZ,yaw:Math.atan2(stopX-s.x,stopZ-s.z),pitch:-.01};
 travel={...goal,open,id,phase:0,start:{...eye}};
 if(reduced.matches){Object.assign(eye,goal);travel=null;draw();if(open)show(id);}
}
function updateHint(){
 const name=closest&&stationData[closest]?.name;
 const action=el('use-station');
 const atProject=Boolean(ready&&closest&&closest!=='interview'&&name);
 action.hidden=!atProject;
 action.textContent=atProject?'Ask at '+name:'';
 el('movement-state').textContent=name?'Near '+name:'Workshop floor';
 document.querySelectorAll('[data-go]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.go===closest)));
}
function draw(){
 if(!ready||XRWorkshop?.active)return;
 updateCamera();
 for(const [id,p] of pins){
  const s=stationData[id];vec.set(s.x,id==='archive'?2.98:2.73,s.z+.17);vec.project(camera);
  const on=vec.z<1&&vec.z>-1&&Math.abs(vec.x)<.91&&Math.abs(vec.y)<.9&&Math.hypot(s.x-eye.x,s.z-eye.z)<17;
  p.hidden=!on;if(on){p.style.left=(vec.x*50+50)+'%';p.style.top=(-vec.y*50+50)+'%';p.classList.toggle('near',id===closest);}
 }
 renderer.render(scene,camera);
}
function legal(x,z) {return Math.abs(x)<11.55&&Math.abs(z)<10.12&&!colliders.some(b=>Math.abs(x-b.x)<b.halfX+.31&&Math.abs(z-b.z)<b.halfZ+.31);}
function move(key,delta) {
 const sc=delta*3.7;
 const sign=(key==='forward'||key==='left')?1:-1;
 const a=eye.yaw+(key==='left'||key==='right'?Math.PI/2:0);
 const x=eye.x-Math.sin(a)*sc*sign,z=eye.z-Math.cos(a)*sc*sign;
 if(legal(x,eye.z))eye.x=x;
 if(legal(eye.x,z))eye.z=z;
 let idx='',best=Infinity;
 for(const [id,s] of Object.entries(stationData)){const d=Math.hypot(eye.x-s.x,eye.z-s.z);if(d<best&&d<4.55){idx=id;best=d;}}
 if(idx!==closest){closest=idx;updateHint();}
}
function resize(){
 if(!ready||XRWorkshop?.active)return;
 const {clientWidth:w,clientHeight:h}=viewport;if(!w||!h)return;
 renderer.setPixelRatio(Math.min(.8,1260/w,850/h));renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w/h<.9?73:63;camera.updateProjectionMatrix();draw();
}
let last=0;
function frame(time,xrFrame) {
 if(XRWorkshop?.active){XRWorkshop.update(time,xrFrame);renderer.render(scene,camera);return;}
 const dt=Math.min(.034,(time-last)/1000||0);last=time;
 if(travel&&!dialog.open) {
   travel.phase+=dt/.58;const t=Math.min(1,travel.phase),v=t*t*(3-2*t),s=travel.start;
   eye.x=s.x+(travel.x-s.x)*v;eye.z=s.z+(travel.z-s.z)*v;
   const turn=Math.atan2(Math.sin(travel.yaw-s.yaw),Math.cos(travel.yaw-s.yaw));
   eye.yaw=s.yaw+turn*v;eye.pitch=s.pitch+(travel.pitch-s.pitch)*v;draw();
   if(t===1){const n=travel;travel=null;if(n.open)show(n.id);}
 }else if(held.size&&!dialog.open){for(const d of held)move(d,dt);draw();}
}
function batchStaticGeometry() {
 scene.updateMatrixWorld(true);
 const groups=new Map();
 scene.traverse(o=>{
  if(!o.isMesh||o.material.transparent||o.material.map||Array.isArray(o.material))return;
  if(!groups.has(o.material))groups.set(o.material,[]);
  groups.get(o.material).push(o);
 });
 for(const [m,objects] of groups) {
  if(objects.length<2)continue;
  const geo=[];
  for(const o of objects){
   const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
   g.applyMatrix4(o.matrixWorld);geo.push(g);
  }
  const batched=mergeGeometries(geo);geo.forEach(g=>g.dispose());
  if(!batched)continue;
  objects.forEach(o=>{o.removeFromParent();o.geometry.dispose();});
  scene.add(new T.Mesh(batched,m));
 }
}
function initialize(){
 renderer=new T.WebGLRenderer({antialias:false,alpha:false,powerPreference:'low-power'});
 renderer.setPixelRatio(.8);
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
 scene=new T.Scene();scene.background=new T.Color(0x172c29);scene.fog=new T.Fog(0x243a35,17,35);
 camera=new T.PerspectiveCamera(63,1,.045,70);ray=new T.Raycaster();
 render.append(renderer.domElement);
 scene.add(new T.HemisphereLight(0xd1ebdf,0x594b3e,1.16));
 const key=new T.DirectionalLight(0xffe9c9,1.78);key.position.set(-4,8,7);scene.add(key);
 scenery();addStations();batchStaticGeometry();
 ready=true;viewport.classList.add('has-3d');el('loading').hidden=true;
 new ResizeObserver(resize).observe(viewport);resize();
 XRWorkshop=globalThis.ResumeXR?.install({renderer,scene,camera,stations:Object.entries(stationData).map(([id,s])=>({id,...s})),targets:hit,legal,
 constructors:{Group:T.Group,Vector3:T.Vector3,Raycaster:T.Raycaster,Plane:T.Plane,Mesh:T.Mesh,PlaneGeometry:T.PlaneGeometry,CylinderGeometry:T.CylinderGeometry,Material:T.MeshBasicMaterial,CanvasTexture:T.CanvasTexture,ColorSpace:T.SRGBColorSpace},
 desktop:{begin(){travel=null;held.clear();pointer=null;if(dialog.open)dialog.close();},pose(){return{x:eye.x,z:eye.z,yaw:eye.yaw}},select(s){closest=s.id;updateHint()},end(h,yaw){travel=null;held.clear();pointer=null;if(h){eye.x=h.x;eye.z=h.z;}eye.yaw=yaw;eye.pitch=-.04;last=0;resize();updateHint()},open(s){show(s.id)}}});
 renderer.setAnimationLoop(frame);
 renderer.domElement.addEventListener('webglcontextlost',()=>{ready=false;XRWorkshop?.disable();el('resume-vr').disabled=true;el('resume-vr').textContent='VR unavailable';updateHint();renderer.domElement.hidden=true;el('loading').hidden=false;el('loading').textContent='The room renderer stopped. Choose a station below to continue.';});
}
let pointer;
viewport.addEventListener('pointerdown',e=>{
 if(!ready||XRWorkshop?.active||e.target.closest('button'))return;
 if(e.pointerType==='mouse'&&e.button!==0)return;
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,drag:false};viewport.setPointerCapture(e.pointerId);viewport.focus({preventScroll:true});
});
viewport.addEventListener('pointermove',e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
 if(Math.hypot(e.clientX-pointer.sx,e.clientY-pointer.sy)>5)pointer.drag=true;
 if(pointer.drag){travel=null;eye.yaw-=dx*.0048;eye.pitch=Math.max(-.61,Math.min(.51,eye.pitch-dy*.0046));viewport.classList.add('dragging');draw();}
 pointer.x=e.clientX;pointer.y=e.clientY;
});
viewport.addEventListener('pointerup',e=>{
 if(!pointer||pointer.id!==e.pointerId)return;
 const drag=pointer.drag;pointer=null;viewport.classList.remove('dragging');
 if(!drag&&ready){const r=viewport.getBoundingClientRect();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera);const item=ray.intersectObjects(hit)[0];if(item)approach(item.object.userData.station,true);}
});
viewport.addEventListener('pointercancel',()=>{pointer=null;viewport.classList.remove('dragging');});
viewport.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||dialog.open||XRWorkshop?.active)return;
 const k=e.key.toLowerCase();if(keys[k]&&ready){e.preventDefault();travel=null;held.add(keys[k]);}
 else if(k==='e'||(k==='enter'&&e.target===viewport)){e.preventDefault();approach(closest||'interview',true);}
});
window.addEventListener('keyup',e=>{const k=keys[e.key.toLowerCase()];if(k)held.delete(k);});
viewport.addEventListener('focusout',e=>{if(!viewport.contains(e.relatedTarget))held.clear();});
window.addEventListener('blur',()=>held.clear());
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>approach(b.dataset.go,true)));
document.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{if(!ready||XRWorkshop?.active)return;travel=null;move(b.dataset.step,.23);draw();}));
el('use-station').addEventListener('click',()=>approach(closest||'interview',true));
el('start-interview').addEventListener('click',()=>approach('interview',true));
el('reset-view').addEventListener('click',()=>{travel=null;Object.assign(eye,home);closest='interview';updateHint();draw();viewport.focus({preventScroll:true});});
updateHint();
try{initialize();}catch(error){el('resume-vr').disabled=true;el('resume-vr').textContent='VR unavailable';el('resume-vr-status').textContent='3D is unavailable; use the station buttons.';el('loading').textContent='3D is unavailable in this browser. Choose a station below for the same interview.';document.querySelectorAll('[data-step]').forEach(b=>b.disabled=true);console.warn('3D workshop fallback:',error);}
