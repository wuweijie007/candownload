// Public portfolio snapshot, verified 2026-12-03. The site currently supplies
// an independent image icon for Luodian only; other entries use name wordmarks.
const closingProjects=[
  {id:'luodian',name:'落点',description:'文件归档',icon:'assets/projects/luodian.png',theme:'archive'},
  {id:'paper-todo',name:'纸页待办',description:'待办与进展',theme:'paper'},
  {id:'family',name:'家了么',description:'家人的冰箱贴',theme:'family'},
  {id:'study',name:'夏天的错题本',description:'错题复习',theme:'study'}
];
let closingPaused=false;
function closingView(){
  const marks=closingProjects.map(p=>'<a class="closing-project-mark '+p.theme+'" href="https://wuweijie007.github.io/candownload/#'+p.id+'" target="_blank" rel="noopener" aria-label="浏览 '+p.name+'">'+
    (p.icon?'<img src="'+p.icon+'" alt="落点项目图标">':'')+
    '<span><strong>'+p.name+'</strong><small>'+p.description+'</small></span></a>').join('');
  return '<div class="closing-question">'+label('HiMine / 留一个问题，给未来的我们')+
    '<h2>当 <span class="closing-ai">AI</span> 也会创造，<br><em>人的价值在哪里？</em></h2>'+
    '<p>你不必成为设计师，<br>但你需要学会表达自己的想法。</p></div>'+
    '<section class="closing-portfolio" aria-label="HiMine 个人网站项目">'+
    '<div class="closing-project-heading"><h3>HiMine 个人作品</h3><span>把想法，做成可以使用的作品</span>'+
    '<button data-closing="pause" aria-pressed="'+closingPaused+'">'+(closingPaused?'继续滚动':'暂停滚动')+'</button></div>'+
    '<div class="closing-project-window"><div class="closing-project-track '+(closingPaused?'paused':'')+'">'+
    '<div class="closing-project-group">'+marks+'</div><div class="closing-project-group is-copy" aria-hidden="true">'+marks.replace(/<a /g,'<a tabindex="-1" ')+'</div></div></div></section>'+
    '<aside class="closing-site"><a class="closing-qr-card" href="'+url+'" target="_blank" rel="noopener" aria-label="扫码或点击访问 HiMine 个人网站">'+
    '<span class="closing-qr-kicker">从一个想法，走到一个作品</span><img src="assets/portfolio.png" alt="中央含 HiMine 标识的个人网站二维码">'+
    '<strong>扫码浏览个人作品 <i>↗</i></strong><span class="closing-qr-foot">HiMine · 独立创作</span></a>'+
    '<a class="closing-site-url" href="'+url+'" target="_blank" rel="noopener">https://wuweijie007.github.io/<wbr>candownload/#study</a></aside>';
}
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-closing="pause"]');if(!button)return;
  closingPaused=!closingPaused;
  document.querySelector('.closing-project-track')?.classList.toggle('paused',closingPaused);
  button.textContent=closingPaused?'继续滚动':'暂停滚动';
  button.setAttribute('aria-pressed',String(closingPaused));
});
