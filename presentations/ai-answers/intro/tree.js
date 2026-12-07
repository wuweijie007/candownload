/* Local Three.js scene. All particle attributes are prepared once. */
function makeTreeScene(host, lowMotion) {
  let seed=481516;
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const tau=2*Math.PI, count=15500, pos=[], colors=[], sizes=[], seeds=[], targets=[];
  const paper=document.createElement('canvas'); paper.width=1400;paper.height=320;
  const ink=paper.getContext('2d');
  ink.fillStyle='white';ink.textAlign='center';ink.textBaseline='middle';
  ink.font='bold 110px "Microsoft YaHei",sans-serif';
  ink.fillText('同样的 AI，',700,90);ink.fillText('不一样的答案',700,222);
  const rgba=ink.getImageData(0,0,1400,320).data, letters=[];
  for(let y=0;y<320;y+=2)for(let x=0;x<1400;x+=2)if(rgba[(y*1400+x)*4+3]>128)letters.push([x,y]);
  const put=(x,y,z,gold,sz,bright)=>{
    pos.push(x,y,z);const q=bright*(.7+random()*.3);
    colors.push(q*(gold?1:.14),q*(gold?.72:.83),q*(gold?.30:.51));
    sizes.push(sz);seeds.push(random()*tau);
    const t=letters[Math.floor(random()*letters.length)];
    targets.push((t[0]-700)/84,(160-t[1])/84,(random()-.5)*.04);
  };
  // Needle sprays follow individual curved boughs, staggered around eleven whorls.
  for(let i=0;i<count;i++){
    const layer=Math.floor(random()*11),h=layer/11,branch=Math.floor(random()*19);
    const angle=branch*tau/19+layer*2.39996;
    const length=2.38*Math.pow(1-h,.8),u=Math.sqrt(random()),w=(random()-.5)*(1-u*.72);
    const r=length*u, a=angle+w*.48+.10*u;
    const y=-1.86+h*4.48+.30*(1-u)-.28*Math.sin(Math.PI*u)+.16*u*u+(random()-.5)*.18*(1-h*.7);
    put(r*Math.cos(a),y,r*Math.sin(a),random()<.09,1.4+random()*2.4,.46+random()*.55);
  }
  for(let i=0;i<2800;i++){
    const h=random(),a=h*tau*3.6+.4+(random()-.5)*.13,r=(1-h)*2.38+.09+random()*.10;
    put(Math.cos(a)*r,-1.95+4.78*h,Math.sin(a)*r,true,1.4+random()*3.1,.84);
  }
  for(let i=0;i<1200;i++){const a=random()*tau,h=random(),r=(.06+.12*(1-h))*Math.sqrt(random());
    put(Math.cos(a)*r,-2.47+5.24*h,Math.sin(a)*r,true,1.2+random()*2,.65);}
  for(let i=0;i<1350;i++){const a=random()*tau,r=.22+random()*2.85;
    put(Math.cos(a)*r,-2.48+random()*.05,Math.sin(a)*r,random()<.65,1+random()*2,.38*(1-r/4));}
  const N=sizes.length, heartTargets=[];
  // Bring only the gold particles forward, leaving the green boughs behind.
  for(let i=0;i<N;i++){
    const a=random()*tau, r=.80+.20*Math.sqrt(random());
    const outline=13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a);
    heartTargets.push(1.32*r*Math.pow(Math.sin(a),3), .6+.077*r*outline,2.15+.15*Math.sin(2*a)+.10*random());
  }
  let renderer;
  try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:false,powerPreference:'high-performance'});}catch{}
  let scene,camera,geometry,material,canvas,ctx,quality=1;
  if(renderer){
    scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(39,16/9,.1,50);
    camera.position.set(0,.36,9.4);camera.lookAt(0,.12,0);
    geometry=new THREE.BufferGeometry();
    for(const [key,array,n] of [['position',pos,3],['color',colors,3],['destination',targets,3],['heartDest',heartTargets,3],['radius',sizes,1],['phase',seeds,1]])
      geometry.setAttribute(key,new THREE.Float32BufferAttribute(array,n));
    material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      uniforms:Object.fromEntries(['time','yaw','spread','morph','offset','scale','heart'].map(k=>[k,{value:0}])),
      vertexShader:`attribute vec3 color,destination,heartDest;attribute float radius,phase;
        uniform float time,yaw,spread,morph,offset,scale,heart; varying vec3 tint;
        void main(){vec3 p=position;float a=yaw+.13*spread*sin(phase+time*.35);
        p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;
        p.xz*=1.+.64*spread;p.y+=spread*.29*sin(phase+time*.32);
        p+=.026*vec3(sin(time*.55+phase),cos(time*.48+phase),sin(phase+time*.35));
        p=mix(p,heartDest,heart*step(.34,color.r));p.x+=offset;p=mix(p,destination,morph);p.y+=sin(3.14159*morph)*.23*sin(phase);
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((radius+.7)*scale*10./(-mv.z),1.,12.);
        tint=mix(color,vec3(.94,.86,.59),morph*.87)*clamp(1.1-( -mv.z-8.)*.10,.55,1.3);}`,
      fragmentShader:`varying vec3 tint;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;
        float glow=exp(-4.*d*d);gl_FragColor=vec4(tint,glow*.84);}`});
    scene.add(new THREE.Points(geometry,material));canvas=renderer.domElement;
  }else{canvas=document.createElement('canvas');ctx=canvas.getContext('2d');}
  host.prepend(canvas);canvas.className='treeCanvas';
  function resize(){let width=Math.min(host.clientWidth*devicePixelRatio,1536)*quality,height=width*9/16;
    if(renderer){renderer.setSize(width,height,false);material.uniforms.scale.value=height/860;}else{canvas.width=width;canvas.height=height;}}
  resize();addEventListener('resize',resize);
  function draw(time,yaw,spread,morph,offset,heart){
    if(renderer){for(const [k,v] of Object.entries({time,yaw,spread,morph,offset,heart}))material.uniforms[k].value=v;
      renderer.render(scene,camera);return;}
    const W=canvas.width,H=canvas.height;ctx.clearRect(0,0,W,H);
    const c=Math.cos(yaw),s=Math.sin(yaw);
    for(let i=0;i<N;i+=3){const j=i*3,h=colors[j]>.34?heart:0,z=((pos[j]*s+pos[j+2]*c)*(1-h)+heartTargets[j+2]*h)*(1-morph);
      const x=((pos[j]*c-pos[j+2]*s)*(1+.64*spread)*(1-h)+heartTargets[j]*h+offset)*(1-morph)+targets[j]*morph;
      const y=((pos[j+1]+spread*.29*Math.sin(seeds[i]+time*.32))*(1-h)+heartTargets[j+1]*h)*(1-morph)+targets[j+1]*morph;
      const k=H*1.38/(9.4-z);ctx.fillStyle=morph>.65||colors[j]>.35?'#e2bd71':'#54b786';
      ctx.globalAlpha=.65;ctx.fillRect(W/2+x*k,H/2-y*k,Math.max(1,sizes[i]*H/1000),Math.max(1,sizes[i]*H/1000));}
  }
  return {draw,cheaper(){if(quality>.61){quality*=.80;resize();}},dispose(){removeEventListener('resize',resize);geometry?.dispose();material?.dispose();renderer?.dispose();renderer?.forceContextLoss();canvas.remove();},engine:renderer?'WebGL':'Canvas 2D'};
}
