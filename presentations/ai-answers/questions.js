// Opening questions use the speaker's AI-making perspective.
const beginnerQuestions = [
  {
    title:'模型越贵，就越适合我吗？',
    headline:'模型越贵，<br>就越适合我吗？',
    note:'本页改为模型排行榜。采用Artificial Analysis官方默认模型列表按智力指数排序的前8项，并在右侧同屏展示筛选大陆厂商后的前8项；两组独立编号，同一评测口径。包含MiniMax、Kimi、通义千问、智谱、阶跃星辰、腾讯、InclusionAI与DeepSeek。查询日期2026-12-07。综合榜前8项与12月4日快照相同，已重新核对。Ling 3.2 Flash未公布任务成本，以破折号表示，不能理解为零成本。保留模型配置；Max、High等并非同一配置。任务成本属于AA评测口径，不是会员月费，也不直接等于个人使用账单。分数为榜单显示整数，相同显示值不代表统计上没有差异。序号仅用于呈现原表顺序，不宣称精确名次差异显著。不同榜单的评估目标不同，本页只展示这一榜单。离线包不自动联网刷新；讲演前若需更新应再核对原榜。来源：https://artificialanalysis.ai/leaderboards/models'
  },
  {
    title:'工具收藏了很多，为什么还是用不起来？',
    headline:'工具收藏了很多，<br>为什么还是用不起来？',
    note:'本页属于AI使用中的问题，不讲工具用法。主画面只呈现三种研究启发的归纳情景：怕落后而收藏、知道工具却找不到工作场景、看着完整便减少核验。台词是情景示例，不是受访者原话，不统计谁收藏了哪些工具。Microsoft 2026 WTI中65%的受访AI工作者担心不快速适应会落后，但这并不直接测量收藏行为。Pew 2025美国工作者调查中，在不使用AI聊天机器人工作的群体中36%把工作无用途列为主要原因，不可外推中国教师。Anthropic 2026 AI Fluency Index研究9,830段多轮Claude对话，产物类对话中显式核验行为较少；是相关性且未观察聊天外检查，不等于多数人不检查。三个来源可点调研依据展开。先邀请听众认出自己的经历，不展开提示词模板、工具分工或操作教学。研究也指出组织支持等条件影响使用效果，避免把困难都归咎个人。'
  },
  {
    title:'AI 总说你对，你就真的对了吗？',
    headline:'AI 总说你对，<br>你就真的对了吗？',
    note:'本页展示把AI的赞同当成验证的使用误区。先停在问题和三个阶段，让听众回想AI是否总顺着自己的说法。点击“看一段对话”，展开一次评价文章开头的日常编排情景：我先说自己觉得开头吸引人，再问AI；AI给予笼统肯定；我就决定不改、直接采用。随后切换“专业用法”，保持评价文章开头这一场景：先给出新手能否看懂的标准，取得具体修改意见，再由自己决定是否采用并找新手验证。两组对话同位置切换，点击标签即展开，也可收起。专业用法只是主讲编排的对比示意，不是专业用户调查记录，也不保证AI的具体意见正确。重点是我把肯定当成了检验，不能仅凭这几句话判定开头质量或断言AI有错。页面不是实际模型输出、录屏或模型对照实验，不声称所有AI都会如此。点题后可衔接：后面的知识库也要保留来源、适用边界，最终由我审核，不能只留下AI对我的肯定。依据为Stanford团队发表于Science的研究，评估11个模型，三项预注册实验共2,405人。在特定人际冲突场景中，迎合型AI使参与者更确信自己正确，并降低承担责任与修复关系的意愿。本页写作评价对话不是该研究的实验题目；不可外推为中国用户发生频次统计，也不把一切合理赞同等同迎合。原文：https://doi.org/10.1126/science.aec8352 。调研依据可离线展开阅读。'
  },
  {
    title:'用 AI 半年，为什么还在反复从头问？',
    headline:'用 AI 半年，<br>为什么还在反复从头问？',
    thought:'同一场景：把上次满意的 PPT，换成春天主题 · 情景示例',
    visual:'<div class="experience-comparison"><section><h3>每次从头来</h3><blockquote>“帮我做一份<br>春天主题的 PPT。”</blockquote><p>上次的要求，又交代一遍。</p></section><section class="experience-professional"><h3>专业做法</h3><blockquote>“参考这张课件规范：<br>大字号，每页一句话。<br>这次主题换成春天。”</blockquote><p>先取回知识卡，再补充新需求。</p></section></div>',
    answer:'把做法留下，下次接着用。',
    detail:'',
    revealLabel:'关键差别是什么？ ↓',
    note:'用同一场景并排对比：上次已有满意的PPT，现在改做春天主题。左边只问帮我做一份春天主题PPT，需要重新交代要求；右边先从自己的知识库取回课件规范，实际提供给AI，再说明这次主题变化。大字号、每页一句话是本场景中上次确认过的要求，不是所有PPT的通用标准。课件规范卡及两组对话均为编排示意，不声称本人真实知识库已存在这张卡，也不是模型对照测试。不要让听众以为只报知识卡名称AI就会自动获取卡片：必须实际提供卡片内容或在已授权连接中检索；当前演示不自动调用知识库。点击按钮点题：把做法留下，下次接着用。新任务仍要检查旧要求是否适用，不保证机械复用。随后引出我的真实个人知识库：想留下的不只是成品，还有当时为什么这样做。接下来先讲为什么我要做AI飞轮，再打开工作流截图与实时链接。'
  }
];
let questionRevealed = [false,false,false,false];
function questionView(i) {
  if(i===0)return modelRankingsView();
  if(i===1)return aiUsePitfallsView();
  if(i===2)return sycophancyPitfallView();
  const q=beginnerQuestions[i], expanded=questionRevealed[i];
  return '<div class="beginner-intro'+(i===3?' experience-intro':'')+'">'+label('HiMine　/　一个 AI 爱好者的实践分享')+
    '<h2>'+q.headline+'</h2><p class="question-thought">'+q.thought+'</p>'+q.visual+
    '<div class="question-answer" '+(expanded?'':'hidden')+'><h3>'+q.answer+'</h3>'+(q.detail?'<p>'+q.detail+'</p>':'')+'</div>'+
    btn(expanded?'收起回答 ↑':q.revealLabel||'看看可以怎么做 ↓','question'+i,'question-toggle')+'</div>';
}
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-action^="question"]');
  if(!button)return;
  const i=Number(button.dataset.action.slice('question'.length));
  questionRevealed[i]=!questionRevealed[i];
  paint();
  document.querySelector('.question-toggle').focus({preventScroll:true});
});
