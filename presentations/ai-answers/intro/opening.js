(()=>{
 const root=document.querySelector('#opening'), frame=root.querySelector('.cinema'), panel=root.querySelector('.treeMenu'), note=root.querySelector('.treeStatus'), stage=document.querySelector('#stage');
 const readout=root.querySelector('.gestureReadout');
 const guide=root.querySelector('.handGuide'), map=guide.querySelector('.handMap');
 const positionText=guide.querySelector('.handPosition'), depthText=guide.querySelector('.handDepth');
 let point=null, depthBand='ok';
 function clearPosition(){guide.hidden=true;point=null;depthBand='ok';}
 function showPosition(x,y,size,aspect){
   if(!point)point={x,y,size};
   else{point.x+=(x-point.x)*.48;point.y+=(y-point.y)*.48;point.size+=(size-point.size)*.36;}
   map.style.setProperty('--x',Math.min(100,Math.max(0,point.x*100))+'%');
   map.style.setProperty('--y',Math.min(100,Math.max(0,point.y*100))+'%');
   map.style.setProperty('--aspect',aspect);
   const horizontal=point.x<.30?'左':point.x>.70?'右':'';
   const vertical=point.y<.30?'上':point.y>.70?'下':'';
   const opposite={左:'右',右:'左',上:'下',下:'上','':''};
   const move=opposite[horizontal]+opposite[vertical];
   const position=move?'手在'+horizontal+vertical+'方 · 请向'+move+'移':'手在画面中央';
   if(point.size<(depthBand==='far'?.16:.14))depthBand='far';
   else if(point.size>(depthBand==='near'?.34:.37))depthBand='near';
   else depthBand='ok';
   const depth={far:'距镜头偏远 · 请靠近一点',near:'距镜头偏近 · 请退远一点',ok:'距镜头远近合适'}[depthBand];
   if(positionText.textContent!==position)positionText.textContent=position;
   if(depthText.textContent!==depth)depthText.textContent=depth;
   guide.hidden=false;
 }
 const gestureNames={scissors:'剪刀手',open:'张掌',fist:'握拳',heart:'单手指尖比心',left:'向左挥手',right:'向右挥手'};
 const effects={scissors:'粒子正在汇成演讲标题',open:'树冠正在舒展',fist:'粒子正在聚拢',heart:'金色粒子汇成爱心',left:'树冠向左旋转',right:'树冠向右旋转'};
 function showRecognition(kind,gesture){
   if(kind==='searching'||kind==='offline')clearPosition();
   const key=kind+'-'+(gesture||'');
   if(readout.dataset.state===key)return;
   const messages={
     searching:['未检测到手','请将一只手完整放入镜头，露出手指和手腕。'],
     unknown:['已看到手 · 手势待调整','比心时，交叉拇指与食指尖，其余三指收拢。'],
     pending:['正在辨认 · '+(gestureNames[gesture]||''),gesture==='scissors'?'保持约一秒，粒子将汇成演讲标题。':'请稳住手势片刻。'],
     confirmed:['已识别 · '+(gestureNames[gesture]||''),effects[gesture]],
     offline:['手势识别已停止','可用方向键控制树冠，按 H 切换爱心。']
   };
   const [title,detail]=messages[kind];
   readout.dataset.state=key;readout.dataset.kind=kind;
   readout.querySelector('b').textContent=title;readout.querySelector('span').textContent=detail;
   readout.hidden=false;
 }
 stage.inert=true;
 let phase='ready', startAt=0,finishAt=0,spent=0,raf=0,prev=performance.now(),slow=0;
 let heart=0,heartHeld=false;
 let yaw=.13,desiredYaw=.13,spread=0,desiredSpread=0,offset=2.7,drag=null,cam,low=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const tree=makeTreeScene(frame,low);root.dataset.engine=tree.engine;
 const bound=v=>Math.max(0,Math.min(1,v)), smooth=v=>v*v*(3-2*v);
 function fullscreen(){if(!document.fullscreenElement)document.documentElement.requestFullscreen?.().catch(()=>{});}
 function stopCam(){heartHeld=false;cam?.abort();cam=null;}
 function begin(){if(phase!=='ready')return;phase='play';root.dataset.phase=phase;startAt=performance.now();panel.inert=true;document.activeElement?.blur();}
 function finish(){if(phase!=='play')return;phase='title';root.dataset.phase=phase;finishAt=performance.now();stopCam();}
 function exit(){if(phase==='done')return;phase='done';stopCam();cancelAnimationFrame(raf);tree.dispose();root.remove();stage.inert=false;document.removeEventListener('keydown',key,true);}
 function animate(now){
   let dt=Math.min(.12,(now-prev)/1000);prev=now;spent+=dt;
   if(dt>.045)slow+=dt;else slow=Math.max(0,slow-dt);
   if(slow>1.4){tree.cheaper();slow=0;}
   if(phase==='play'&&now-startAt>=38200)finish();
   if(phase==='title'&&now-finishAt>=6800){exit();return;}
   const m=phase==='title'?smooth(bound((now-finishAt)/4200)):0;
   const k=1-Math.exp(-dt*(low?12:3.4));
   if(!low)desiredYaw+=dt*(phase==='ready'?.055:.13);
   yaw+=(desiredYaw-yaw)*k;spread+=(desiredSpread-spread)*k;
   offset+=((phase==='ready'?2.7:0)-offset)*k;
   heart+=((heartHeld?1:0)-heart)*k;
   tree.draw(low?0:spent,yaw,spread,m,offset,heart);
   if(phase==='title')root.style.opacity=1-smooth(bound((now-finishAt-5350)/1450));
   raf=requestAnimationFrame(animate);
 }
 function signal(command){root.dataset.lastAction=command;
   if(command==='scissors'){finish();return;}
   if(command==='heart'){heartHeld=true;desiredSpread=0;return;}
   if(['neutral','open','fist','lost'].includes(command))heartHeld=false;
   if(command==='open')desiredSpread=1;else if(command==='fist')desiredSpread=-.28;
   else if(command==='right'||command==='left')desiredYaw+=(command==='right'?1:-1)*1.2;
   else if(command==='lost'){stopCam();showRecognition('offline');}}
 async function camera(){
   if(cam||phase!=='ready')return;fullscreen();cam=new AbortController();const active=cam;
   note.textContent='正在开启本机摄像头与手势模型…';root.querySelector('[data-cam]').disabled=true;
   try{await TreeHands.start(active.signal,signal,showRecognition,showPosition);if(!active.signal.aborted){showRecognition('searching');begin();}}
   catch{if(!active.signal.aborted){stopCam();note.textContent='摄像头或模型未就绪，可直接使用键鼠开始。';root.querySelector('[data-cam]').disabled=false;}}
 }
 function manual(){stopCam();fullscreen();begin();}
 root.querySelector('[data-play]').onclick=manual;root.querySelector('[data-cam]').onclick=camera;root.querySelector('[data-skip]').onclick=exit;
 function key(e){if(phase==='done')return;if(e.ctrlKey||e.altKey||e.metaKey)return;
   if(e.code==='Tab'&&phase==='ready')return;
   if(e.code==='Enter'&&e.target.closest('button'))return;
   e.stopImmediatePropagation();
   if(e.code==='Escape'){e.preventDefault();exit();return;}
   if(e.repeat&&e.code==='Space')return;
   if(e.code==='Space'){e.preventDefault();if(phase==='ready')manual();else if(phase==='play')finish();}
   if(e.key.toLowerCase()==='f')fullscreen();
   if(phase==='play'&&e.code==='KeyH'){if(!e.repeat)signal(heartHeld?'neutral':'heart');return;}
   if(phase==='play'){const a={ArrowUp:'open',ArrowDown:'fist',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(a){e.preventDefault();signal(a);}}
 }
 document.addEventListener('keydown',key,true);
 frame.addEventListener('pointerdown',e=>{if(phase!=='play')return;drag={x:e.clientX,moved:false};frame.setPointerCapture(e.pointerId);});
 frame.addEventListener('pointermove',e=>{if(!drag||phase!=='play')return;const dx=e.clientX-drag.x;if(Math.abs(dx)>2||drag.moved){desiredYaw+=dx/frame.clientWidth*6;drag.x=e.clientX;drag.moved=true;}});
 frame.addEventListener('pointerup',()=>{if(drag&&!drag.moved&&phase==='play')signal(desiredSpread>.5?'fist':'open');drag=null;});
 frame.addEventListener('pointercancel',()=>drag=null);
 frame.addEventListener('contextmenu',e=>{e.preventDefault();if(phase==='play')finish();});
 window.addEventListener('pagehide',stopCam);document.addEventListener('visibilitychange',()=>{if(document.hidden&&cam){stopCam();if(phase==='play')showRecognition('offline');if(phase==='ready'){note.textContent='摄像头已关闭，可重新开启或使用键鼠。';root.querySelector('[data-cam]').disabled=false;}}});
 root.dataset.phase='ready';raf=requestAnimationFrame(animate);
})();
