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




 // snow on the home page only: a 4px grid over the screen; letters are obstacles, snow lands on them,
 // slides off slopes, a staff (cursor) sweeps it away, and a click throws a snowball that covers words
 var HOME=document.body.hasAttribute("data-snow");
 var cv=null, ctx=null, sCv=null, sCtx=null, W=innerWidth, H=innerHeight, dpr=Math.min(1.5,window.devicePixelRatio||1);
 var flakes=[], raf=0, last=0, running=false, px=-999, py=-999, lastRelax=0, dirty=true, CS=4, cols=0, rows=0, solid=null, snow=null, scrollT=0, rebuildTimer=0, MAXH=4;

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
 function rnd(a,b){ return a+Math.random()*(b-a); }
 function ix(c,r){ return r*cols+c; }
 function inside(c,r){ return c>=0 && c<cols && r>=0 && r<rows; }

 function size(){
  W=innerWidth; H=innerHeight;
  if(cv){ cv.width=W*dpr; cv.height=H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  if(HOME){
   cols=Math.ceil(W/CS); rows=Math.ceil(H/CS);
   solid=new Uint8Array(cols*rows); snow=new Uint8Array(cols*rows);
   sCv.width=W*dpr; sCv.height=H*dpr; sCtx.setTransform(dpr,0,0,dpr,0,0);
   dirty=true;
  }
 }

 function falling(f,x,y){
  f.x=x; f.y=y; f.py=y; f.vx=0; f.vy=rnd(0.25,0.6); f.rot=rnd(0,6.28); f.vr=rnd(-0.01,0.01);
  f.w=rnd(8,15); f.s=rnd(0,6.28); f.sp=rnd(0.005,0.02); f.alpha=rnd(0.3,0.55); f.landed=false;
 }
 function make(){
  flakes=[];
  var n=Math.max(12,Math.min(44,Math.round(W*H/25000)));
  for(var k=0;k<n;k++){ var f={temp:false}; falling(f,rnd(0,W),rnd(0,H)); flakes.push(f); }
 }
 function spawnFall(x,y,n){
  for(var k=0;k<n && flakes.length<120;k++){
   var f={temp:true}; falling(f,x+rnd(-12,12),y); f.vy=rnd(0.8,1.6); f.vx=rnd(-0.8,0.8); flakes.push(f);
  }
 }

 // is there snow or a letter under cell (c,r)?
 function supported(c,r){
  if(!inside(c,r)) return false;
  var i=ix(c,r); return solid[i]===1 || snow[i]>0;
 }
 // put snow on cell (c,r); a full cell pushes the snow up
 function deposit(c,r,amt){
  for(var k=0;k<4 && inside(c,r);k++){
   var i=ix(c,r);
   if(!solid[i] && snow[i]<MAXH){ snow[i]=Math.min(MAXH,snow[i]+amt); dirty=true; return true; }
   r--;
  }
  return false;
 }

 // mark the top of every visible letter as an obstacle (one cell per letter top)
 function rebuildSolid(){
  if(!HOME || !solid) return;
  solid.fill(0);
  var tw=document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
  var node, rg=document.createRange(), CNT=0;
  while((node=tw.nextNode())){
   var p=node.parentNode;
   if(!p || (p.closest && p.closest("header,nav,footer,script,style,canvas,.ny-garland,.ny-toggle"))) continue;
   var pr=p.getBoundingClientRect();
   if(pr.bottom<0 || pr.top>H) continue;
   var txt=node.nodeValue||"";
   for(var i=0;i<txt.length;i++){
    var ch=txt.charAt(i);
    if(ch===" "||ch==="\n"||ch==="\t") continue;
    rg.setStart(node,i); rg.setEnd(node,i+1);
    var r=rg.getBoundingClientRect();
    if(r.width<1 || r.bottom<0 || r.top>H) continue;
    var row=Math.floor((r.top+r.height*0.2)/CS);
    var c0=Math.floor(r.left/CS), c1=Math.floor((r.right-1)/CS);
    for(var c=c0;c<=c1;c++){ if(inside(c,row)) solid[ix(c,row)]=1; }
    if(++CNT>4000) break;
   }
  }
  dirty=true;
 }

 // snow slides: a heap spreads sideways onto lower ground and falls where there is nothing under it
 function relax(){
  var c,r,i,d,nc,ni;
  for(r=rows-1;r>=0;r--){
   for(c=0;c<cols;c++){
    i=ix(c,r);
    if(snow[i]===0 || solid[i]) continue;
    if(r===rows-1){ snow[i]=0; continue; }
    if(!supported(c,r+1)){
     snow[i]--; snow[ix(c,r+1)]=Math.min(MAXH,snow[ix(c,r+1)]+1);
     continue;
    }
    if(snow[i]>=2 && Math.random()<0.5){
     d=Math.random()<0.5?-1:1; nc=c+d;
     if(inside(nc,r)){
      ni=ix(nc,r);
      if(!solid[ni] && snow[ni]<snow[i]-1 && supported(nc,r+1)){ snow[i]--; snow[ni]++; }
     }
    }
   }
  }
  dirty=true;
 }

 function drawSnow(){
  sCtx.setTransform(1,0,0,1,0,0); sCtx.clearRect(0,0,sCv.width,sCv.height);
  sCtx.setTransform(dpr,0,0,dpr,0,0);
  sCtx.fillStyle=isDark()?"rgba(227,239,233,0.9)":"rgba(250,253,252,0.95)";
  for(var r=0;r<rows;r++){
   for(var c=0;c<cols;c++){
    var h=snow[r*cols+c]; if(!h) continue;
    sCtx.globalAlpha=Math.min(0.95,0.3+0.2*h);
    sCtx.fillRect(c*CS,r*CS,CS,CS);
   }
  }
  sCtx.globalAlpha=1;
  dirty=false;
 }

 // the staff sweeps snow away wherever the pointer goes
 function sweep(x,y,rad){
  if(!HOME || !snow) return;
  var c0=Math.floor((x-rad)/CS), c1=Math.floor((x+rad)/CS), r0=Math.floor((y-rad)/CS), r1=Math.floor((y+rad)/CS);
  var removed=0;
  for(var r=r0;r<=r1;r++){
   for(var c=c0;c<=c1;c++){
    if(!inside(c,r)) continue;
    var i=ix(c,r); if(!snow[i]) continue;
    var dx=c*CS+2-x, dy=r*CS+2-y;
    if(dx*dx+dy*dy<rad*rad){ removed+=snow[i]; snow[i]=0; }
   }
  }
  if(removed){ dirty=true; spawnFall(x,y,Math.min(3,removed)); }
 }

 // a snowball hits and covers everything under a random patch around the click
 function snowball(x,y){
  if(!HOME || !snow) return;
  var R=rnd(40,72), cx=x+rnd(-16,16), cy=y+rnd(-12,12);
  var c0=Math.floor((cx-R)/CS), c1=Math.floor((cx+R)/CS), r0=Math.floor((cy-R)/CS), r1=Math.floor((cy+R)/CS);
  for(var r=r0;r<=r1;r++){
   for(var c=c0;c<=c1;c++){
    if(!inside(c,r)) continue;
    var dx=c*CS+2-cx, dy=r*CS+2-cy;
    if(dx*dx+dy*dy>R*R) continue;
    if(Math.random()<0.15) continue;
    if(supported(c,r+1) && !solid[ix(c,r)]){
     snow[ix(c,r)]=Math.min(MAXH,snow[ix(c,r)]+2+Math.floor(rnd(0,3)));
    }
   }
  }
  dirty=true;
  spawnFall(cx,cy,10);
 }

 function step(t){
  if(!running)return;
  if(t-last<33){ raf=requestAnimationFrame(step); return; }
  var dt=Math.min(0.1,(t-last)/1000); last=t;
  if(t-lastRelax>120){ lastRelax=t; relax(); }
  if(dirty) drawSnow();
  ctx.clearRect(0,0,W,H);
  ctx.drawImage(sCv,0,0,W,H);
  var spr=isDark()?SPR_DARK:SPR_LIGHT;
  for(var k=0;k<flakes.length;k++){
   var f=flakes[k];
   f.py=f.y;
   var dx=f.x-px, dy=f.y-py, dd=dx*dx+dy*dy;
   if(dd<3600){ var d=Math.sqrt(dd)||1; f.vx+=dx/d*0.3; }
   f.vx*=0.96;
   f.s+=f.sp; f.y+=f.vy*60*dt; f.x+=(Math.sin(f.s)*0.3+f.vx)*60*dt;
   f.rot+=f.vr*60*dt;
   if(f.temp){
    if(f.y>H+30 || f.x<-30 || f.x>W+30){ flakes.splice(k,1); k--; continue; }
   } else {
    var c=Math.floor(f.x/CS), r=Math.floor(f.y/CS);
    if(f.y>H+30){ falling(f,rnd(0,W),-20); continue; }
    if(f.y>f.py && supported(c,r+1) && deposit(c,r,1)){ falling(f,rnd(0,W),-20); continue; }
    if(f.x<-30)f.x=W+30; if(f.x>W+30)f.x=-30;
   }
   ctx.save(); ctx.globalAlpha=f.alpha; ctx.translate(f.x,f.y); ctx.rotate(f.rot);
   ctx.drawImage(spr,-f.w/2,-f.w/2,f.w,f.w); ctx.restore();
  }
  raf=requestAnimationFrame(step);
 }
 function start(){ if(running||reduce)return; running=true; last=performance.now(); raf=requestAnimationFrame(step); }
 function stop(){ running=false; cancelAnimationFrame(raf); if(ctx) ctx.clearRect(0,0,W,H); }
 function pointer(e){
  if(px<-900){ px=e.clientX; py=e.clientY; return; }
  px=e.clientX; py=e.clientY;
  if(running) sweep(px,py,14);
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
  if(e.target.closest&&e.target.closest("a,button,input,textarea,select,summary,label,canvas,.ny-orn")) return;
  if(HOME && running){ snowball(e.clientX,e.clientY); return; }
  burst(e.clientX,e.clientY);
 });

 // init
 sprites();
 if(HOME){
  cv=document.createElement("canvas"); cv.className="ny-snow"; cv.setAttribute("aria-hidden","true");
  document.body.appendChild(cv); ctx=cv.getContext("2d");
  sCv=document.createElement("canvas"); sCtx=sCv.getContext("2d");
  var svgStaff="<svg xmlns='http://www.w3.org/2000/svg' width='24' height='40' viewBox='0 0 24 40'><path d='M12 39V13q0-10 8-10q6 0 4 6' fill='none' stroke='#8a5a2b' stroke-width='3' stroke-linecap='round'/><path d='M12 39V13' stroke='#e07a2e' stroke-width='1' opacity='.7'/></svg>";
  var cs=document.createElement("style");
  cs.textContent="body[data-snow]{cursor:url(\"data:image/svg+xml,"+encodeURIComponent(svgStaff)+"\") 4 36, auto}body[data-snow] a,body[data-snow] button,body[data-snow] summary,body[data-snow] label{cursor:pointer}";
  document.head.appendChild(cs);
 }
 size(); fsize();
 window.addEventListener("resize",function(){ size(); fsize(); if(HOME){ make(); rebuildSolid(); } });
 if(HOME){
  make();
  rebuildSolid();
  window.addEventListener("load",rebuildSolid);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(rebuildSolid);
  window.addEventListener("scroll",function(){
   if(!snow) return;
   snow.fill(0); dirty=true;
   clearTimeout(scrollT); scrollT=setTimeout(rebuildSolid,250);
  },{passive:true});
  window.addEventListener("pointermove",pointer,{passive:true});
  window.addEventListener("pointerleave",function(){ px=py=-999; });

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
