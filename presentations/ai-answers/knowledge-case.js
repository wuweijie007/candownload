// Local replay of a real, manually triggered and reviewed case.
const kbView={phase:[0,0,0],analysisPart:0,principle:1,methodStep:2,approved:[false,false,false],card:null,category:null,proof:null,details:false,paused:false,staticMode:(navigator.hardwareConcurrency||4)<=2||(navigator.deviceMemory||4)<=2};
const kcTitles=['这篇文章，值得存进我的知识库吗？','知识库怎样帮我形成自己的方法？','知识库里的方法，下次怎样用、怎样改？'];
const kcShort=['原文与解决机制','七步法 v0.1（待验证）','12月7日演讲案例'];
const kcNames={resource:'资源库',asset:'能力资产',output:'输出作品'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function cb(t,a,v='',attr=''){return '<button data-kc="'+a+'" data-value="'+v+'" '+attr+'>'+t+'</button>';}
function cp(a,b){const m=(a[0]+b[0])/2;return 'M'+a+' C'+m+','+a[1]+' '+m+','+b[1]+' '+b;}
function cdot(p,green,j){return '<circle class="kc-particle '+(green?'green':'')+'" r="3.7"><animateMotion path="'+p+'" dur="2.8s" begin="'+(-j*.7)+'s" repeatCount="indefinite"/></circle>';}
function cdrawer(){
 const proof=kbView.proof!==null?kbPrinciples[kbView.proof]:null;const c=kbView.card!==null?kbExactCards[kbView.card]:null,k=kbCategories.find(x=>x.id===kbView.category);if(!c&&!k&&!proof)return '';
 const notes={profile:'本次分析关联：探索帮助不同企业 AI 落地的方法。它是任务上下文，不表示新增或改写个人档案。',experience:'本案引用的实践标题：灵感到执行：跨应用的拉取与回执设计；多项目日报的首轮落地；独立作品网站。这些经历只支持部分原则。',review:'未来试点的预期、实际结果、偏差与修正可在此记录。本案尚无实际试点反馈。',archive:'暂时不用的内容仍可检索。本案没有新增归档记录。'};
 return '<div class="kc-shade">'+cb('','close','','class="kc-backdrop" aria-label="关闭详情背景"')+'<section class="kc-drawer" role="dialog" aria-modal="true" aria-label="知识库详情"><div class="kc-drawer-head"><span>'+(c?'正式知识卡 · 原文快照 · 2026.12.04':proof?'本人实践 · 关联依据摘要':'真实知识分类')+'</span>'+cb('关闭 ×','close')+'</div>'+
 (c?'<p class="kc-path-label">'+kcNames[c.category]+' / '+esc(c.project)+'</p><h3>'+esc(c.title)+'</h3><p class="kc-exact-label">以下正文逐字保留；主画面短句为讲解摘要。</p><pre class="kc-exact">'+esc(c.body)+'</pre>':proof?'<h3>'+proof.practice+'</h3><p>'+proof.reason+'</p><p>'+proof.boundary+'</p><p class="kc-exact-label">此处是本案讲解摘要，不是关联实践卡的逐字原文。三张本案正式卡片另有完整原文。</p>':'<h3>'+k.name+'</h3><p>'+k.about+'</p><p>'+(notes[k.id]||'本案三张正式卡片分别属于资源库、能力资产和输出作品。')+'</p>'+kbExactCards.map((x,i)=>x.category===k.id?cb('查看正式原文：'+x.title,'card',i,'class="kc-related"'):'').join(''))+'</section></div>';
}
function cboard(n,s){
 if(n===1&&s===0)return '<small class="kc-board-kicker">已有知识先参与判断</small><h3>这篇文章，和我做过的事有什么关系？</h3><div class="kc-reference">'+['问题记录与可验收需求的写法','灵感到执行：跨应用的拉取与回执设计','多项目日报的首轮落地','独立作品网站'].map(t=>'<p><span>本人实践依据</span>'+t+'</p>').join('')+'</div><p class="kc-board-note">这些经历支持部分原则；跨企业的任务评测、效果基线与成本数据仍缺少。</p>';
 if(n===1&&s===1){const p=kbPrinciples[kbView.principle],part=kbView.analysisPart;return '<div class="kc-analysis-tabs">'+kbPrinciples.map((x,i)=>cb(x.name,'principle',i,'aria-pressed="'+(i===kbView.principle)+'"')).join('')+'</div><div class="kc-evidence">'+cb('外部资料 · 转述','card',0,'class="kc-badge external" aria-label="查看外部资料来源卡原文"')+'<p>'+p.external+'</p></div><div class="kc-evidence" style="visibility:'+(part>=1?'visible':'hidden')+'">'+cb('本人实践 · 查看依据','proof','','class="kc-badge own"')+'<p>'+p.practice+'</p></div><div class="kc-reason" style="visibility:'+(part>=2?'visible':'hidden')+'"><small>为什么这样判断</small><p>'+p.reason+'</p></div><div class="kc-result" style="visibility:'+(part>=3?'visible':'hidden')+'"><small>提炼出的原则</small><strong>'+p.result+'</strong></div>'+(part>=3?cb('应用待验证 · 查看依据','boundary','','class="kc-text-button"'):'')+(kbView.details?'<div class="kc-boundary">'+p.boundary+'</div>':'');}
 if(n===1&&s===2)return '<small class="kc-board-kicker">可核验的分析与取舍摘要</small><h3>有依据的留下，不确定的标出来。</h3><div class="kc-decisions"><p><span class="kc-badge own">保留</span>场景、验收、分级、协作与经验沉淀的原则。</p><p><span class="kc-badge pending">待验证</span>跨企业适用性、效果基线与成功交付成本。</p><p><span class="kc-badge external">不作本人业绩</span>文章中企业自报的效率与收益数字。</p></div><strong class="kc-pending-line">形成：七步法 v0.1（待验证）</strong><p class="kc-board-note">外部案例进入资源库，不作为自己的实践经验。</p>';
 if(n===2&&s===0){const p=kbMethodSteps[kbView.methodStep];return '<small class="kc-board-kicker">真实方法卡 · 已审核入库 · 仍待验证</small><h3>企业 AI 落地七步法 <em>v0.1</em></h3><div class="kc-method-steps">'+kbMethodSteps.map((x,i)=>cb(x[0],'method',i,'aria-pressed="'+(i===kbView.methodStep)+'"')).join('')+'</div><div class="kc-method-detail"><strong>'+p[0]+'</strong><p>'+p[1]+'</p></div>'+cb('逐字查看正式方法卡','card',1,'class="kc-text-button"');}
 if(n===2&&s===1)return '<small class="kc-board-kicker">虚构教师任务 · 运作示意</small><h3>把“整理文献”变成可验收的任务。</h3><div class="kc-questions"><p><b>研究什么？</b>明确一个具体问题。</p><p><b>读哪些资料？</b>限定公开资料范围。</p><p><b>怎样才算完成？</b>观点有出处，引用能核对。</p></div><p class="kc-board-note">从知识库取回方法，辅助安排试点；并非现场调用在线 AI。</p>';
 if(n===2&&s===2)return '<small class="kc-board-kicker">虚构试点 · 由教师保留判断</small><h3>先试小任务，再看真实结果。</h3><div class="kc-trial"><div><small>AI 辅助范围</small><p>整理文献与观点<br>标明出处与待核对项</p></div><div><small>教师审核</small><p>观点是否有据<br>引用是否对应原文</p></div></div><p class="kc-board-note">不承诺自动写出高质量论文。先约定试点边界与合格结果。</p>';
 return '<small class="kc-board-kicker">验证计划 · 尚无实际试点结果</small><h3>比较实际结果，再判断有没有用。</h3><div class="kc-measures"><span>比较维度</span><b>人工整理</b><b>AI 辅助</b>'+['实际耗时','观点与出处准确性','返工与人工介入'].map(t=>'<span>'+t+'</span><i>待记录</i><i>待记录</i>').join('')+'</div><p class="kc-board-note">这些是计划采集的指标，不填写模拟成绩。</p>';
}
function cnetwork(n,s){
 const reading=n===0&&s===4||n===1&&s<=2||n===2&&s<=2,writing=n===1&&s===5||n===2&&s===5,future=n===2&&s===4,board=n===1&&s<=2||n===2&&s<=3;
 let svg='<defs><marker id="kc-read" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#a8cfbb"/></marker><marker id="kc-write" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#e2c285"/></marker></defs>';
 const input=cp([250,125],[board?306:590,195]);svg+='<path class="kc-edge '+(n===0&&s>=1?'lit':'')+'" d="'+input+'"/>';if(n===0&&s>=1&&s<=3)for(let j=0;j<3;j++)svg+=cdot(input,false,j);
 const cats=kbCategories.map((c,i)=>{
  const y=26+i*52,read=reading&&(n===2?c.id==='asset':['profile','experience','asset'].includes(c.id)),write=writing&&(n===2?c.id==='output':['resource','asset','output'].includes(c.id)),feedback=future&&['experience','review'].includes(c.id),path=read?cp([1170,y],[board?1066:780,195]):cp([board?1066:780,195],[1170,y]);
  svg+='<path class="kc-edge '+(read?'read':write?'lit':feedback?'future':'')+'" '+(read||write||feedback?'data-direction="'+(read?'read':feedback?'future':'write')+'" data-category="'+c.id+'" marker-end="url(#kc-'+(read?'read':'write')+')"':'')+' d="'+path+'"/>';
  if(read||write||feedback)for(let j=0;j<2;j++)svg+=cdot(path,read,j);
  return '<button class="kc-category '+(read?'reading':write?'writing':feedback?'future':'')+'" style="top:'+y+'px" data-kc="category" data-value="'+c.id+'"><span>'+c.name+'</span><small>'+(read?'读取':write?'已审核 · 1 张':feedback?'未来示意':'')+'</small></button>';
 }).join('');
 const core=n===0?['看到一篇文章','我的初步判断','人工触发助手','核对来源','值得继续分析'][s]:n===1?['取回已有知识','提炼原则','判断与取舍','候选知识卡','本人审核','正式入库'][s]:['取回方法','安排试点','教师审核','等待实际数据','实践反馈','继续积累'][s];
 return '<div class="kc-network"><svg viewBox="0 0 1472 390" preserveAspectRatio="none" aria-hidden="true">'+svg+'</svg><div class="kc-input"><small>'+(n===2?'虚构教师任务':'真实输入 · 12月4日')+'</small><strong>'+(n===2?'阅读公开文献<br>整理研究观点':'Kimi × 16 家企业<br>Agent 落地观察')+'</strong><span>'+(n===2?'调用已有方法，安排小试点':'月之暗面 Kimi · 12月2日')+'</span></div><div class="kc-input kc-goal"><small>'+(n===2?'试点边界':'本次任务目标 · 非新增分类')+'</small><p>'+(n===2?'文献整理与出处核对，由教师审核观点与引用。':'提炼适合我、以后可以帮助不同企业 AI 落地的方法。')+'</p></div><div class="kc-category-label">'+(reading?'已有知识提供参照':writing?'审核后写回对应分类':future?'虚线 · 尚未发生的反馈':'我的知识库 · 七个真实分类')+'</div>'+cats+
 (board?'<section class="kc-board kc-n'+n+'-s'+s+'">'+cboard(n,s)+'</section>':'<div class="kc-core '+(n===1&&s===4?'human':'')+'"><small>'+(n===0&&s<2?'由我先做判断':n===1&&s===4?'AI 已形成建议':'AI 知识维护中心')+'</small><strong>'+core+'</strong><span>'+(n===1&&s===4?kbView.approved.filter(Boolean).length+' / 3 已核对':n===2?'未来运作示意':'来源与验证范围分开')+'</span></div>')+'</div>';
}
function cdock(s){return '<div class="kc-dock">'+kbExactCards.map((c,i)=>'<div class="kc-mini-card '+(kbView.approved[i]?'approved':'')+'"><small>'+kcNames[c.category]+' / '+c.project+'</small><strong>'+kcShort[i]+'</strong><div>'+cb('查看原文','card',i)+(s===4?cb(kbView.approved[i]?'已核对，确认':'核对后确认','approve',i,'aria-pressed="'+kbView.approved[i]+'"'):'<span>'+(s===5?'已审核入库':'候选卡 · 待审核')+'</span>')+'</div></div>').join('')+'</div>';}
function cbottom(n,s){
 if(n===1&&s>=3)return cdock(s);
 if(n===0&&s===3)return '<div class="kc-source-route"><span>公众号 · 无法直接读取</span><i>→</i><span>对应转载 · 查找线索</span><i>→</i><a href="'+kbSource.official+'" target="_blank" rel="noopener">同源官方文章 · 正文已核对</a><small>原公众号图片未核验</small></div>';
 const messages=[
 ['看到信息，先问：它和我的方向、正在做的事有没有关系？','初步判断：企业真实问题与解决办法，可能对我的 AI 落地方向有用。','这是一次人工触发的分析。助手先取得可读正文，核对来源。','','值得继续分析，不等于已经形成知识。下一步，对照我已有的实践。'],
 ['已有知识为这次分析提供目标、方法与实践参照。','这里展示可公开的分析摘要，可分别查看五条原则。','方法来自外部案例与本人实践的推演，需要真实试点验证。'],
 ['点选七个阶段查看含义，也可逐字查看正式方法卡。','先限定资料范围，再明确观点与引用的合格标准。','教师审核观点与引用；AI 的结果保留人工检查。','记录耗时、质量、返工与介入，比较同样标准下的结果。','未来：实际结果写入实践经验与决策复盘，再修订方法。','已完成三张卡审核入库；应用、反馈与版本修订仍为未来示意。']
 ];
 return '<div class="kc-bottom">'+(n===2&&s===4?'<strong>未来反馈 · 运作示意</strong>':n===2&&s===5?cb('查看已入库的演讲作品原文','card',2):'')+'<p>'+messages[n][s]+'</p></div>';
}
function crender(n){
 const s=kbView.phase[n],last=kbCaseStages[n].length-1,review=n===1&&s===4,ready=kbView.approved.every(Boolean);
 const next=n===1&&s===1&&kbView.analysisPart<3?['看已有实践怎样参与','对照后，为什么这样判断','看形成的可复用原则'][kbView.analysisPart]:review?(ready?'演示审核后入库':'请先逐张核对确认'):s===last?(n===0?'看知识库怎样形成方法':n===1?'看下次怎样用':'接下来：课件案例'):kbCaseStages[n][s+1];
 const status=n===0?(s<2?'初步判断的讲述组织，不冒充当时的逐字心理记录。':s===3?'来源查找据真实经历重演；企业效果仍是作者与合作方自述。':'资料暂在候选区，分析完成并经我审核后才正式入库。'):n===1?(s===4?'真实经历：我审核后入库。按钮只重演确认过程，不修改线上数据。':s===5?'金线向外：三张卡分类入库；外部案例不作为本人实践。':'绿线向内：先读取已有知识。分析摘要、本人实践与待验证推论分别呈现。'):(s===5?'经验继续积累。面对下一个任务，我们还要把需求说清楚。':'真实方法卡已保存；教师任务、试点、反馈与版本修订均为运作示意。');
 return '<div class="kc-wrap '+(kbView.staticMode?'kc-static':'')+'"><div class="kc-head"><div>我的个人知识库 / '+['判断什么值得留下','把资料变成自己的方法','调用方法，再用实践修正'][n]+'</div><h2>'+kcTitles[n]+'</h2></div><span class="kc-truth">'+(n===2?'真实方法卡 + 未来运作示意':'12.04 真实案例 · 人工触发与审核')+'</span><div class="kc-stage-label"><b>'+kbCaseStages[n][s]+(n===1&&s===1?' / '+['原文依据','对照本人实践','解释判断','形成原则'][kbView.analysisPart]:'')+'</b><span>'+(s+1)+' / '+(last+1)+'</span></div>'+cnetwork(n,s)+cbottom(n,s)+'<p class="kc-status" role="status">'+status+'</p><div class="kc-controls">'+cb('上一步','back','',''+(s===0&&n===0?'disabled':''))+cb(next,'next','','class="primary" '+(review&&!ready?'disabled':''))+cb(kbView.paused?'继续动效':'暂停动效','pause')+cb('重播本页','replay')+cb(n===1&&s<4?'跳到人工审核':'跳到本页结尾','skip')+cb(kbView.staticMode?'静态已开':'静态模式','static')+'<small>Enter 推进 · B 返回 · P 暂停 · R 重播 · S 跳步</small></div>'+cdrawer()+'</div>';
}
function wikiIntro(){return crender(0);}function wikiCase(){return crender(1);}function wikiStart(){return crender(2);}
function currentKnowledgeCase(){return [wikiIntro,wikiCase,wikiStart].indexOf(views[page]);}
function ca(action,value){
 const n=currentKnowledgeCase();if(n<0)return;const s=kbView.phase[n],last=kbCaseStages[n].length-1;
 if(action==='close'){kbView.card=null;kbView.category=null;kbView.proof=null;}
 else if(action==='proof'){kbView.card=null;kbView.category=null;kbView.proof=kbView.principle;}
 else if(action==='card'){kbView.card=Number(value);kbView.category=null;}
 else if(action==='category'){kbView.category=value;kbView.card=null;}
 else if(action==='principle'){kbView.principle=Number(value);kbView.details=false;}
 else if(action==='method')kbView.methodStep=Number(value);
 else if(action==='boundary')kbView.details=!kbView.details;
 else if(action==='approve')kbView.approved[Number(value)]=!kbView.approved[Number(value)];
 else if(action==='pause')kbView.paused=!kbView.paused;
 else if(action==='static')kbView.staticMode=!kbView.staticMode;
 else if(action==='replay'){kbView.phase[n]=0;if(n===1){kbView.approved=[false,false,false];kbView.analysisPart=0;}kbView.details=false;}
 else if(action==='skip')kbView.phase[n]=n===1&&!kbView.approved.every(Boolean)?4:last;
 else if(action==='back'){if(n===1&&s===1&&kbView.analysisPart>0){kbView.analysisPart--;paint();return;}if(s>0)kbView.phase[n]--;else if(n>0){go(page-1);return;}}
 else if(action==='next'){if(n===1&&s===1&&kbView.analysisPart<3){kbView.analysisPart++;paint();return;}if(n===1&&s===4&&!kbView.approved.every(Boolean))return;if(s===last){go(page+1);return;}kbView.phase[n]++;}
 paint();
}
function wikiDidPaint(){if(currentKnowledgeCase()<0)return;document.querySelectorAll('#slide svg').forEach(svg=>{if(kbView.paused||kbView.staticMode||document.body.classList.contains('reduced'))svg.pauseAnimations();});}
document.addEventListener('click',e=>{const b=e.target.closest('[data-kc]');if(b)ca(b.dataset.kc,b.dataset.value);});
document.addEventListener('keydown',e=>{
 if(currentKnowledgeCase()<0||document.querySelector('#opening')||document.querySelector('dialog').open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea,select'))return;
 if(e.key==='Escape'&&(kbView.card!==null||kbView.category!==null||kbView.proof!==null)){e.preventDefault();e.stopImmediatePropagation();ca('close');return;}
 if(e.repeat)return;let a={b:'back',p:'pause',r:'replay',s:'skip'}[e.key.toLowerCase()];if(e.key==='Enter'&&!e.target.closest('button,a'))a='next';if(a){e.preventDefault();e.stopImmediatePropagation();ca(a);}
},true);
