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
  ".ny-garland{position:relative;height:40px;margin-top:-4px;margin-bottom:-18px;z-index:3;pointer-events:none}"+
  ".ny-garland svg{position:absolute;left:0;top:0;width:100%;height:40px;overflow:visible}"+
  ".ny-garland .wire{fill:none;stroke:rgba(15,85,102,.55);stroke-width:1.5;vector-effect:non-scaling-stroke}"+
  ".ny-garland i{position:absolute;width:10px;height:13px;margin-left:-5px;border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 35% 30%,#fff 0 10%,var(--c) 42%,rgba(0,0,0,.28) 100%);box-shadow:0 0 9px var(--c);animation:ny-blink 2.4s ease-in-out infinite;animation-delay:var(--d)}"+
  ".ny-garland i::before{content:'';position:absolute;left:2px;top:-3px;width:6px;height:3px;background:#3b4a45;border-radius:1px}"+
  "@keyframes ny-blink{0%,100%{opacity:.4}50%{opacity:1}}"+
  ".ny-orn{position:absolute;width:16px;height:40px;margin-left:-8px;pointer-events:auto;cursor:pointer;transform-origin:50% 0;z-index:4}"+
  ".ny-orn::before{content:'';position:absolute;left:7.5px;top:0;width:1px;height:10px;background:rgba(15,85,102,.6)}"+
  ".ny-orn b{position:absolute;left:0;top:9px;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff 0 8%,var(--c) 38%,rgba(0,0,0,.35) 100%);box-shadow:0 3px 8px rgba(0,0,0,.2),0 0 10px var(--c)}"+
  ".ny-orn b::before{content:'';position:absolute;left:5px;top:-4px;width:6px;height:4px;background:#b8a04a;border-radius:1px}"+
  ".ny-orn.swing{animation:ny-swing 1.4s ease-out}"+
  "@keyframes ny-swing{0%{transform:rotate(0)}15%{transform:rotate(-24deg)}32%{transform:rotate(18deg)}48%{transform:rotate(-12deg)}64%{transform:rotate(7deg)}80%{transform:rotate(-3deg)}100%{transform:rotate(0)}}"+
  ".ny-snow,.ny-fire{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:50}"+
  ".ny-toggle{position:fixed;right:14px;bottom:14px;z-index:60;width:46px;height:46px;border-radius:50%;border:0;padding:0;margin:0;cursor:pointer;color:#fff7ef;font-size:20px;line-height:46px;text-align:center;background:radial-gradient(circle at 35% 30%,#ffd9b0 0%,#e07a2e 45%,#9a4a18 100%);box-shadow:0 4px 14px rgba(15,85,102,.35),inset -4px -5px 0 rgba(0,0,0,.12);transition:transform .25s ease,filter .25s ease}"+
  ".ny-toggle::before{content:'';position:absolute;left:50%;top:-9px;width:10px;height:10px;margin-left:-5px;border-radius:2px;background:#15201d}"+
  ".ny-toggle:hover{transform:rotate(-8deg) scale(1.06)}.ny-toggle:focus-visible{outline:2px solid #0f5566;outline-offset:3px}"+
  ".ny-toggle[aria-pressed=\"false\"]{filter:grayscale(.9) opacity(.6)}"+
  "@media (prefers-reduced-motion:no-preference){.ny-toggle{animation:ny-bob 3.2s ease-in-out infinite}}@keyframes ny-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}"+
  ":root[data-theme=\"dark\"] .ny-toggle{box-shadow:0 4px 16px rgba(0,0,0,.45),inset -4px -5px 0 rgba(0,0,0,.2)}";
 document.head.appendChild(st);


 // garland: a sagging wire with glowing bulbs on sockets and hanging baubles
 var header=document.querySelector("header");
 var g=document.createElement("div"); g.className="ny-garland"; g.setAttribute("aria-hidden","true");
 var NS="http://www.w3.org/2000/svg", SP=8, SW=1000/SP;
 var svg=document.createElementNS(NS,"svg"); svg.setAttribute("viewBox","0 0 1000 40"); svg.setAttribute("preserveAspectRatio","none");
 var dd="";
 for(var s0=0;s0<SP;s0++){ var x0=s0*SW; dd+="M"+x0+" 6Q"+(x0+SW/2)+" 30 "+(x0+SW)+" 6"; }
 var wire=document.createElementNS(NS,"path"); wire.setAttribute("d",dd); wire.setAttribute("class","wire");
 svg.appendChild(wire); g.appendChild(svg);
 var LC=[PAL[0],PAL[1],PAL[3],PAL[4]], TS=[0.15,0.3,0.7,0.85], li=0;
 for(var s1=0;s1<SP;s1++){
  for(var q=0;q<TS.length;q++){
   var t=TS[q];
   var X=(1-t)*(1-t)*(s1*SW)+2*(1-t)*t*(s1*SW+SW/2)+t*t*((s1+1)*SW);
   var Y=(1-t)*(1-t)*6+2*(1-t)*t*30+t*t*6;
   var l=document.createElement("i");
   l.style.left=(X/10)+"%"; l.style.top=(Y+2)+"px";
   l.style.setProperty("--c",LC[li%4]); l.style.setProperty("--d",((li%7)*0.3)+"s");
   li++; g.appendChild(l);
  }
 }
 [1,3,5,7].forEach(function(k,j){
  var o=document.createElement("span"); o.className="ny-orn";
  o.style.left=((k+0.5)*SW/10)+"%"; o.style.top="18px"; o.title="качнуть";
  var b=document.createElement("b"); b.style.setProperty("--c",LC[j%4]); o.appendChild(b);
  o.addEventListener("click",function(){ o.classList.remove("swing"); void o.offsetWidth; o.classList.add("swing"); });
  o.addEventListener("animationend",function(){ o.classList.remove("swing"); });
  g.appendChild(o);
 });

 if(header&&header.parentNode) header.parentNode.insertBefore(g,header.nextSibling); else document.body.insertBefore(g,document.body.firstChild);



 // snow on the home page only: sparse flakes that pile up on text when the page is left alone; shake the mouse to knock them off
 var HOME=document.body.hasAttribute("data-snow");
 var cv=null, ctx=null, W=innerWidth, H=innerHeight, dpr=Math.min(1.5,window.devicePixelRatio||1);
 var flakes=[], drifts=[], raf=0, last=0, running=false, px=-999, py=-999, blocks=[], blocksT=0, MAXH=10, lastRelax=0;

 function makeSprite(color){
  var S=56, c=document.createElement("canvas"); c.width=S*dpr; c.height=S*dpr;
  var x=c.getContext("2d"); x.setTransform(dpr,0,0,dpr,0,0); x.translate(S/2,S/2);
  x.strokeStyle=color; x.fillStyle=color; x.lineCap="round"; x.lineJoin="round";
  x.shadowColor=color; x.shadowBlur=4;
  for(var a=0;a<6;a++){
   x.save(); x.rotate(a*Math.PI/3);
   x.lineWidth=1.3; x.beginPath(); x.moveTo(0,0); x.lineTo(0,-22); x.stroke();
   x.lineWidth=1; x.beginPath();
   x.moveTo(0,-7); x.lineTo(-5,-12); x.moveTo(0,-7); x.lineTo(5,-12);
   x.moveTo(0,-14); x.lineTo(-4,-19); x.moveTo(0,-14); x.lineTo(4,-19);
   x.stroke(); x.restore();
  }
  x.beginPath(); x.arc(0,0,2.2,0,6.2832); x.fill();
  return c;
 }
 var SPR_LIGHT=null, SPR_DARK=null;
 function sprites(){ if(!SPR_LIGHT){ SPR_LIGHT=makeSprite("rgba(15,85,102,0.8)"); SPR_DARK=makeSprite("rgba(227,239,233,0.85)"); } }

 function size(){ W=innerWidth; H=innerHeight; if(cv){ cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); } }
 function rnd(a,b){ return a+Math.random()*(b-a); }
 function falling(f,x,y){
  f.x=x; f.y=y; f.py=y; f.vx=0; f.vy=rnd(0.25,0.6); f.rot=rnd(0,6.28); f.vr=rnd(-0.01,0.01);
  f.w=rnd(8,15); f.s=rnd(0,6.28); f.sp=rnd(0.005,0.02); f.alpha=rnd(0.25,0.5); f.landed=false;
 }
 function make(){
  flakes=[];
  var n=Math.max(12,Math.min(44,Math.round(W*H/25000)));
  for(var k=0;k<n;k++){ var f={temp:false}; falling(f,rnd(0,W),rnd(0,H)); flakes.push(f); }
 }
 function spawnFall(x,y,n){
  for(var k=0;k<n && flakes.length<90;k++){
   var f={temp:true}; falling(f,x+rnd(-12,12),y); f.vy=rnd(0.8,1.6); f.vx=rnd(-0.8,0.8); flakes.push(f);
  }
 }
 function blocksNow(){
  var now=performance.now();
  if(now-blocksT<400) return blocks;
  blocksT=now; blocks=[];
  var els=document.querySelectorAll("h1,h2,h3,p,li,figcaption,blockquote");
  var seen={};
  for(var i=0;i<els.length;i++){
   var e=els[i];
   if(e.closest("header,nav,footer,.ny-garland")) continue;
   var er=e.getBoundingClientRect();
   if(er.bottom<0||er.top>H) continue;
   var rg=document.createRange(); rg.selectNodeContents(e);
   var rs=rg.getClientRects();
   for(var j=0;j<rs.length;j++){
    var r=rs[j];
    if(r.width<24||r.height<6||r.top<0||r.top>H) continue;
    var key=Math.round(r.top)+":"+Math.round(r.left);
    if(seen[key]) continue; seen[key]=1;
    blocks.push({l:r.left,r:r.right,t:r.top});
   }
  }
  return blocks;
 }
 // snow slides: steep steps flow downhill, and snow at a line end slides off
 function relax(){
  for(var k=drifts.length-1;k>=0;k--){
   var D=drifts[k], b=D.bins, N=b.length;
   for(var i=0;i<N-1;i++){
    var d=b[i]-b[i+1];
    if(d>2.5){ var m=(d-2.5)*0.25; b[i]-=m; b[i+1]+=m; }
    else if(d<-2.5){ var m2=(-d-2.5)*0.25; b[i+1]-=m2; b[i]+=m2; }
   }
   var e0=b[0]-b[1];
   if(e0>1){ var s0=e0*0.3; b[0]-=s0; spawnFall(D.l+2, D.t-b[0]-4, 1); }
   var e1=b[N-1]-b[N-2];
   if(e1>1){ var s1=e1*0.3; b[N-1]-=s1; spawnFall(D.r-2, D.t-b[N-1]-4, 1); }
  }
 }
 function land(f,B){
  var D=null;
  for(var k=0;k<drifts.length;k++){ var q=drifts[k]; if(Math.abs(q.t-B.t)<2&&Math.abs(q.l-B.l)<2){ D=q; break; } }
  if(!D){
   if(drifts.length>=160) return;
   D={l:B.l,r:B.r,t:B.t,bins:new Float32Array(Math.ceil((B.r-B.l)/4)+2)};
   drifts.push(D);
  }
  var bi=Math.round((f.x-D.l)/4), N=D.bins.length;
  for(var j=-3;j<=3;j++){
   var idx=bi+j; if(idx<0||idx>=N) continue;
   var wgt=1-Math.abs(j)/4;
   D.bins[idx]=Math.min(MAXH,D.bins[idx]+2.2*wgt);
  }
 }
 function drawDrifts(dark){
  if(!drifts.length) return;
  ctx.save();
  ctx.fillStyle=dark?"rgba(227,239,233,0.85)":"rgba(248,252,251,0.92)";
  ctx.strokeStyle=dark?"rgba(127,193,209,0.5)":"rgba(15,85,102,0.35)";
  ctx.lineWidth=1;
  for(var k=0;k<drifts.length;k++){
   var D=drifts[k], N=D.bins.length;
   ctx.beginPath(); ctx.moveTo(D.l,D.t);
   for(var i=0;i<N;i++){ var x=Math.min(D.l+i*4,D.r); ctx.lineTo(x,D.t-D.bins[i]); }
   ctx.lineTo(D.r,D.t); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
 }
 function shake(x,y){
  for(var k=0;k<drifts.length;k++){
   var D=drifts[k];
   if(x<D.l-8||x>D.r+8||y<D.t-MAXH-14||y>D.t+14) continue;
   var c=Math.round((x-D.l)/4), N=D.bins.length, lost=0;
   for(var j=-6;j<=6;j++){
    var idx=c+j; if(idx<0||idx>=N) continue;
    var h=D.bins[idx];
    if(h>0.3){ var g=h*0.6; D.bins[idx]=h-g; lost+=g; }
   }
   if(lost>0) spawnFall(x, D.t-MAXH-6, Math.min(8,Math.ceil(lost)));
  }
 }
 function step(t){
  if(!running)return;
  if(t-last<33){ raf=requestAnimationFrame(step); return; }
  var dt=Math.min(0.1,(t-last)/1000); last=t;
  if(t-lastRelax>120){ lastRelax=t; relax(); }
  ctx.clearRect(0,0,W,H);
  var dark=isDark(), spr=dark?SPR_DARK:SPR_LIGHT;
  drawDrifts(dark);
  var bs=blocksNow();
  for(var k=0;k<flakes.length;k++){
   var f=flakes[k];
   f.py=f.y;
   var dx=f.x-px, dy=f.y-py, dd=dx*dx+dy*dy;
   if(dd<3600){ var d=Math.sqrt(dd)||1; f.vx+=dx/d*0.3; }
   f.vx*=0.96;
   f.s+=f.sp; f.y+=f.vy*60*dt; f.x+=(Math.sin(f.s)*0.3+f.vx)*60*dt;
   f.rot+=f.vr*60*dt;
   if(f.temp){
    if(f.y>H+30){ flakes.splice(k,1); k--; continue; }
   } else {
    var hit=false;
    for(var b=0;b<bs.length;b++){
     var B=bs[b];
     if(f.x>=B.l&&f.x<=B.r&&f.py<=B.t&&f.y>=B.t){ land(f,B); hit=true; break; }
    }
    if(hit||f.y>H+30){ falling(f,rnd(0,W),-20); continue; }
   }
   if(f.x<-30)f.x=W+30; if(f.x>W+30)f.x=-30;
   ctx.save(); ctx.globalAlpha=f.alpha; ctx.translate(f.x,f.y); ctx.rotate(f.rot);
   ctx.drawImage(spr,-f.w/2,-f.w/2,f.w,f.w); ctx.restore();
  }
  raf=requestAnimationFrame(step);
 }
 function start(){ if(running||reduce)return; running=true; last=performance.now(); raf=requestAnimationFrame(step); }
 function stop(){ running=false; cancelAnimationFrame(raf); if(ctx) ctx.clearRect(0,0,W,H); }
 function pointer(e){
  if(px<-900){ px=e.clientX; py=e.clientY; return; }
  var sp=Math.hypot(e.clientX-px,e.clientY-py);
  px=e.clientX; py=e.clientY;
  if(running && sp>25) shake(px,py);
 }

 // fireworks on click (only while particles are alive)
 var fc=document.createElement("canvas"); fc.className="ny-fire"; fc.setAttribute("aria-hidden","true");
 document.body.appendChild(fc);
 var fx=fc.getContext("2d"), parts=[], fraf=0, fdpr=dpr;
 function fsize(){ fc.width=W*fdpr; fc.height=H*fdpr; fx.setTransform(fdpr,0,0,fdpr,0,0); }
 function fstep(){
  fx.clearRect(0,0,W,H);
  for(var k=parts.length-1;k>=0;k--){
   var p=parts[k];
   p.vy+=0.06; p.vx*=0.985; p.vy*=0.985; p.x+=p.vx; p.y+=p.vy; p.life-=0.018;
   if(p.life<=0){ parts.splice(k,1); continue; }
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
  burst(e.clientX,e.clientY);
 });

 // init
 size(); fsize();
 window.addEventListener("resize",function(){ size(); fsize(); if(HOME){ drifts.length=0; blocksT=0; make(); } });

 if(HOME){
  cv=document.createElement("canvas"); cv.className="ny-snow"; cv.setAttribute("aria-hidden","true");
  document.body.appendChild(cv); ctx=cv.getContext("2d");
  sprites(); size(); make();
  window.addEventListener("pointermove",pointer,{passive:true});
  window.addEventListener("pointerleave",function(){ px=py=-999; });
  window.addEventListener("scroll",function(){ drifts.length=0; blocksT=0; },{passive:true});

  var btn=document.createElement("button"); btn.type="button"; btn.className="ny-toggle";
  var label=function(){ btn.textContent="❄"; btn.title=running?"снег выкл":"снег вкл"; btn.setAttribute("aria-label",btn.title); btn.setAttribute("aria-pressed",running?"true":"false"); };
  btn.addEventListener("click",function(){
   var on=!running;
   try{ localStorage.setItem("ny",on?"on":"off"); }catch(e){}
   if(on) start(); else stop();
   label();
  });
  document.body.appendChild(btn);
  document.addEventListener("visibilitychange",function(){ if(document.hidden) stop(); else if(pref!=="off") start(); label(); });
  if(pref!=="off") start();
  label();
 }
})();
