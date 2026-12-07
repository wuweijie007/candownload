function aboutMeView(){
 const symbols=[
 '<path d="M25 22 15 32l10 10m14-20 10 10-10 10M35 17l-6 30"/>',
 '<path d="m12 22 20-11 20 11H12zm5 5v17m10-17v17m10-17v17m10-17v17M12 49h40"/><circle cx="20" cy="55" r="2"/><circle cx="32" cy="55" r="2"/><circle cx="44" cy="55" r="2"/><path d="M23 55h6m6 0h6"/>',
 '<path d="M32 11v9m0 24v9M11 32h9m24 0h9M17 17l6 6m18 18 6 6m0-30-6 6M23 41l-6 6"/><path d="m32 23 3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/>'
 ];
 const rows=[['软件工程出身',''],['银行 · 区块链 · 金融','目前从事金融相关工作'],['AI 是个人爱好','并非本职工作']];
 return '<section class="about-layout"><h2 class="about-title">关于我</h2><p class="about-subtitle">一个 AI 爱好者与实践者</p><ol class="about-identities">'+rows.map((r,i)=>'<li class="about-entry" style="--delay:'+(120+i*330)+'ms"><div class="about-symbol" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+symbols[i]+'</svg></div><span class="about-number">0'+(i+1)+'</span><h3>'+r[0]+'</h3>'+(r[1]?'<p>'+r[1]+'</p>':'')+'</li>').join('')+'</ol><p class="about-line about-entry" style="--delay:1170ms">「今天分享一些<span>真实的实践与思考</span>。」</p></section>';
}
