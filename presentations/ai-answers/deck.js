const $=s=>document.querySelector(s);
const chunks=['帮我做一份关于秋天的幼儿园课件。','为5—6岁幼儿设计一份《秋天的秘密》课件，以观察、探索、表达为教学目标，通过落叶、果实和天气变化，引导幼儿主动发现秋天。语言简短，符合儿童认知特点。','采用高品质儿童绘本的视觉风格，以秋日暖色、自然纸张质感和原创插画营造沉浸式氛围。每页只传达一个观点，用故事连接知识，避免大段文字和普通模板。','将课件制作成交互式 HTML 作品。幼儿可以点击不同树叶观察形状，拖动果实完成分类，通过动画观察季节变化。操作简单，反馈友好，不以答错惩罚幼儿。'];
const prompts=[chunks[0],chunks[1],chunks.slice(1,3).join(''),chunks.slice(1).join('')];
const rounds=['平平无奇','有了专业度','有了设计感','让课件活起来'];
const titles=['同样的 AI，不一样的答案','经验留下了，需求怎样说清楚？','平平无奇','认识秋天','有了专业度','带着问题找秋天','有了设计感','风送来一封信','树梢的小灯笼','让课件活起来','叶子的轮廓','小狐狸的果篮','同一棵树的四季','四种提示词，四种结果','六个要素','可收藏的提示词公式卡','把下一堂课带进来','现场提示词组合器','这篇文章，值得存进我的知识库吗？','知识库怎样帮我形成自己的方法？','知识库里的方法，下次怎样用、怎样改？','这场演示怎样做成？','当 AI 也会创造，人的价值在哪里？'];
const notes=["停在封面，让大家回忆最近一次请 AI 做课件时写下的第一句话。","先接住前面的知识飞轮截图与实时工作流演示：刚才看的是信息怎样收集、分析、执行并回流。转到新任务时，已有经验可以成为参照，这次想要的结果也需要说清楚。接着说：下面借用一件大家熟悉的事——请AI做一份《秋天的秘密》课件。我们保持同一主题，依次补充教学目标、视觉要求和交互要求，看看成果怎样变化。请大家先说一个希望孩子完成的动作。四轮是专门编排的演示样例，并非知识库自动生成记录或模型对照测试。","读出这个日常请求。请大家先猜一猜，收到的课件可能包含什么。","这是一页可直接讲解的季节常识。问大家，课件里哪些地方由老师讲，哪些地方留给孩子？","指出年龄、目标和材料。请听众留意下一页的动词。","让三位教师各扮演一个孩子：描轮廓、比较果实、说说秋风。可接着问“你从哪里看出来的？”","读到“每页只传达一个观点”时停一下。接下来两页只读故事，把观察的时间留给听众。","跟着狐狸的目光找叶子。请一位老师用手比出叶子的边缘。","让大家找出橙红色的柿子。翻回上一页，说说是什么把两页连成一个故事。","请一位老师上台，连续试试选叶、分果、看四季。每项都允许重新尝试。","依次选两片叶，邀请孩子用手指在空中描边，再说哪里一样、哪里不一样。","把梨拖向苹果篮，读一遍反馈。再按品种归篮。孩子也可以先点果实，再点篮子。","从夏切到秋，等一等，看树冠如何变色；再切到冬，观察哪些树枝露了出来。强调这里观察的是一棵落叶树。","四个选项都围绕《秋天的秘密》。点击缩略图换版本，再看完整提示词。它们是教学演示样例，模型、素材与多轮修改都会影响真实输出。","请听众选自己最常漏写的一项。可以先写最影响课堂的目标，再补齐其余五项。","邀请大家拍照或保存卡片。验收可以很具体，例如让另一位老师在断网时独立打开并点一次。","给大家半分钟，想想下周自己要教什么，孩子做什么能让你看见他学会了。","邀请听众各报一个条件。换掉主题或年龄，朗读变化后的句子，复制留给备课时使用。","第07页从看到文章的初步判断开始：企业真实问题与解决办法可能对我的AI落地方向有用。这是讲述组织，不冒充当时逐字心理记录。随后我人工触发助手，核对可读正文、查找转载线索并定位官方来源。正文已核对，原公众号图片未核验。目标是本次任务上下文，不自动新增个人档案。最后取回已有实践，准备深入分析。","第08页默认完整讲先定义成功这一条。右侧已有知识先流回中心；对照原文与本人实践，解释取舍，再形成三张候选卡。可切换其余四条原则，查看适用边界。企业效果为原文自述，不成为本人业绩；七步法是本人结合经历提炼的v0.1，待验证。点击原文逐字查看正式知识卡。真实经历由我审核后入库；现场逐张核对确认后才演示分类写回。过程只改变本地重演，不写线上数据。","第09页先取回已保存的七步法，点选七阶段作简短说明，原文可完整展开。随后用虚构的教师文献整理任务说明限定范围、验收设计与人工审核。指标均待记录，不填模拟成效。未来反馈以虚线流回实践经验、决策与复盘，用来补充依据和修订方法；当前仍是v0.1。最后看已入库的演讲作品卡，承接第10页把下一项需求说清楚。三页建议讲3至5分钟：07约45秒，08约130秒，09约75秒。Enter推进、B返回、P暂停、R重播、S跳步；左右键和空格翻页。","打开制作原文，对照找到听众、交付标准与验收要求。说明主讲人作出了教学和表达的选择。","最后停在这个问题：当AI也会创造，人的价值在哪里？给听众几秒钟思考，再邀请分享，不急着替他们下结论。可以从判断、经验、表达与行动继续追问。原先的结语作为轻声收束：你不必成为设计师，但你需要学会表达自己的想法。下方展示网站当前公开的四个项目；落点使用真实图标，其他三个使用项目名称字标。项目带缓慢左右往返，悬停或点击暂停滚动均可停下；减少动效时可手动横向浏览。二维码中央为HiMine字标，指向个人网站#study，已本地验证解码。"];
const methods=[['角色','请一位谁来帮忙？','你是一名大班教师。'],['任务','要做什么？','做一份《秋天的秘密》课件。'],['对象','给谁使用？','给 5—6 岁的幼儿。'],['目标','孩子能做什么？','比较两片叶子，说出一处不同。'],['风格','看起来、听起来怎样？','暖色纸感插画，每页一个短问句。'],['交付标准','拿到后怎么验收？','断网能打开，点叶子能看轮廓。']];
const options=[['年龄',['3—4 岁','4—5 岁','5—6 岁']],['主题',['秋天的秘密','雨天的小水坑','春天的花园']],['教学目标',['比较两种事物，说出一处不同','按一种特征分类，并说明理由','按顺序讲述一次观察发现']],['视觉风格',['暖色纸感绘本','水彩自然观察笔记','彩纸拼贴画']],['交互方式',['点击放大观察','拖动分类','切换画面看变化']]];
let page=0, selectedLeaf=0,season=2,comp=0, fruitPick=null, baskets=[null,null,null,null], choices=[2,0,0,0,0], reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const url='https://wuweijie007.github.io/candownload/#study';
const label=s=>'<div class="eyebrow">'+s+'</div>';
const btn=(s,action,cl='')=>'<button class="act '+cl+'" data-action="'+action+'">'+s+'</button>';
const heading=(tag,title)=>label(tag)+'<h2>'+title+'</h2>';
const pad=n=>String(n).padStart(2,'0');
const chapter=['教师工作坊','教师工作坊','第一幕','第一幕','第二幕','第二幕','第三幕','第三幕','第三幕','第四幕','第四幕','第四幕','第四幕','第五幕','第六幕','第六幕','第七幕','第七幕','个人开发','个人开发','个人开发','第八幕','结语'];
function promptPage(n){return '<div class="roundno">'+pad(n+1)+'</div>'+label('PROMPT  '+pad(n+1)+'　/　'+(n<2?'本轮提示词':'接在上一轮之后'))+'<h2>'+rounds[n]+'</h2><blockquote>'+chunks[n]+'</blockquote><div class="roundfoot">《秋天的秘密》<span>'+['指定主题','补充对象与目标','补充画面与叙事','补充操作与反馈'][n]+'</span></div>'}
function story(i){return '<div class="storyArt '+(i?'grove':'forest')+'"></div><div class="storyText">'+label('秋天的秘密　/　'+(i?'第二跨页':'第一跨页'))+'<h2>'+(i?'树梢亮起了<br>小灯笼。':'风送来<br>一封信。')+'</h2><p>'+(i?'叶子飘过果园。<br>小狐狸抬头一看——<br>橙红的柿子，藏在哪儿？':'小狐狸追着金黄的叶子。<br>这封信，像一把小扇子吗？')+'</p></div>'}
function leafPage(){return heading('森林观察室　/　点选标本','哪片叶子像你的手掌？')+'<div class="leafLab"><div class="specimen">'+leafArt(selectedLeaf)+'</div><div><div class="leafList">'+leafNames.map((v,i)=>btn(leafArt(i)+'<span>'+v+'</span>','leaf'+i,i===selectedLeaf?'on':'')).join('')+'</div><h3>'+['枫叶伸出几个尖角。','银杏叶展开一把扇子。','柳叶细细长长。'][selectedLeaf]+'</h3><p>'+['用手指沿着边缘走一圈。','找一找，扇面从哪里展开？','从叶柄到叶尖，描一条线。'][selectedLeaf]+'</p></div></div>'}
const fruitName=i=>i%2?'梨':'苹果';
function fruits(){return heading('果园工作台　/　按种类分','帮小狐狸把果实放进篮子。')+'<div class="fruitRow">'+baskets.map((b,i)=>b===null?'<button class="fruit '+(fruitPick===i?'picked':'')+'" data-fruit="'+i+'" draggable="true" aria-label="选择'+fruitName(i)+pad(i+1)+'">'+fruitArt(i)+'</button>':'<span class="emptyFruit"></span>').join('')+'</div><div class="bins">'+['苹果篮','梨篮'].map((n,i)=>'<button class="bin" data-bin="'+i+'"><strong>'+n+'</strong><span>'+baskets.map((b,j)=>b===i?fruitArt(j):'').join('')+'</span></button>').join('')+'</div><div class="feedback"><span id="fruitMsg" role="status">'+(baskets.every(b=>b!==null)?'都找到伙伴啦！你是按什么分的？':'拖动果实，或先点果实、再点篮子。')+'</span>'+btn('重新分一分','reset')+'</div>'}
function fourSeasons(){return heading('林间观察窗　/　切换季节','同一棵树，哪里变了？')+'<div class="seasonLab">'+treeArt()+'<div><div class="seasonTabs">'+['春','夏','秋','冬'].map((x,i)=>btn(x,'season'+i,season===i?'on':'')).join('')+'</div><h3 id="seasonText"></h3><p>选另一个季节，看看枝头。</p></div></div>'}
const targets=[11,13,15,18];
function compare(){return heading('教学演示样例　/　按四种要求分别编排','四种提示词，四种结果。')+'<div class="film">'+rounds.map((x,i)=>'<button class="'+(i===comp?'active':'')+'" data-action="comp'+i+'"><img src="assets/sample'+i+'.jpg" alt=""><b>'+pad(i+1)+'　'+x+'</b></button>').join('')+'</div><div class="compareText"><div>'+label('完整提示词')+'<p>'+prompts[comp]+'</p></div><div>'+btn(targets[comp]<0?'放大当前样例 ↗':'打开对应样例 ↗',targets[comp]<0?'preview'+comp:'jump'+targets[comp])+'<small>为教学对比而编排<br>未经模型对照测试</small></div></div>'}
function compose(){const v=options.map((o,i)=>o[1][choices[i]]);const materials=['落叶、果实和天气','水滴、倒影和水坑','花瓣、花苞和新叶'][choices[1]];return '你是一名幼儿园教师。请为'+v[0]+'幼儿设计《'+v[1]+'》主题课件，引导孩子观察'+materials+'，并能'+v[2]+'。采用'+v[3]+'风格，每页只提一个简短问题。加入“'+v[4]+'”活动，给每次尝试一句友好反馈。交付可离线打开的 HTML 课件，附上教师引导语，并检查每个操作能否完成。'}
function builder(){return heading('现场挑战　/　本地提示词组合器','把你的想法，拼成一句请求。')+'<div class="builder"><div>'+options.map(([s,opts],i)=>'<label>'+s+'<select data-choice="'+i+'">'+opts.map((x,j)=>'<option '+(j===choices[i]?'selected':'')+'>'+x+'</option>').join('')+'</select></label>').join('')+'</div><div class="result">'+label('实时组合　·　离线拼接')+'<p id="built">'+compose()+'</p>'+btn('复制完整提示词','copy')+' <small id="copied" role="status"></small></div></div>'}
const views=[
()=>'<img class="heroLeaf" src="assets/maple.jpg" alt="秋日红枫叶标本"><div class="cover">'+label('幼儿园教师工作坊　 /　 提示词实践')+'<h1>同样的 <em>AI</em>，<br>不一样的答案<span>。</span></h1><p>一句提示词，如何改变我们的工作成果</p><div class="byline">主讲　<b>HiMine</b></div></div>',
()=>'<div class="bridge-scene" aria-hidden="true"></div><div class="bridge-copy">'+label('从我的工作，走向一个你熟悉的任务')+'<h2>经验留下来了。<br>这次想要什么，<br><em>还得说清楚。</em></h2><p>刚才，看了我的 AI 工作流。<br>接下来，换成老师们熟悉的一份课件。</p></div><div class="bridge-task"><div><small>共同的演示任务</small><h3>《秋天的秘密》</h3></div><div><strong>同一主题 <i>→</i> 四种提示词 <i>→</i> 四种成果</strong><p>先想一想：你希望孩子在课件里做什么？</p></div></div>',
()=>promptPage(0),
()=>'<div class="traditional"><div class="school">幼儿园主题活动 · 秋天的秘密</div><h2>认识秋天</h2><div class="basicRows"><p><b>树叶</b> 有些树叶变黄、变红，慢慢落下。</p><p><b>果实</b> 苹果、梨和柿子陆续成熟了。</p><p><b>天气</b> 很多地方的天气渐渐凉起来。</p></div><div class="summary">想一想　你在幼儿园里看到了哪些变化？</div></div>',
()=>promptPage(1),
()=>heading('秋天的秘密　/　大班探究活动','带着问题找秋天')+'<div class="lesson">'+[['观察','描一描','挑两片落叶。用手指描边，哪里不一样？'],['探索','分一分','看看苹果和梨。你想怎样分？为什么？'],['表达','说一说','到门口感受秋风。说说今天穿什么合适。']].map((x,i)=>'<div><small>'+pad(i+1)+'　'+x[0]+'</small><h3>'+x[1]+'</h3><p>'+x[2]+'</p></div>').join('')+'</div>',
()=>promptPage(2),()=>story(0),()=>story(1),()=>promptPage(3),leafPage,fruits,fourSeasons,compare,
()=>heading('方法拆解　/　把备课经验写出来','写之前，问自己六个问题。')+'<div class="methods">'+methods.map(([a,b,c])=>'<div><b>'+a+'</b><span>'+b+'</span><p>'+c+'</p></div>').join('')+'</div>',
()=>'<div class="formula">'+label('HiMine　 /　 备课手记')+'<h2>我的提示词公式卡</h2><p>请你担任 <b>［角色］</b>，<br>为 <b>［对象］</b> 制作 <b>［任务］</b>，<br>让孩子能 <b>［目标］</b>。<br>采用 <b>［风格］</b>，按 <b>［交付标准］</b> 完成。</p><a class="act" href="assets/formula.png" download="HiMine-提示词公式卡.png">保存公式卡 ↓</a></div>',
()=>'<div class="challenge">'+label('现场挑战　/　30 秒思考')+'<h2>下周的活动，<br>你想教什么？</h2><p>请一位老师给出主题，再请一位补上孩子要做的事。</p></div>',
builder,wikiIntro,wikiCase,wikiStart,()=>'<div class="reveal">'+label('制作手记　/　HiMine')+'<h2>这场演示，<br>也始于一条提示词。</h2><p>主讲人提出课程构思和验收要求，<br>AI 协助设计画面、开发并检查交互。</p>'+btn('展开制作本演示的完整提示词 ↗','brief')+'</div>',
closingView
];
const classes=['home','opening task-bridge','prompt','plain','prompt','plan','prompt','book','book','prompt','lab','lab','lab','comparison','method','card','dark','compose','wiki kbv','wiki kbv','wiki kbv','dark','closing'];
titles.splice(1,0,...beginnerQuestions.map(q=>q.title));
notes.splice(1,0,...beginnerQuestions.map(q=>q.note));
chapter.splice(1,0,...beginnerQuestions.map(()=> 'AI 入门四问'));
classes.splice(1,0,'beginner','beginner','beginner beginner-dark','beginner');
views.splice(1,0,...beginnerQuestions.map((q,i)=>()=>questionView(i)));
for (const pages of [titles, notes, chapter, classes, views]) {
  pages.splice(5, 0, ...pages.splice(22, 3));
}
titles.splice(5,0,'我的 AI 知识飞轮');
notes.splice(5,0,'用主讲人提供的真实工作流截图作简短导览，不逐个讲解文件或工具：我随手收集链接、截图和想法，AI辅助提取、核实来源、结合个人上下文分析；由我决定进入知识库、事项或公开资源候选，再安排执行，项目日报和实践证据又成为下一次分析的参考。入库、安排和发布仍需要本人确认，不把截图中的待核验状态讲成已完成。点击按钮或截图在新标签页打开主讲人指定的实时工作流：https://linggan-pool-code.wuweijie618.chatgpt.site/inbox/flow 。实时页面需网络，可能需要主讲人自己的登录状态；本页仅显示本地截图，不预加载远程网站、不自动登录、不修改线上数据。网站演示结束后切回原标签页，按右键或空格进入第08页，由我的AI工作流过渡到课件任务。建议本页只讲20至30秒，然后现场打开网站。');
chapter.splice(5,0,'个人实践');
classes.splice(5,0,'wiki kbv workflow-intro');
views.splice(5,0,workflowIntroView);
// Requested order, using the previous 28-page numbering:
// 01–06, 10, 22, 15–21, 23–24, 27–28. The detailed knowledge case is omitted.
const slideOrder=[...Array.from({length:6},(_,i)=>i),9,21,...Array.from({length:7},(_,i)=>i+14),22,23,26,27];
for(const pages of [titles,notes,chapter,classes,views]){
  const previous=pages.slice();
  pages.splice(0,pages.length,...slideOrder.map(i=>previous[i]));
}
targets.forEach((previous,i)=>{targets[i]=slideOrder.indexOf(previous);});
chapter[titles.indexOf('四种提示词，四种结果')]='成果对比';
notes[titles.indexOf('四种提示词，四种结果')]='先在一页概览同一主题的四种要求与成果，切换缩略图查看完整提示词。前两阶段不再作为独立放映页，可点击放大对比缩略图；后两阶段可打开保留的绘本与交互样例。顺序讲演时，下一页直接进入设计要求，再看绘本和实际交互。四轮均为专门编排的演示样例，不是模型对照测试。';

titles.splice(5,0,'我的 AI 飞轮，是这样长出来的');
notes.splice(5,0,"我的 AI 飞轮｜原始稿七节点<br>屏幕要点与讲述按主讲人确认稿保留。<br><br>01｜当 AI 的进化速度超过人的学习速度<br>屏幕：工具迭代 · 信息过载 · 精力有限<br>讲述：从去年下半年高强度接触 AI 编程开始，我发现不断追逐新模型、新工具，并不是长久之计。<br><br>02｜寻找不变的底层机制<br>屏幕：工具会变，知识与经验可以持续积累。<br>讲述：接触自我进化知识库的概念后，我尝试搭建了第一版。虽然不够智能，但通过不断学习和实践，我逐渐找到了正确的方向。<br><br>03｜让 AI 先认识你<br>屏幕：我是谁 · 我在做什么 · 我要去哪里<br>讲述：搭建知识库时，我的第一份文档就是个人真实档案，包括个人背景、工作与生活状态、目标和未来规划。同一条信息，对不同的人有不同的价值。<br><br>04｜实践验证：让经验不再被浪费<br>屏幕：发现问题 → 经验沉淀 → 团队复用 → 反馈优化 ↻<br>讲述：一次设备交付中的流程疏漏，导致反复返工，耗费三个星期。后来将经验沉淀为标准模板，团队共同使用，并根据实际反馈不断精简，权责也更加清晰。<br><br>个人层面同样如此：过去学习过的沟通方法、解决问题的经验，都可以在遇到新问题时被重新调用。<br><br>05｜新的瓶颈：如何高效率地收集信息？<br>屏幕：降低收集成本 · 筛选价值 · 减少遗漏<br>讲述：如果还是想起来才收藏、记不起来就算了，知识库的进化速度就会受到限制。我开始开发不同的产品，在日常工作和生活中反复验证。<br><br>06｜我的 AI 飞轮<br>屏幕：采集 → 理解与筛选 → 分类与沉淀 → 实践应用 → 反馈修正 → 持续进化<br>讲述：以个人上下文为判断基础，连接真实产品，展示信息如何流动、知识如何产生、经验如何再次被使用。<br><br>07｜我真正想分享的方法<br>屏幕：工具可以迭代，能力必须积累。<br>讲述：在 AI 时代，选择什么模型、使用什么工具，并不是最重要的。重要的是建立一套属于自己的底层机制，让每一次学习、每一次实践，都能够成为下一次成长的起点。<br><br>操作补充（不属于讲述原文）：第六节点按六个环节逐步推进，分类与沉淀处由我审核后再继续演示。所有动作仅改变本地演示状态，不连接线上AI或知识库。<br>");
chapter.splice(5,0,'我的 AI 飞轮');
classes.splice(5,0,'flywheel-integrated');
views.splice(5,0,integratedFlywheelView);
targets.forEach((n,i)=>{if(n>=5)targets[i]=n+1});

// A brief personal introduction follows the cover; existing slide views are unchanged.
titles.splice(1,0,'关于我');
notes.splice(1,0,'以AI爱好者和实践者的身份作简短介绍：软件工程出身，经历涉及银行、区块链和金融，目前从事金融相关工作。AI是个人爱好，并非本职工作。最后落到：今天分享一些真实的实践与思考。不补充公司、职务、年份或专家头衔。三个身份符号依次柔和入场，减弱动效时直接完整呈现；可以随时正常翻页。');
chapter.splice(1,0,'关于我');
classes.splice(1,0,'beginner about-me');
views.splice(1,0,aboutMeView);
targets.forEach((n,i)=>{if(n>=1)targets[i]=n+1});

// Insert the evolution overview after the current personal introduction.
titles.splice(2,0,'AI 的进化：从工具到团队');
notes.splice(2,0,"上半部分按主讲分段讲能力演进，阶段交叠，非技术诞生年份。个人智能体更懂你，智能体编排更会协作。产品代表已存在，未来6—12个月为趋势展望，不是产品发布日期承诺。下半部分用同一App研发任务对比：过去人逐项提问、AI生成代码、人整合调试；今天人提出需求、AI开发与测试、人验收；未来人确定目标、个人智能体统筹、需求分析/界面设计/开发/测试智能体分工、人验收。专业任务部分并行，实际开发仍有依赖、集成和验证，动画不表达真实耗时或效率倍数。约15秒依次点亮；可暂停、重播、完整显示，方向键照常翻页。全球减弱动效时立即完整呈现。结语：从使用AI，到管理一支AI团队。产品与技术来源见本页依据及随包说明，全部图标已本地化。");
chapter.splice(2,0,'AI 的进化');
classes.splice(2,0,'beginner ai-evolution');
views.splice(2,0,aiEvolutionView);
targets.forEach((n,i)=>{if(n>=2)targets[i]=n+1});

// Merge the current pages 05–07 into a single overview, preserving examples in dialogs.
titles.splice(4,3,'AI 使用日常问题汇总');
notes.splice(4,3,"AI使用日常问题汇总，按三个定位入口讲解，不再按单个毛病逐项罗列。第一类“要求没说清”：提示词与需求表达，包含不会开口、模板化文风、生图重点遗漏。第二类“信息没拿全”：资料与对话上下文，包含上传文件却没读到、前文约束未延续。第三类“结果没做好”：输出质量与可靠性，包含修改超出范围、无依据补充与生图细节执行失败。点击对应类别，切换具体场景；每个场景只讲怎样使用、碰到什么情况、有哪些可能原因，不作现场故障诊断。生图案例同时放在第一和第三类：都没出现红色书包，但可能是根本没在提示词里写，也可能是明确要求仍遗漏；可跨类跳转保持同一例子。重点：同一个问题可能涉及多个环节，不能把所有失败归因于用户不会写提示词。场景均由主讲编排，不是真实用户原话、模型输出或测试结果。不使用儿童真实资料。资料依据来自GitHub项目、用户反馈和公开问答社区，反馈有特定产品与版本边界，不作为多数用户或频次排名。原文需点击才联网，示例与归纳可离线查看。讲完进入我的AI飞轮：个人上下文、经验与反馈为什么需要积累。");
chapter.splice(4,3,'AI 使用中的问题');
classes.splice(4,3,'beginner ai-problems-merged');
views.splice(4,3,aiProblemsOverviewView);
targets.forEach((n,i)=>{if(n>=7)targets[i]=n-2;else if(n>=4)targets[i]=4});

// Move the former main slides10–16 to an on-demand work library, including seasons.
configureWorkReview(titles.slice(9,16).map((title,i)=>({title,className:classes[9+i],note:notes[9+i],view:views[9+i]})));
for(const pages of [titles,notes,chapter,classes,views])pages.splice(9,7);
titles[8]='同一个任务，两种表达';
notes[8]="将原02有了专业度、03有了设计感、04让课件活起来合并为完整表达，与01基础请求同屏对比。完整表达保留原prompts[3]内容：教学对象和目标、绘本风格、HTML交互全部合并，未改写或丢弃。主画面不铺长提示词，点击完整提示词展开。两边均可查阅对应作品，全部作品入口包含原教学组织、原第10–16页的设计要求/两页绘本/交互要求/叶子观察/果实分类/四季变化。它们只在作品查阅中出现，不占主线页码，也不进入主目录。作品中点击、拖动、季节切换都保留；左右键在作品间切换，Esc或返回演示退出。下一页直接进入六个要素。所有成果为同主题编排样例，不是真实模型输出对照或知识库自动生成记录。";
classes[8]='comparison work-comparison';
views[8]=workComparisonView;
notes[7]='刚才看了我的AI工作流。接下来换成老师熟悉的一份《秋天的秘密》课件，对比一句基础请求与完整表达。完整表达合并教学、设计和交互要求；作品按需查阅，不再逐页放映。两种成果都是编排示例，不是模型对照测试。';
targets.forEach((n,i)=>{targets[i]=n>=16?n-7:n>=9?-1:n});

function resize(){let scale=Math.min(innerWidth/1600,innerHeight/900);$('#stage').style.transform='translate(-50%,-50%) scale('+scale+')'}
function paint(){if(workReviewState){workReviewPaint();return}const s=$('#slide');s.className=classes[page];s.innerHTML=views[page]();if(titles[page]==='风送来一封信')s.insertAdjacentHTML('beforeend','<span class="falling">'+leafArt(1)+'</span>');$('#num').textContent=pad(page+1);$('#total').textContent=pad(views.length);$('#chapter').textContent=chapter[page]+(classes[page].includes('beginner')||classes[page].includes('fws-slide')?'':classes[page].includes('wiki')?'　/　我的个人知识库':'　/　秋天的秘密');$('#meter').style.setProperty('--progress',((page+1)/views.length*100)+'%');$('#prev').disabled=page===0;$('#next').disabled=page===views.length-1;if(views[page]===fourSeasons)updateSeason();wikiDidPaint();flywheelMounted();evolutionMounted()}
function go(i){if(workReviewState){workReviewGo(i>page?1:-1);return}kbView.card=null;kbView.category=null;kbView.proof=null;kbView.details=false;page=Math.max(0,Math.min(views.length-1,i));document.activeElement?.blur();paint()}
function modal(t,html){$('#modalTitle').textContent=t;$('#modalBody').innerHTML=html;$('dialog').showModal();$('#modalBody').scrollTop=0}
function updateSeason(){const el=$('#tree');el.dataset.season=season;$('#seasonText').textContent=['春天，嫩叶冒出来。','夏天，绿叶挤满枝头。','秋天，叶子慢慢变黄。','冬天，光秃秃的树枝露出来了。'][season];$('.seasonTabs').querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===season))}
function sortFruit(bin){if(fruitPick===null){$('#fruitMsg').textContent='先挑一个果实吧。';return}if(fruitPick%2!==bin){$('#fruitMsg').textContent='摸摸它的形状，再看看另一个篮子。';return}let name=fruitName(fruitPick);baskets[fruitPick]=bin;fruitPick=null;paint();if(!baskets.every(b=>b!==null))$('#fruitMsg').textContent=name+'找到伙伴了！再挑一个吧。'}
async function copyPrompt(){const value=compose();try{if(!navigator.clipboard)throw 0;await navigator.clipboard.writeText(value)}catch{let ta=document.createElement('textarea');ta.value=value;document.body.append(ta);ta.select();let ok=document.execCommand('copy');ta.remove();if(!ok){modal('选中文字后复制','<textarea id="manual"></textarea>');$('#manual').value=value;$('#manual').select();return}}if($('#copied'))$('#copied').textContent='已复制'}
function motion(){document.body.classList.toggle('reduced',reduced);$('#motion').textContent=reduced?'动效：减弱':'动效：开启';flywheelFrameSync()}
$('#motion').onclick=()=>{reduced=!reduced;motion()};$('#prev').onclick=()=>go(page-1);$('#next').onclick=()=>go(page+1);$('#full').onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{modal('全屏播放','可使用浏览器全屏快捷键 F11。')}};document.onfullscreenchange=()=>$('#full').textContent=document.fullscreenElement?'退出全屏':'全屏';
$('#directory').onclick=()=>modal('页面导航','<div class="directory">'+titles.map((t,i)=>btn(pad(i+1)+'　'+t,'jump'+i,page===i?'on':'')).join('')+'</div>');$('#notes').onclick=()=>modal('演讲者备注　/　'+pad(page+1),'<p>'+notes[page]+'</p>');$('#close').onclick=()=>$('dialog').close();
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.fruit!==undefined){fruitPick=+b.dataset.fruit;paint();$('#fruitMsg').textContent='选中了'+fruitName(fruitPick)+'，再点一个篮子。'}if(b.dataset.bin!==undefined)sortFruit(+b.dataset.bin);let a=b.dataset.action;if(!a)return;let i=Number(a.match(/\d+$/)?.[0]);if(a.startsWith('jump')){if($('dialog').open)$('dialog').close();go(i)}else if(a.startsWith('leaf')){selectedLeaf=i;paint()}else if(a.startsWith('season')){season=i;updateSeason()}else if(a.startsWith('comp')){comp=i;paint()}else if(a.startsWith('preview')){modal(rounds[i]+' · 演示样例','<img class="sample-preview" src="assets/sample'+i+'.jpg" alt="'+rounds[i]+'演示样例">')}else if(a==='reset'){baskets.fill(null);fruitPick=null;paint()}else if(a==='copy')copyPrompt();else if(a==='brief'){modal('制作本演示的完整提示词','<pre></pre>');$('pre').textContent=originalBrief+'\n\n【后续补充】\n我希望把卡帕西的个人知识库也介绍一下，重点将如何实现自我进化，并有案例演示进化路线'}});
document.addEventListener('dragstart',e=>{let f=e.target.closest('[data-fruit]');if(f){fruitPick=+f.dataset.fruit;e.dataTransfer.setData('text/plain',String(fruitPick));f.classList.add('picked')}});document.addEventListener('dragover',e=>{if(e.target.closest('[data-bin]'))e.preventDefault()});document.addEventListener('drop',e=>{let b=e.target.closest('[data-bin]');if(b){e.preventDefault();sortFruit(+b.dataset.bin)}});
document.addEventListener('change',e=>{if(e.target.matches('select')){choices[+e.target.dataset.choice]=e.target.selectedIndex;$('#built').textContent=compose();$('#copied').textContent=''}});
document.addEventListener('keydown',e=>{if($('dialog').open||e.target.matches('select,input,textarea')||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'||(e.code==='Space'&&!e.target.closest('button,a'))){e.preventDefault();go(page+(e.key==='ArrowLeft'?-1:1))}else if(e.key.toLowerCase()==='n')$('#notes').click();else if(e.key.toLowerCase()==='f')$('#full').click();else if(e.key.toLowerCase()==='g')$('#directory').click()});onresize=resize;resize();motion();paint();
