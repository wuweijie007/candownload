// Official default model table read 2026-12-07. No live fetch in the deck.
const modelRankingSnapshot={
 checked:'2026-12-07',source:'https://artificialanalysis.ai/leaderboards/models',
 title:'Artificial Analysis Intelligence Index',
 rows:[
  {name:'Claude Fable 5.2',maker:'Anthropic',configuration:'Max · 默认回退',score:65,cost:'26.54'},
  {name:'GPT-6.2 Astra',maker:'OpenAI',configuration:'Max',score:62,cost:'4.00'},
  {name:'Gemini 4 Neon',maker:'Google',configuration:'Xhigh',score:62,cost:'6.44'},
  {name:'Gemini 4 Carbon',maker:'Google',configuration:'High',score:60,cost:'7.76'},
  {name:'Claude Opus 5.5',maker:'Anthropic',configuration:'Max · 默认回退',score:59,cost:'10.04'},
  {name:'GPT-6.2 Sol',maker:'OpenAI',configuration:'Max',score:57,cost:'1.01'},
  {name:'Claude Sonnet 5.5',maker:'Anthropic',configuration:'Max · 默认回退',score:55,cost:'10.02'},
  {name:'Gemini 4 Hydrogen',maker:'Google',configuration:'Xhigh',score:54,cost:'3.16'}
 ],
 mainland:[
  {name:'MiniMax-M4',maker:'MiniMax',configuration:'原榜默认',score:47,cost:'1.74'},
  {name:'Kimi K3.1 Pro',maker:'月之暗面',configuration:'原榜默认',score:47,cost:'3.68'},
  {name:'Qwen4 Max',maker:'阿里巴巴 · 通义千问',configuration:'原榜默认',score:43,cost:'3.27'},
  {name:'GLM-5.4',maker:'智谱',configuration:'Max',score:42,cost:'5.08'},
  {name:'Step 5',maker:'阶跃星辰',configuration:'原榜默认',score:40,cost:'1.48'},
  {name:'Tencent Hy4',maker:'腾讯',configuration:'原榜默认',score:35,cost:'1.03'},
  {name:'Ling 3.2 Flash',maker:'InclusionAI',configuration:'原榜默认',score:33,cost:'—'},
  {name:'DeepSeek V4.1 Flash',maker:'深度求索',configuration:'1017 · Max',score:32,cost:'0.60'}
 ]
};
function rankingPanel(title,rows,group){
 return '<section class="ranking-panel '+group+'" aria-label="'+title+'"><h3>'+title+'</h3><table class="ranking-table"><caption>'+ (group==='mainland'?'按同一原榜筛选大陆厂商，再按指数排序':'原榜默认模型列表，按指数排序')+'</caption><thead><tr><th scope="col">序</th><th scope="col">模型 / 配置</th><th scope="col">指数</th><th scope="col">成本 $</th></tr></thead><tbody>'+
 rows.map((r,i)=>'<tr><td class="ranking-position">'+String(i+1).padStart(2,'0')+'</td><th scope="row">'+r.name+'<small>'+r.maker+' · '+r.configuration+'</small></th><td class="ranking-score">'+r.score+'</td><td class="ranking-cost">'+r.cost+'</td></tr>').join('')+'</tbody></table></section>';
}
function modelRankingsView(){
 const d=modelRankingSnapshot;
 return '<section class="model-ranking">'+label('HiMine / 一个 AI 爱好者的实践分享')+
 '<div class="ranking-heading"><h2>模型越贵，<br>就越适合我吗？</h2><div><span>最新模型排名</span><h3>同一榜单 · 两组排名</h3><p>查询 '+d.checked+' · 离线快照</p></div></div>'+
 '<div class="ranking-panels">'+rankingPanel('综合榜 · 前 8 项',d.rows,'global')+rankingPanel('大陆厂商 · 前 8 项',d.mainland,'mainland')+'</div>'+
 '<div class="ranking-source"><div><p>均采用 AA 智力指数；右栏为大陆厂商筛选结果，组内序号独立。</p><small>成本为 AA 评测每项任务的美元成本，非会员月费；分数为原榜显示整数。</small></div><a href="'+d.source+'" target="_blank" rel="noopener">来源：Artificial Analysis</a></div></section>';
}
