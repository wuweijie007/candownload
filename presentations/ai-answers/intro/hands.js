/* Landmarks and camera frames live only in this page. */
const TreeHands=(()=>{
  const loadScript=src=>new Promise((resolve,reject)=>{const el=document.createElement('script');el.src=src;el.onload=resolve;el.onerror=()=>reject(Error('本地模型文件未能载入'));document.head.append(el)});
  let library;
  async function buildDetector(){
    if(!library)library=loadScript('intro/vendor/vision-local.js');
    await library;
    const mode=await TreeVision.FilesetResolver.isSimdSupported()?'simd':'scalar';
    if(!window.treeBinary)await loadScript('intro/vendor/'+mode+'.js');
    const bin=window.treeBinary;
    return TreeVision.HandLandmarker.createFromOptions({
      wasmLoaderPath:'data:text/javascript;base64,'+bin.loader,
      wasmBinaryPath:'data:application/octet-stream;base64,'+bin.wasm
    },{baseOptions:{modelAssetBuffer:Uint8Array.from(atob(bin.model),c=>c.charCodeAt(0)),delegate:'CPU'},
      runningMode:'VIDEO',numHands:1,minHandDetectionConfidence:.45,minHandPresenceConfidence:.45});
  }
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  function classify(lm){
    const palm=Math.max(distance(lm[0],lm[9]),distance(lm[5],lm[17]),.001);
    const closeTips=distance(lm[4],lm[8])<palm*.49;
    const indexRaised=distance(lm[5],lm[8])>palm*.48 && distance(lm[0],lm[8])>distance(lm[0],lm[5])+palm*.12;
    const thumbRaised=distance(lm[2],lm[4])>palm*.46;
    const folded=[12,16,20].filter(t=>distance(lm[t],lm[0])<1.10*distance(lm[t-2],lm[0])).length;
    const extended=t=>distance(lm[t],lm[0])>1.16*distance(lm[t-2],lm[0]);
    const scissors=extended(8)&&extended(12)&&!extended(16)&&!extended(20)
      &&distance(lm[8],lm[12])>.48*palm;
    if(scissors)return 'scissors';
    if(closeTips && indexRaised && thumbRaised && folded>=2)return 'heart';
    const count=[8,12,16,20].filter(extended).length;
    return count>=3?'open':count<=1?'fist':'neutral';
  }
  async function start(signal,onGesture,onStatus,onPosition){
    let stream,detector,raf=0,prevTime=-1,last=0,history=[],pose='',since=0,sent='',lastSeen=0,nextSwipe=0,swipe='',lastFrame=performance.now();
    const v=document.createElement('video');v.muted=true;v.playsInline=true;
    function stop(){cancelAnimationFrame(raf);stream?.getTracks().forEach(t=>t.stop());v.pause();v.srcObject=null;detector?.close();detector=null;}
    signal.addEventListener('abort',stop,{once:true});
    try{
      stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:20}}});
      if(signal.aborted){stop();return;}
      v.srcObject=stream;await v.play();if(signal.aborted)return;
      detector=await buildDetector();if(signal.aborted){stop();return;}
      const track=stream.getVideoTracks()[0];
      track.addEventListener('ended',()=>{if(!signal.aborted)onGesture('lost');},{once:true,signal});
      lastFrame=performance.now();
      function frame(now){
        if(signal.aborted)return;
        if(now-last>=95&&v.readyState>=2&&v.currentTime!==prevTime){
          prevTime=v.currentTime;last=lastFrame=now;
          let result;try{result=detector.detectForVideo(v,now)}catch{stop();onGesture('lost');return;}
          const hand=result.landmarks[0];
          if(hand){
            const aspect=v.videoWidth/v.videoHeight;
            const palm=[hand[0],hand[5],hand[9],hand[13],hand[17]];
            const centerX=palm.reduce((sum,p)=>sum+p.x,0)/palm.length;
            const centerY=palm.reduce((sum,p)=>sum+p.y,0)/palm.length;
            const span=(a,b)=>Math.hypot((a.x-b.x)*aspect,a.y-b.y);
            onPosition(1-centerX,centerY,Math.max(span(hand[0],hand[9]),span(hand[5],hand[17])),aspect);
            lastSeen=now;const p=classify(hand.map(pt=>({x:pt.x*v.videoWidth/v.videoHeight,y:pt.y})));if(p!==pose){pose=p;since=now;}
            if(p!==sent && now-since>=({scissors:850,heart:260}[p]??130)){const previous=sent;sent=p;if(p!=='neutral'||previous==='heart')onGesture(p);if(signal.aborted)return;}
            const x=1-hand[9].x;
            history=history.filter(s=>now-s.t<480);history.push({x,t:now});
            const delta=x-history[0].x;
            if(sent!=='heart'&&p!=='heart'&&p!=='scissors'&&now>nextSwipe&&Math.abs(delta)>.16){swipe=delta>0?'right':'left';onGesture(swipe);nextSwipe=now+650;history=[];}
            if(swipe && now<nextSwipe && p!=='heart' && p!=='scissors')onStatus('confirmed',swipe);
            else if(p==='neutral')onStatus('unknown');
            else onStatus(p===sent?'confirmed':'pending',p);
          }else{history=[];pose='';if(now-lastSeen>350){if(sent==='heart')onGesture('neutral');sent='';swipe='';onStatus('searching');}}
        }
        if(now-lastFrame>2500){stop();onGesture('lost');return;}
        raf=requestAnimationFrame(frame);
      }
      raf=requestAnimationFrame(frame);
    }catch(e){stop();throw e;}
  }
  return {start};
})();
