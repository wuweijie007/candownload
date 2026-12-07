const dailyProblemGroups={
 prompt:{title:'要求没说清',subtitle:'提示词与需求表达',question:'我有没有把要求说清楚？',summary:['不知道第一句怎么问','内容像套话，图片漏重点'],cases:['asking','style','image']},
 context:{title:'信息没拿全',subtitle:'资料与对话上下文',question:'AI 有没有拿到所需的信息？',summary:['文件传了，却没用上','聊了几轮，要求又丢了'],cases:['file','history']},
 output:{title:'结果没做好',subtitle:'输出质量与可靠性',question:'AI 给出的结果能不能用？',summary:['只改一点，却动了别处','回答很肯定，内容没依据'],cases:['scope','facts','image']}
};
const dailyProblemCases={
 asking:{tab:'不知道怎么问',title:'想做一份活动介绍 PPT，却不知道怎么开口。',request:'帮我做一份 PPT，好看一点。',result:'有了内容和页数，却不是自己想要的用途和风格。',causes:['用途、听众、重点没有交代，AI只能猜。','“好看”是主观标准，双方想象的画面可能不同。'],source:'提示词表达问题；不是仅靠增加字数就能解决。'},
 style:{tab:'写得像套话',title:'只想发一段通知，写出来却像一篇宣传稿。',request:'帮我写一段活动通知，正式一点。',result:'“为进一步……营造……氛围……”每次都像同一套模板。',causes:['“正式”没有说明具体口吻，也没给自己的写作示例。','模型也可能沿用模板化文风，不能只归因为用户没说清。'],source:'社区确有用户反映模板化文风；这里的通知为编排示例。'},
 file:{tab:'文件没读到',title:'PDF 已上传，回答却漏掉文件里明明有的信息。',request:'根据这份 PDF，整理报名截止时间和所需材料。',result:'AI说“文中没有提及”，自己却在第3页找到了。',causes:['文件内容可能没有正确解析、检索或传递给模型。','显示上传成功，不足以证明所需内容已被用于回答。'],source:'已有特定产品/版本的相关反馈；这不是所有平台的统一故障。'},
 history:{tab:'前文要求丢了',title:'前面说好了“每页一句话”，后面又写成大段文字。',request:'沿用刚才的要求，再补两页。',result:'内容增加了，之前确认的版式要求却没有延续。',causes:['旧约束可能没有进入当前可用上下文。','也可能信息仍在，但模型没有持续遵守；不能只凭表现判定“忘了”。'],source:'上下文与指令遵循可能共同影响结果。'},
 scope:{tab:'修改超出范围',title:'只想缩短一段话，标题和其他段落也一起变了。',request:'只把这一段缩短到100字，其他不要动。',result:'字数改好了，标题和另外两段却被重写。',causes:['修改对象或保留范围有时没有说清楚。','即使边界已经明确，模型也可能没有遵守。'],source:'GitHub有超出修改范围的用户反馈；清楚的提示词并不保证执行无误。'},
 facts:{tab:'答案没有依据',title:'让 AI 根据记录做总结，它却补出原文没有的结论。',request:'只根据这份记录总结，不要补充。',result:'总结中多了一句“大家一致认可”，原文并没有。',causes:['模型可能把推测或习惯性表述写成事实。','要求“不要编”，不等于输出已经核验。'],source:'社区有明确限定资料后仍回答错误的讨论；这里的记录为编排示例。'},
 image:{tab:'图片漏重点',title:'图片里没有红色书包，都是提示词的问题吗？'}
};
let dailyProblemOpenGroup='prompt';
function aiProblemsOverviewView(){const tags={prompt:'提示词',context:'上下文',output:'可靠性'};return '<section class="ai-problems-overview"><h2>AI 使用日常问题汇总</h2><div class="ai-problems-three">'+Object.entries(dailyProblemGroups).map(([key,g],i)=>'<section><div class="problem-category"><span class="problem-index">0'+(i+1)+'</span><span>'+tags[key]+'</span></div><h3>'+g.title+'</h3><button class="act" data-problem-example="'+key+'">看场景 ↗</button></section>').join('')+'</div><div class="problems-bottom"><p>同一问题，<em>可能跨类。</em></p><button class="act" data-problem-sources>资料依据</button></div></section>'}

function problemExample(group,selected){const g=dailyProblemGroups[group],id=selected||g.cases[0];return '<section class="daily-problem" data-group="'+group+'" data-case="'+id+'"><div class="daily-case-tabs" role="group" aria-label="日常使用场景">'+g.cases.map(k=>'<button data-daily-case="'+k+'" aria-pressed="'+(id===k)+'">'+dailyProblemCases[k].tab+'</button>').join('')+'</div><h3>'+dailyVisualTitles[id]+'</h3>'+dailyVisualGraphic(id)+'<p class="daily-visual-point">'+dailyVisualPoints[id]+'</p><div class="daily-visual-meta"><span class="daily-example-label">编排示意 · 非模型实测</span>'+(id==='image'?'<button class="daily-cross-link" data-problem-cross="'+(group==='prompt'?'output':'prompt')+'">也看「'+dailyProblemGroups[group==='prompt'?'output':'prompt'].title+'」 →</button>':'')+'</div>'+dailyVisualDetails(id)+'</section>'}
function dailyProblemSources(){const sources=[
 ['提示词表达','GitHub · prompts.chat','https://github.com/f/prompts.chat','提示词分享与学习资源，不是问题发生频次统计。'],
 ['模板化文风','GenAI Stack Exchange · Make AI stop writing like AI','https://genai.stackexchange.com/questions/2923/make-ai-stop-writing-like-ai','用户提问与社区意见，不代表所有模型或用户。'],
 ['修改范围失控','GitHub · Codex #61522','https://github.com/openai/codex/issues/61522','用户报告修改超出指定范围；不能外推所有产品。'],
 ['约束与上下文','GitHub · Codex #40646','https://github.com/openai/codex/issues/40646','用户报告长任务中的约束丢失与执行偏差，不是独立模型评测。'],
 ['限定资料仍答错','GenAI Stack Exchange · 仅依据给定信息仍回答错误','https://genai.stackexchange.com/questions/2649/why-do-llms-confidently-answer-incorrect-factual-questions-even-when-explicitly','讨论输出可靠性，不证明任何一种提示词可以消除错误。'],
 ['文件上传与读取','GitHub · Open WebUI #16839','https://github.com/open-webui/open-webui/discussions/16839','针对当时特定产品和版本的反馈，不声称当前所有平台仍存在此故障。'],
 ['生图遗漏要求','GenAI Stack Exchange · 生图忽略重要要求','https://genai.stackexchange.com/questions/21/some-of-my-important-points-being-ignored-in-text-to-image-generation-how-to-em','历史生图使用提问，用于说明问题类型，不作为当前模型能力排名。']
 ];return '<div class="pitfall-sources"><p class="pitfall-source-intro">核对：2026-12-07。三类是主讲归纳的问题定位入口，可能交叠，不是互斥的原因诊断，也不是多数用户或发生频次排名。例子由主讲编排，不是原帖逐字记录。</p>'+sources.map(s=>'<section><h4>'+s[0]+'</h4><a href="'+s[2]+'" target="_blank" rel="noopener">'+s[1]+'</a><p class="scope">'+s[3]+'</p></section>').join('')+'</div>'}
function openDailyProblem(group,id){dailyProblemOpenGroup=group;modal(dailyProblemGroups[group].title,problemExample(group,id))}
document.addEventListener('click',e=>{
 const example=e.target.closest('[data-problem-example]'),tab=e.target.closest('[data-daily-case]'),cross=e.target.closest('[data-problem-cross]');
 if(example)openDailyProblem(example.dataset.problemExample);
 if(tab){document.querySelector('#modalBody').innerHTML=problemExample(dailyProblemOpenGroup,tab.dataset.dailyCase);document.querySelector('#modalBody').scrollTop=0;document.querySelector('[data-daily-case="'+tab.dataset.dailyCase+'"]').focus({preventScroll:true})}
 if(cross)openDailyProblem(cross.dataset.problemCross,'image');
 if(e.target.closest('[data-problem-sources]'))modal('AI 使用日常问题 · 资料依据',dailyProblemSources());
});
