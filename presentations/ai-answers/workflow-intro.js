// Speaker-provided screenshot. The live workflow opens only on an explicit click.
const workflowLiveUrl='https://linggan-pool-code.wuweijie618.chatgpt.site/inbox/flow';
const workflowEntries=[
 {name:'灵感池',url:'https://linggan-pool-code.wuweijie618.chatgpt.site/app/aa48c564283e',icon:'<path d="M14 22a9 9 0 1 1 12 0l-1 4H15l-1-4zm2 8h8m-7 4h6M20 2V0M6 8 3 5m31 3 3-3"/>'},
 {name:'收件箱',url:'https://linggan-pool-code.wuweijie618.chatgpt.site/inbox',icon:'<path d="M5 23 10 7h20l5 16v10H5V23zm0 0h9l3 5h6l3-5h9M20 12v9m-4-4 4 4 4-4"/>'},
 {name:'个人知识库',url:'https://linggan-pool-code.wuweijie618.chatgpt.site/knowledge',icon:'<path d="M5 7h10q5 0 5 4 0-4 5-4h10v26H25q-5 0-5 4 0-4-5-4H5V7zm15 4v26M10 14h5m-5 7h5m10-7h5m-5 7h5"/>'},
 {name:'个人网站',url:'https://wuweijie007.github.io/candownload/#study',icon:'<rect x="4" y="7" width="32" height="26" rx="5"/><path d="M4 15h32M10 11h1m4 0h1m8 8h7v7m0-7L20 30"/>'}
];
function workflowIntroView(){
 return '<section class="workflow-overview"><div class="workflow-heading"><h2>我的 AI 知识飞轮</h2><a class="act workflow-live" href="'+workflowLiveUrl+'" target="_blank" rel="noopener">实时工作流 ↗</a></div><div class="workflow-entry-row" role="group" aria-label="现场演示入口">'+workflowEntries.map(e=>'<a class="workflow-entry" href="'+e.url+'" target="_blank" rel="noopener"><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+e.icon+'</svg><span>'+e.name+'</span><i aria-hidden="true">↗</i></a>').join('')+'</div><a class="workflow-screenshot" href="'+workflowLiveUrl+'" target="_blank" rel="noopener" aria-label="打开实时工作流，新标签页"><img src="assets/personal-knowledge-workflow.png" alt="主讲人提供的真实工作流截图：信息入口、AI分析与决策、知识库及灵感池分流、执行与经验回流。" width="2422" height="1201"></a><p class="workflow-caption">截图可离线查看 · 以上入口需联网</p></section>';
}
