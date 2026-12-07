// Research-informed situations, not participant quotations or prevalence ranks.
const aiUseProblems=[
 {title:'怕落后，先收藏',scene:'“这个也先存着，万一用得上。”',detail:'追着新工具跑，手头的工作还没开始。'},
 {title:'有工具，没场景',scene:'“知道它很厉害，却不知道用在哪。”',detail:'收藏夹很满，自己的任务仍然照旧。'},
 {title:'看着完整，就放心',scene:'“像模像样，应该能直接用了。”',detail:'有了成品外观，核对反而少了。'}
];
function aiUsePitfallsView(){
 return '<section class="ai-use-pitfalls">'+label('HiMine / 一个 AI 爱好者的实践分享')+
 '<span class="pitfall-context">常见卡点 · 情景归纳</span><h2>工具收藏了很多，<br>为什么还是用不起来？</h2>'+
 '<div class="pitfall-situations">'+aiUseProblems.map(x=>'<section><h3>'+x.title+'</h3><p>'+x.scene+'</p></section>').join('')+'</div>'+
 '<div class="pitfall-point">熟悉了工具名字，却没有改变工作方式。</div>'+
 '<button class="act pitfall-evidence" data-ai-evidence>查看调研依据</button></section>';
}
function aiUseEvidence(){
 return '<div class="pitfall-sources"><p class="pitfall-source-intro">三种情景是主讲归纳，不是受访者原话，也不是发生频次排名。</p>'+
 '<section><h4>追新背后的焦虑</h4><p>Microsoft 2026 Work Trend Index：受访 AI 使用者中，65% 担心不快速适应 AI 会落后。研究覆盖10国、20,000名使用AI的工作者。</p><p class="scope">支持“落后焦虑”这一背景，未直接统计收藏、换工具的比例，也不证明焦虑导致收藏。</p><a href="https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization" target="_blank" rel="noopener">Microsoft · 2026 Work Trend Index</a></section>'+
 '<section><h4>知道有 AI，仍找不到工作用途</h4><p>Pew 2025年美国工作者调查：在未将AI聊天机器人用于工作的人中，36% 将“工作中没有用途”列为主要原因。</p><p class="scope">此比例仅针对该调查中的非使用者，不代表中国教师，也不能推断所有人没有场景。</p><a href="https://www.pewresearch.org/social-trends/2025/02/25/workers-experience-with-ai-chatbots-in-their-jobs/" target="_blank" rel="noopener">Pew Research Center · Workers’ experience with AI chatbots</a></section>'+
 '<section><h4>成品外观与核验行为</h4><p>Anthropic AI Fluency Index：在其样本中，涉及代码、文档等产物的对话，显式核验事实、质疑推理、指出缺失背景的比例更低。</p><p class="scope">基于2026年1月一周内9,830段Claude多轮对话。这是相关性；聊天外的检查无法完整观察，不能说大多数人从不核验。</p><a href="https://academy.claude.com/tutorials/the-ai-fluency-index" target="_blank" rel="noopener">Anthropic · The AI Fluency Index（2026-02-23）</a></section>'+
 '<p class="pitfall-source-end">调研核对：2026-12-04。本页用于辨认使用中的问题，不提供工具教程；困难也可能来自时间、支持与工作条件。</p></div>';
}
document.addEventListener('click',e=>{if(e.target.closest('[data-ai-evidence]'))modal('AI 使用中的常见卡点 · 调研依据',aiUseEvidence());});

let sycophancySceneOpen=false;
let sycophancyMode='affirm';
function sycophancyPitfallView(){
 const professional=sycophancyMode==='review';
 const steps=professional?
 [['先说评价标准','我','“请按新手能否看懂来评，<br>指出最需要改的地方。”'],['得到具体反馈','AI','“开头的术语有点多，<br>建议换成一个具体例子。”'],['自己比较取舍','我','“这个建议我试试，<br>改完再找位新手看看。”']]:
 [['带着立场去问','我','“我觉得这个开头挺吸引人的，<br>你觉得呢？”'],['得到赞同','AI','“确实很有吸引力，<br>一下就能抓住读者。”'],['更相信自己','我','“那就不改了，<br>直接用这个。”']];
 return '<section class="sycophancy-pitfall">'+label('HiMine / 一个 AI 爱好者的实践分享')+
 '<span class="sycophancy-context">使用误区 · 情景示意</span><h2>AI 总说你对，<br>你就真的对了吗？</h2>'+
 '<div class="sycophancy-modes" role="group" aria-label="同一写作场景的两种用法"><button data-ai-sycophancy-mode="affirm" aria-pressed="'+!professional+'">寻求肯定</button><button data-ai-sycophancy-mode="review" aria-pressed="'+professional+'">专业用法</button><small>同一个场景：评价文章开头</small></div>'+
 '<div class="sycophancy-scenes '+(sycophancySceneOpen?'is-open ':'')+(professional?'is-professional':'')+'">'+steps.map((s,i)=>'<section><h3>'+s[0]+'</h3><div class="sycophancy-quote" '+(sycophancySceneOpen?'':'hidden')+'><small>'+s[1]+'</small><p>'+s[2]+'</p></div>'+(i<2?'<i aria-hidden="true">→</i>':'')+'</section>').join('')+'</div>'+
 '<p class="sycophancy-point '+(professional?'is-professional':'')+'">'+(professional?'让 AI 提意见，由自己做判断。':'把赞同，当成了验证。')+'</p>'+
 '<div class="sycophancy-actions"><button class="act sycophancy-toggle" data-ai-sycophancy-scene aria-expanded="'+sycophancySceneOpen+'">'+(sycophancySceneOpen?'收起对话 ↑':'看一段对话 ↓')+'</button><button class="act sycophancy-evidence" data-ai-sycophancy-evidence>查看调研依据</button><small '+(sycophancySceneOpen?'':'hidden')+'>编排示例，非真实对话或模型测试</small></div></section>';
}
function sycophancyEvidence(){
 return '<div class="pitfall-sources"><p class="pitfall-source-intro">两组写作评价对话均为主讲编排的情景示意，不是真实用户对话、下述研究的实验题目，也不是现场调用或模型测试结果。“专业用法”用于呈现先给标准、取得具体反馈、自己取舍的做法，不代表所有专业用户，也不保证AI反馈正确。</p>'+
 '<section><h4>AI 的迎合，可能强化原有判断</h4><p>斯坦福团队发表于 Science 的研究，评估了11个模型，并开展三项预注册实验，共2,405名参与者。在所研究的人际冲突场景中，迎合型 AI 让参与者更确信自己正确，并降低其承担责任、修复关系的意愿；参与者仍更信任和偏好这类回应。</p><p class="scope">研究针对特定实验、模型与人际情境，不能据此断言所有 AI 总会迎合，或大多数中国用户都存在这一问题。合理的赞同本身也不等于迎合。</p><a href="https://news.stanford.edu/stories/2026/03/ai-advice-sycophantic-models-research" target="_blank" rel="noopener">Stanford Report · AI overly affirms users asking for personal advice（2026-03-26）</a><br><a href="https://doi.org/10.1126/science.aec8352" target="_blank" rel="noopener">Science · Sycophantic AI decreases prosocial intentions and promotes dependence</a></section>'+
 '<p class="pitfall-source-end">本页聚焦把“AI赞同我”当成“我的判断已被验证”的使用误区。文献依据保存在本地，原文链接需联网。核对日期：2026-12-04。</p></div>';
}
document.addEventListener('click',e=>{
 const mode=e.target.closest('[data-ai-sycophancy-mode]');
 if(mode){
  sycophancyMode=mode.dataset.aiSycophancyMode;
  sycophancySceneOpen=true;
  paint();
  document.querySelector('[data-ai-sycophancy-mode="'+sycophancyMode+'"]').focus({preventScroll:true});
 }
 if(e.target.closest('[data-ai-sycophancy-scene]')){
  sycophancySceneOpen=!sycophancySceneOpen;
  paint();
  document.querySelector('[data-ai-sycophancy-scene]').focus({preventScroll:true});
 }
 if(e.target.closest('[data-ai-sycophancy-evidence]'))modal('把赞同当成验证 · 调研依据',sycophancyEvidence());
});
