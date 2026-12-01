export const themeColors={pink:'#dc3476',indigo:'#5047c9',peach:'#ac4c13',green:'#397744'};
export function normalizeCardColor(value,theme='indigo'){
  if(value===undefined||value==='')return themeColors[theme]||themeColors.indigo;
  if(typeof value!=='string'||!/^#[0-9a-f]{6}$/i.test(value))throw Error('请选择有效的六位颜色');
  return value.toLowerCase();
}
export function cardPalette(value,theme){
  const accent=normalizeCardColor(value,theme),rgb=accent.slice(1).match(/../g).map(x=>parseInt(x,16));
  const mix=(target,amount)=>'#'+rgb.map(c=>Math.round(c*(1-amount)+target*amount).toString(16).padStart(2,'0')).join('');
  const linear=rgb.map(c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;});
  const luminance=linear[0]*.2126+linear[1]*.7152+linear[2]*.0722;
  return {accent,wash:mix(255,.87),outline:mix(255,.65),ink:mix(0,.64),buttonText:luminance>.179?'#172922':'#ffffff'};
}
export function applyCardPalette(node,color,theme){const p=cardPalette(color,theme);for(const [key,value] of Object.entries(p))node.style.setProperty('--card-'+key,value);return p;}
