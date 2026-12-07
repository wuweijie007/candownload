// Hand-drawn silhouettes used by the interactive observation activities.
const leafNames = ['枫叶','银杏叶','柳叶'];
const leafPaths = [
'M99 162 76 147 49 150 53 132 19 111 34 102 21 78 53 86 47 50 66 64 81 29 93 53 102 6 115 42 129 29 125 72 157 45 148 78 179 67 165 99 187 98 165 120 142 132 147 145 116 147Z',
'M99 162 Q63 119 14 95 Q4 72 23 56 Q37 32 52 40 Q70 19 92 33 L100 57 L109 32 Q132 17 146 36 Q166 32 179 56 Q198 70 186 91 Q136 116 99 162Z',
'M98 164 Q44 109 135 11 Q146 85 98 164Z'];
const palette=['#b84b26','#d29a22','#68834e'];
function leafArt(i){const veins=[[[32,91],[59,65],[84,44],[104,18],[150,64],[173,92],[160,119],[52,140]],[[19,77],[35,55],[58,44],[80,38],[119,36],[145,44],[166,55],[183,77]],[[91,120],[100,88],[117,61],[131,26]]][i];return '<svg aria-hidden="true" viewBox="0 0 200 200"><path fill="'+palette[i]+'" d="'+leafPaths[i]+'"/><g fill="none" stroke="#f9d89c" stroke-width="1.8">'+veins.map(([x,y])=>'<path d="M99 160 Q'+((99+x)/2+3)+' '+((160+y)/2-6)+' '+x+' '+y+'"/>').join('')+'</g><path d="M100 156 Q100 179 88 191" fill="none" stroke="#69472e" stroke-width="4"/></svg>'}
function fruitArt(i){let pear=i%2===1;return '<svg aria-hidden="true" viewBox="0 0 120 120"><path d="'+(pear?'M58 28 Q44 29 43 48 C42 66 18 71 23 92 Q31 117 63 111 Q97 112 99 88 Q97 70 80 53 Q77 26 58 28Z':'M59 44 C24 26 7 58 19 84 Q31 118 59 108 Q83 119 101 88 C118 53 94 28 59 44Z')+'" fill="'+(pear?'#d9b649':'#c55335')+'"/><path d="M60 '+(pear?30:45)+' Q58 26 67 12" fill="none" stroke="#654731" stroke-width="5"/><path d="M63 26 Q73 6 96 15 Q86 33 63 26" fill="#536c43"/><g fill="#fff3c2" opacity=".65"><ellipse cx="38" cy="70" rx="3" ry="7" transform="rotate(25 38 70)"/><circle cx="33" cy="83" r="2"/></g></svg>'}
function treeArt(){
  let clusters='';
  for(let i=0;i<130;i++){
    const angle=i*2.39996,r=151*Math.sqrt(i/130);
    const x=258+Math.cos(angle)*r*1.23,y=159+Math.sin(angle)*r*.72;
    const points=Array.from({length:27},(_,j)=>{
      const theta=j*Math.PI*2/27, size=17+5*Math.sin(i*4+j*7)+4*Math.cos(j*2);
      return (x+Math.cos(theta)*size*1.2).toFixed(1)+','+(y+Math.sin(theta)*size).toFixed(1);
    }).join(' ');
    clusters+='<polygon class="crown c'+i%3+'" points="'+points+'"/>';
  }
  return '<svg id="tree" viewBox="0 0 520 390" role="img" aria-label="同一棵落叶树的四季"><ellipse cx="258" cy="367" rx="180" ry="9" fill="#c7b68d"/><g fill="none" stroke="#645039" stroke-linecap="round"><path stroke-width="12" d="M251 297Q229 203 170 154M250 286Q279 199 347 147M252 252Q258 153 236 95"/><path stroke-width="5" d="M213 209Q163 195 123 161M181 167L169 119M280 218Q333 209 371 179M330 160L336 111M245 160L208 119M254 178L281 116M148 179L133 148M197 190L187 139M353 192L379 151M227 141L197 133M267 151L284 137"/></g><path fill="#624530" d="M222 364Q252 322 236 235L203 185 242 216 250 163 260 222 309 177 269 238Q250 319 282 364Z"/>'+clusters+'</svg>'
}