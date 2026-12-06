(function(){
 var force=location.search.indexOf("ny")>=0;
 var now0=new Date(), m=now0.getMonth(), day=now0.getDate();
 var season=(m===11)||(m===0&&day<=15);
 if(!force && !season) return;
 var pref=null; try{pref=localStorage.getItem("ny");}catch(e){}
 var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 var root=document.documentElement;
 function isDark(){var t=root.getAttribute("data-theme"); return t==="dark"||(t!=="light"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);}
 var PAL=["#e07a2e","#0f5566","#dbe8e2","#ffc58a","#7fc1d1"];

 var st=document.createElement("style");
 st.textContent=
  ".ny-garland{position:relative;height:18px;margin-bottom:-10px;z-index:3;pointer-events:none}"+
  ".ny-garland::before{content:'';position:absolute;left:0;right:0;top:5px;height:2px;background:rgba(15,85,102,.35)}"+
  ".ny-garland i{position:absolute;top:3px;width:9px;height:13px;border-radius:50% 50% 45% 45%;background:var(--c);box-shadow:0 0 8px var(--c);animation:ny-blink 2.4s ease-in-out infinite;animation-delay:var(--d)}"+
  "@keyframes ny-blink{0%,100%{opacity:.35}50%{opacity:1}}"+
  ".ny-orn{position:absolute;top:14px;width:14px;height:34px;margin-left:-7px;pointer-events:auto;cursor:pointer;transform-origin:50% 0;z-index:4}"+
  ".ny-orn::before{content:'';position:absolute;left:6px;top:0;width:1px;height:12px;background:rgba(15,85,102,.5)}"+
  ".ny-orn b{position:absolute;left:0;top:12px;width:14px;height:14px;border-radius:50%;background:var(--c);box-shadow:inset -3px -3px 0 rgba(0,0,0,.18),0 0 8px var(--c)}"+
  ".ny-orn.swing{animation:ny-swing 1.4s ease-out}"+
  "@keyframes ny-swing{0%{transform:rotate(0)}15%{transform:rotate(-24deg)}32%{transform:rotate(18deg)}48%{transform:rotate(-12deg)}64%{transform:rotate(7deg)}80%{transform:rotate(-3deg)}100%{transform:rotate(0)}}"+
  ".ny-snow,.ny-fire{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:50}"+
  ".ny-toggle{position:fixed;right:12px;bottom:12px;z-index:60;font:12px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.04em;padding:6px 10px;border:1px solid #15201d;background:#dbe8e2;color:#15201d;cursor:pointer;border-radius:0}"+
  ":root[data-theme=\"dark\"] .ny-toggle{background:#0e1d22;color:#e3efe9;border-color:#e3efe9}";
 document.head.appendChild(st);

 // garland with lights and ornaments that swing on click
 var header=document.querySelector("header");
 var g=document.createElement("div"); g.className="ny-garland"; g.setAttribute("aria-hidden","true");
 for(var i=0;i<26;i++){
  var l=document.createElement("i");
  l.style.left=(i/26*100+1.5)+"%";
  l.style.setProperty("--c",PAL[i%3]);
  l.style.setProperty("--d",(i%7*0.3)+"s");
  g.appendChild(l);
 }
 [8,26,44,62,80,94].forEach(function(x,k){
  var o=document.createElement("span"); o.className="ny-orn"; o.style.left=x+"%"; o.title="качнуть";
  var b=document.createElement("b"); b.style.setProperty("--c",PAL[k%PAL.length]); o.appendChild(b);
  o.addEventListener("click",function(){ o.classList.remove("swing"); void o.offsetWidth; o.classList.add("swing"); });
  o.addEventListener("animationend",function(){ o.classList.remove("swing"); });
  g.appendChild(o);
 });
 if(header&&header.parentNode) header.parentNode.insertBefore(g,header.nextSibling); else document.body.insertBefore(g,document.body.firstChild);


 // snow: detailed flake sprites, pointer push, and a 2D snowman built from flakes
 var cv=document.createElement("canvas"); cv.className="ny-snow"; cv.setAttribute("aria-hidden","true");
 document.body.appendChild(cv);
 var ctx=cv.getContext("2d"), W=0, H=0, dpr=Math.min(1.5,window.devicePixelRatio||1), flakes=[], raf=0, last=0, running=false, px=-999, py=-999, cycleTimer=0, lastT=0;
 var BUILDERS=76;

 function makeSprite(color){
  var S=56, c=document.createElement("canvas"); c.width=S*dpr; c.height=S*dpr;
  var x=c.getContext("2d"); x.setTransform(dpr,0,0,dpr,0,0); x.translate(S/2,S/2);
  x.strokeStyle=color; x.fillStyle=color; x.lineCap="round"; x.lineJoin="round";
  x.shadowColor=color; x.shadowBlur=4;
  for(var a=0;a<6;a++){
   x.save(); x.rotate(a*Math.PI/3);
   x.lineWidth=1.3;
   x.beginPath(); x.moveTo(0,0); x.lineTo(0,-22); x.stroke();
   x.lineWidth=1;
   x.beginPath();
   x.moveTo(0,-7); x.lineTo(-5,-12); x.moveTo(0,-7); x.lineTo(5,-12);
   x.moveTo(0,-14); x.lineTo(-4,-19); x.moveTo(0,-14); x.lineTo(4,-19);
   x.stroke();
   x.restore();
  }
  x.beginPath(); x.arc(0,0,2.2,0,6.2832); x.fill();
  return c;
 }
 var SPR_LIGHT=null, SPR_DARK=null;
 function sprites(){ if(!SPR_LIGHT){ SPR_LIGHT=makeSprite("rgba(15,85,102,0.75)"); SPR_DARK=makeSprite("rgba(227,239,233,0.9)"); } }

 function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
 function rnd(a,b){return a+Math.random()*(b-a);}
 function falling(f,x,y){
  f.x=x; f.y=y; f.vx=0; f.vy=rnd(0.25,0.7); f.rot=rnd(0,6.28); f.vr=rnd(-0.01,0.01);
  f.w=rnd(10,24); f.s=rnd(0,6.28); f.sp=rnd(0.005,0.02); f.phase="fall"; f.tx=0; f.ty=0; f.dot=null; f.alpha=rnd(0.55,1);
 }
 function make(n){
  flakes=[];
  for(var k=0;k<n;k++){ var f={}; falling(f,Math.random()*W,Math.random()*H); flakes.push(f); }
  // builders: first BUILDERS flakes
  for(var j=0;j<BUILDERS && j<flakes.length;j++){ flakes[j].builder=true; }
  buildTargets();
 }

 // snowman silhouette in units (height about 190), placed at the bottom-right corner
 function snowmanParts(){
  var parts=[
   {c:[0,-44],r:44,n:30},
   {c:[0,-112],r:32,n:20},
   {c:[0,-158],r:22,n:10}
  ];
  return parts;
 }
 var targets=[];
 function buildTargets(){
  targets=[];
  var sc=W<600?0.62:1.0;
  var cx=W-(W<600?70:120), base=H-(W<600?90:70);
  function push(x,y,dot,col){ targets.push({x:cx+x*sc, y:base+y*sc, dot:dot||null, col:col||null}); }
  snowmanParts().forEach(function(p){
   for(var k=0;k<p.n;k++){
    var a=rnd(0,6.28), d=Math.sqrt(Math.random())*p.r;
    push(p.c[0]+Math.cos(a)*d, p.c[1]+Math.sin(a)*d);
   }
  });
  // hat, brim
  for(var h=0;h<6;h++){ push(rnd(-14,14), rnd(-186,-170)); }
  for(var q=0;q<4;q++){ push(rnd(-26,26), rnd(-166,-162)); }
  // eyes, nose, buttons (drawn as dots)
  push(-7,-161,"#15201d",null); push(7,-161,"#15201d",null);
  push(0,-151,"#e07a2e",null);
  push(0,-100,"#15201d",null); push(0,-82,"#15201d",null); push(0,-64,"#15201d",null);
  while(targets.length<BUILDERS) push(0,-44);
  targets=targets.slice(0,BUILDERS);
  var bi=0;
  for(var k2=0;k2<flakes.length;k2++){
   if(flakes[k2].builder){ var t=targets[bi++]; flakes[k2].tx=t.x; flakes[k2].ty=t.y; flakes[k2].dot=t.dot; }
  }
 }

 function step(t){
  if(!running)return;
  if(t-last<33){raf=requestAnimationFrame(step);return;}
  var dt=Math.min(0.1,(t-last)/1000); last=t;
  ctx.clearRect(0,0,W,H);
  var dark=isDark(); var spr=dark?SPR_DARK:SPR_LIGHT;
  for(var k=0;k<flakes.length;k++){
   var f=flakes[k];
   if(f.phase==="fall"){
    var dx=f.x-px, dy=f.y-py, dd=dx*dx+dy*dy;
    if(dd<4900){ var d=Math.sqrt(dd)||1; f.vx+=dx/d*0.35; }
    f.vx*=0.96;
    f.s+=f.sp; f.y+=f.vy*60*dt; f.x+=(Math.sin(f.s)*0.4+f.vx)*60*dt;
    f.rot+=f.vr*60*dt;
    if(f.y>H+30){ falling(f,rnd(0,W),-30); }
    if(f.x<-30)f.x=W+30; if(f.x>W+30)f.x=-30;
   } else if(f.phase==="gather"){
    var kk=1-Math.exp(-dt*2.2);
    f.x+=(f.tx-f.x)*kk; f.y+=(f.ty-f.y)*kk; f.rot+=0.6*dt;
   } else if(f.phase==="hold"){
    f.rot+=0.25*dt; f.x=f.tx+Math.sin(t/900+k)*0.6; f.y=f.ty+Math.cos(t/1100+k)*0.6;
   } else if(f.phase==="release"){
    f.vy=Math.min(f.vy+0.02,0.9); f.y+=f.vy*60*dt; f.x+=f.vx*60*dt; f.rot+=0.4*dt;
    if(f.y>H+30) falling(f,rnd(0,W),-30);
   }
   ctx.save();
   if(f.dot && f.phase!=="fall"){
    ctx.globalAlpha=1; ctx.fillStyle=f.dot; ctx.beginPath(); ctx.arc(f.x,f.y,f.dot==="#e07a2e"?2.6:2.2,0,6.2832); ctx.fill();
   } else {
    ctx.globalAlpha=f.alpha; ctx.translate(f.x,f.y); ctx.rotate(f.rot);
    ctx.drawImage(spr,-f.w/2,-f.w/2,f.w,f.w);
   }
   ctx.restore();
  }
  raf=requestAnimationFrame(step);
 }
 function start(){ if(running||reduce)return; running=true; last=performance.now(); raf=requestAnimationFrame(step); }
 function stop(){ running=false; cancelAnimationFrame(raf); ctx.clearRect(0,0,W,H); }
 function pointer(e){ px=e.clientX; py=e.clientY; }
 window.addEventListener("pointermove",pointer,{passive:true});
 window.addEventListener("pointerleave",function(){px=py=-999;});

 // assemble the snowman: builders fly in, hold, then fall again
 function assemble(){
  if(!running)return;
  buildTargets();
  flakes.forEach(function(f){ if(f.builder) f.phase="gather"; });
  clearTimeout(cycleTimer);
  setTimeout(function(){ flakes.forEach(function(f){ if(f.builder && f.phase==="gather") f.phase="hold"; }); },3200);
  setTimeout(function(){ flakes.forEach(function(f){ if(f.builder){ f.phase="release"; f.vx=rnd(-0.4,0.4); f.vy=rnd(0.2,0.5); } }); },9500);
 }
 function inSnowman(x,y){
  var sc=W<600?0.62:1.0, cx=W-(W<600?70:120), base=H-(W<600?90:70);
  return x>cx-50*sc && x<cx+50*sc && y>base-200*sc && y<base+10;
 }
 // fireworks on click (only while particles are alive)
 var fc=document.createElement("canvas"); fc.className="ny-fire"; fc.setAttribute("aria-hidden","true");
 document.body.appendChild(fc);
 var fx=fc.getContext("2d"), parts=[], fraf=0, fdpr=dpr;
 function fsize(){fc.width=W*fdpr;fc.height=H*fdpr;fx.setTransform(fdpr,0,0,fdpr,0,0);}
 function fstep(){
  fx.clearRect(0,0,W,H);
  for(var k=parts.length-1;k>=0;k--){
   var p=parts[k];
   p.vy+=0.06; p.vx*=0.985; p.vy*=0.985; p.x+=p.vx; p.y+=p.vy; p.life-=0.018;
   if(p.life<=0){parts.splice(k,1);continue;}
   fx.globalAlpha=Math.max(0,p.life);
   fx.fillStyle=p.c;
   fx.beginPath(); fx.arc(p.x,p.y,p.r,0,6.2832); fx.fill();
  }
  fx.globalAlpha=1;
  if(parts.length) fraf=requestAnimationFrame(fstep); else fraf=0;
 }
 function burst(x,y){
  if(reduce)return;
  var c=PAL[Math.floor(Math.random()*PAL.length)];
  for(var k=0;k<28;k++){
   var a=Math.random()*6.2832, s=Math.random()*3.2+1.2;
   parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:Math.random()*1.6+1,life:1,c:Math.random()<0.7?c:PAL[Math.floor(Math.random()*PAL.length)]});
  }
  if(parts.length>260) parts.splice(0,parts.length-260);
  if(!fraf) fraf=requestAnimationFrame(fstep);
 }
 document.addEventListener("click",function(e){
  if(e.target.closest&&e.target.closest("a,button,input,textarea,select,summary,label,.ny-orn")) return;
  if(running && inSnowman(e.clientX,e.clientY)) { assemble(); return; }
  burst(e.clientX,e.clientY);
 });


 // snow toggle
 var btn=document.createElement("button"); btn.type="button"; btn.className="ny-toggle";
 function label(){ btn.textContent = running ? "❄ снег выкл" : "❄ снег вкл"; btn.setAttribute("aria-pressed", running ? "true" : "false"); }
 btn.addEventListener("click",function(){
  var on=!running;
  try{localStorage.setItem("ny", on?"on":"off");}catch(e){}
  if(on) start(); else stop();
  label();
 });
 document.body.appendChild(btn);

 sprites(); size(); make(W<600?22:40); fsize();
 window.addEventListener("resize",function(){size(); fsize(); buildTargets();});
 setInterval(function(){ if(running) assemble(); }, 30000);
 setTimeout(function(){ if(running) assemble(); }, 4000);
 document.addEventListener("visibilitychange",function(){ if(document.hidden) stop(); else if(pref!=="off") start(); });
 label();
 if(pref!=="off") start();
})();
