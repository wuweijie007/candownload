// TrackProject catalog v1. Hidden records remain in catalog.json, never the DOM.
// TrackProject gallery v1. Brand covers and real screenshots have distinct roles.
// TrackProject downloads v1. Existing download overrides remain compatible.
import {cardPalette} from './catalog-colors.js';
const stack=document.querySelector('#projects');
const template=document.querySelector('#project-template');
function https(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch{return null;}}
function asset(value){return typeof value==='string'&&/^assets\/[\w./-]+\.(png|jpe?g|webp|svg)$/.test(value)&&!value.includes('..')?value:https(value);}
function element(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
function releaseSection(release){
  const section=element('section','platform-release');
  section.append(element('h3','platform-name',release.platform==='android'?'Android':'Windows'));
  const facts=element('dl','release-facts');
  for(const [label,value] of [['版本','v'+release.version+(release.channel==='preview'?' · 预览版':'')],['架构',release.arch],['大小',(release.bytes/1e6).toFixed(1)+' MB']]){
    const cell=element('div');cell.append(element('dt','',label),element('dd','',value));facts.append(cell);
  }
  const actions=element('div','project-actions');
  for(const [key,label] of [['github','GitHub 下载'],['cloud','网盘下载']]){
    const url=https(release.downloads?.[key]);
    if(url){const link=element('a','button '+(key==='github'?'button-primary':'button-secondary'),label);link.href=url;link.rel='noopener';actions.append(link);}
    else if(key==='cloud'&&release.cloudPending){const button=element('button','button button-secondary','网盘下载（待提供）');button.disabled=true;actions.append(button);}
  }
  const checksum=element('details','release-checksum');checksum.append(element('summary','','SHA-256'),element('code','',release.sha256));
  section.append(facts,actions,checksum);return section;
}
function validRelease(r){return r&&['android','windows'].includes(r.platform)&&typeof r.version==='string'&&typeof r.arch==='string'&&Number.isSafeInteger(r.bytes)&&r.bytes>0&&/^[a-f0-9]{64}$/.test(r.sha256)&&['stable','preview'].includes(r.channel);}
function renderProject(project){
  const fragment=template.content.cloneNode(true),article=fragment.querySelector('.project');
  article.id=project.id;article.dataset.theme=project.theme||'indigo';article.setAttribute('aria-labelledby',project.id+'-title');
  const palette=cardPalette(project.color,project.theme);
  for(const [key,value] of Object.entries({wash:palette.wash,outline:palette.outline,stage:palette.accent,'highlight-ink':palette.ink,'project-dot':palette.accent,'card-accent':palette.accent,'card-buttonText':palette.buttonText}))article.style.setProperty('--'+key,value);
  const title=article.querySelector('h2');title.id=project.id+'-title';title.textContent=project.title;
  article.querySelector('.project-headline').textContent=project.headline;
  article.querySelector('.project-description').textContent=project.description;
  const highlights=article.querySelector('.project-highlights');
  for(const text of project.highlights||[])highlights.append(element('li','',text));highlights.hidden=!highlights.children.length;
  const icon=article.querySelector('.project-icon');if(asset(project.icon)){icon.src=asset(project.icon);icon.hidden=false;}
  const visual=article.querySelector('.project-stage'),image=asset(project.image);
  const stage=document.getElementById((project.stage||project.id)+'-stage');
  if(image){const figure=element('figure','project-cover'),img=element('img');img.src=image;img.alt=project.title+' 官网封面';img.loading='lazy';figure.append(img);visual.append(figure);}
  else if(stage)visual.append(stage.content.cloneNode(true));
  else if(project.stage==='paper'){
    const paper=element('div','paper-stage');paper.append(element('strong','','把每天，收进纸页'),element('p','paper-tabs','周一　周二　周三　周四　周五'));
    const lines=element('div','paper-lines');for(const label of ['整理今天的待办','记录一步进展','写下今天的收获'])lines.append(element('p','','□  '+label));
    paper.append(lines,element('small','','Windows · Android'));visual.append(paper);
  }else visual.append(element('div','generic-stage',project.title));
  const screenshots=(Array.isArray(project.screenshots)?project.screenshots:[]).filter(s=>s&&asset(s.src)).slice(0,8);
  if(!screenshots.length&&project.id==='luodian')screenshots.push({src:'assets/luodian-organize.png',title:'落点 · 文件整理',platform:'windows'});
  let screenshotButton=visual.querySelector('[data-screenshot]');
  if(screenshots.length){
    if(!screenshotButton){screenshotButton=element('button','stage-button stage-gallery-button','查看软件界面');screenshotButton.type='button';visual.append(screenshotButton);}
    screenshotButton.setAttribute('aria-label','查看'+project.title+'的软件界面');
    screenshotButton.addEventListener('click',()=>showScreenshots(project.title,screenshots));
  }else if(screenshotButton)screenshotButton.remove();
  const downloads=article.querySelector('.project-release');downloads.id=project.id+'-download';downloads.replaceChildren();
  const releases=(project.releases||[]).filter(validRelease);
  if(releases.length)downloads.append(...releases.map(releaseSection));else downloads.append(element('p','release-note','暂未开放下载。'));
  return article;
}
function showScreenshots(title,screenshots){
  const dialog=document.querySelector('#screenshot-dialog');if(!dialog)return;
  dialog.querySelector('h2').textContent=title+' · 软件界面';
  for(const child of [...dialog.children])if(!child.classList.contains('dialog-header'))child.remove();
  const controls=element('div','screenshot-tabs'),figure=element('figure','screenshot-view'),image=element('img'),caption=element('figcaption');
  image.decoding='async';figure.append(image,caption);dialog.append(controls,figure);
  function select(index){const shot=screenshots[index];image.src=asset(shot.src);image.alt=shot.title||title+' 软件界面';caption.textContent=(shot.title||'软件界面')+(shot.platform?' · '+({windows:'Windows',android:'Android',web:'网页'}[shot.platform]||''):'');[...controls.children].forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));}
  screenshots.forEach((shot,index)=>{const button=element('button','screenshot-tab',shot.title||'软件界面 '+(index+1));button.type='button';button.addEventListener('click',()=>select(index));controls.append(button);});
  controls.hidden=screenshots.length<2;select(0);dialog.showModal();
}
function navigation(){
  const header=document.querySelector('.site-header'),nav=header.querySelector('.site-nav'),rail=document.querySelector('.project-rail'),list=rail.querySelector('.rail-links');
  nav.replaceChildren();list.replaceChildren();
  const entries=[...stack.querySelectorAll(':scope > .project')].map(section=>{
    const links=[nav,list].map(parent=>{const a=element('a','',section.querySelector('h2').textContent);a.href='#'+section.id;parent.append(a);return a;});return {section,links};
  });rail.hidden=!entries.length;
  let scheduled=false;
  function update(){scheduled=false;const readingLine=Math.max(header.getBoundingClientRect().bottom+16,innerHeight*.35);let current=0;
    entries.forEach((entry,index)=>{if(entry.section.getBoundingClientRect().top<=readingLine)current=index;});
    if(scrollY>0&&document.documentElement.scrollHeight-innerHeight-scrollY<=2)current=entries.length-1;
    entries.forEach((entry,index)=>entry.links.forEach(a=>{if(index===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');}));
    if(entries[current]){rail.dataset.current=entries[current].section.id;rail.style.setProperty('--rail-index',String(current));rail.style.setProperty('--rail-fill',getComputedStyle(entries[current].section).getPropertyValue('--wash'));}
  }
  const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}};
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('hashchange',schedule);if('ResizeObserver' in window){const observer=new ResizeObserver(schedule);observer.observe(stack);observer.observe(header);}update();
}
function interactions(){
  for(const demo of stack.querySelectorAll('.task-demo'))demo.addEventListener('change',()=>{const tasks=[...demo.querySelectorAll('input')],done=tasks.filter(t=>t.checked).length;demo.querySelector('progress').value=done;demo.querySelector('output').textContent=done+' / '+tasks.length;});
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('entered');observer.unobserve(entry.target);}},{threshold:.12});stack.querySelectorAll('.project,.project-highlights:not([hidden])').forEach(node=>observer.observe(node));}
}
async function boot(){
  try{
    const response=await fetch('catalog.json',{cache:'no-store'});if(!response.ok)throw Error('catalog unavailable');const catalog=await response.json();
    if(catalog.schemaVersion!==1||!Array.isArray(catalog.products)||catalog.products.length>50)throw Error('invalid catalog');
    let overrides={};try{const result=await fetch('downloads.json',{cache:'no-store'});if(result.ok)overrides=(await result.json()).projects||{};}catch{}
    const visible=catalog.products.filter(p=>p.visible===true&&/^[a-z0-9][a-z0-9-]{0,63}$/.test(p.id));
    stack.replaceChildren(...visible.map(p=>{const product={...p};const legacy=overrides[p.id];if(p.legacyOverrides!==false&&validRelease(legacy))product.releases=[legacy,...(p.releases||[]).filter(r=>r.platform!==legacy.platform)];return renderProject(product);}));
    navigation();interactions();document.documentElement.dataset.catalog='ready';
  }catch{stack.replaceChildren(element('p','catalog-error','作品资料暂时无法加载，请稍后刷新。'));document.querySelector('.site-nav').replaceChildren();document.querySelector('.project-rail').hidden=true;document.documentElement.dataset.catalog='unavailable';}
}
void boot();
