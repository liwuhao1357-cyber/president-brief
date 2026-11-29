(()=>{
'use strict';
const root=document.querySelector('.hero .visual');if(!root)return;
const canvas=document.createElement('canvas');canvas.width=720;canvas.height=510;canvas.setAttribute('role','img');canvas.setAttribute('aria-label','像素风微缩总统办公室，Q版总统自主走动');canvas.style.cssText='width:100%;height:auto;display:block;aspect-ratio:720/510;image-rendering:pixelated;';const ctx=canvas.getContext('2d');if(!ctx)return;
const old=root.querySelector('img');const bg=document.createElement('canvas');bg.width=720;bg.height=510;const b=bg.getContext('2d');if(!b)return;
const P=(x,y,z)=>[360+(x-y)*17,237+(x+y)*8.5-z*17];
const shade=(hex,f)=>'#'+hex.slice(1).match(/../g).map(v=>Math.max(0,Math.min(255,Math.round(parseInt(v,16)*f))).toString(16).padStart(2,'0')).join('');
function poly(c,points,col){c.fillStyle=col;c.beginPath();for(let i=0;i<points.length;i++){const p=points[i];i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]);}c.closePath();c.fill();}
function face(c,coords,col){poly(c,coords.map(q=>P(...q)),col);}
function box(c,x,y,z,w,d,h,col){const a=P(x,y,z+h),q=P(x+w,y,z+h),r=P(x+w,y+d,z+h),s=P(x,y+d,z+h);poly(c,[q,r,P(x+w,y+d,z),P(x+w,y,z)],shade(col,.69));poly(c,[s,r,P(x+w,y+d,z),P(x,y+d,z)],shade(col,.84));poly(c,[a,q,r,s],shade(col,1.11));}
const wood='#79503b',gold='#d6a042',cream='#e6d5b8',navy='#384f80',white='#f0e3cd';
const objects=[];
const add=(x,y,z,w,d,h,col)=>objects.push({x,y,z,w,d,h,col});
const furniture=(x,y,w,d)=>{add(x,y,0,w,d,.23,wood);add(x+.1,y+.1,.23,w-.2,d-.2,.55,cream);};
function chair(x,y,dir=0,color=navy){add(x,y,0,1.4,1.4,.28,wood);add(x+.08,y+.08,.28,1.24,1.24,.42,color);if(dir===0)add(x,y,.55,1.4,.25,1.1,color);else add(x,y,.55,.25,1.4,1.1,color);add(x+.02,y+1.1,.65,1.36,.24,.2,color);}
function sofa(x,y,dir){if(dir===0){add(x,y,0,3.5,1.45,.25,wood);add(x+.1,y+.1,.25,3.3,1.25,.55,white);add(x,y,.7,3.5,.3,.8,cream);add(x,y+.3,.55,.35,1.1,.5,cream);add(x+3.15,y+.3,.55,.35,1.1,.5,cream);}else{add(x,y,0,1.45,3.5,.25,wood);add(x+.1,y+.1,.25,1.25,3.3,.55,white);add(x,y,.7,.3,3.5,.8,cream);add(x+.3,y,.55,1.1,.35,.5,cream);add(x+.3,y+3.15,.55,1.1,.35,.5,cream);}}
function table(x,y){add(x+.35,y+.35,0,.35,.35,.85,wood);add(x,y,.8,1.1,1.1,.17,wood);add(x+.48,y+.48,.97,.14,.14,.65,gold);add(x+.21,y+.21,1.55,.68,.68,.52,'#f6d58b');}
function plant(x,y){add(x,y,0,.7,.7,.55,'#a85f45');add(x+.27,y+.27,.55,.15,.15,.72,wood);for(const [dx,dy,z,w] of [[-.08,.02,1.05,.65],[.22,-.1,1.27,.65],[.05,.2,1.58,.55],[.3,.26,1.05,.65]])add(x+dx,y+dy,z,w,w,.42,'#678655');}
chair(3,2.2,0);chair(2,8.1,1);chair(8.1,2,0);sofa(3,11,0);sofa(11,3,1);table(1.5,10);table(10,1.5);plant(.7,12);plant(12,.7);
add(4,1.1,0,3.9,2.2,1.45,wood);add(3.85,.95,1.45,4.2,2.5,.23,'#98603c');for(let i=0;i<3;i++)add(4.15+i*1.18,3.31,.25,1.02,.09,.85,'#a16c43');add(4.45,1.55,1.68,.95,.72,.14,'#e8e0c5');add(5.55,1.55,1.68,.95,.72,.1,'#f7eddb');add(6.9,1.35,1.68,.42,.42,.14,gold);add(7.02,1.47,1.82,.12,.12,.55,gold);add(6.73,1.24,2.35,.65,.65,.28,'#4e926b');add(4.2,2.3,1.68,.65,.47,.23,'#a44838');
function wall(c,axis,night){const col=night?'#a79b8d':'#e7d7bf';if(axis===0){box(c,0,-.32,0,14,.32,6.7,col);box(c,0,-.36,6.65,14,.4,.18,cream);}else{box(c,-.32,0,0,.32,14,6.7,col);box(c,-.36,0,6.65,.4,14,.18,cream);}
for(const u of [1.15,5.5,9.85]){const at=(v,z)=>axis===0?[v,.015,z]:[.015,v,z];const panel=(v,z,w,h,color)=>face(c,[at(v,z),at(v+w,z),at(v+w,z+h),at(v,z+h)],color);
panel(u,1.1,3.05,4.5,'#8b6440');panel(u+.14,1.25,2.77,4.18,night?'#344c74':'#a8d5dd');panel(u+.14,1.25,2.77,1.45,night?'#304b49':'#8da86e');for(let j=1;j<=2;j++)panel(u+.14+j*.92,1.25,.07,4.18,'#fff3d5');for(let j=1;j<=3;j++)panel(u+.14,1.25+j*1.04,2.77,.07,'#fff3d5');panel(u-.14,1, .57,4.85,gold);panel(u+2.62,1,.57,4.85,gold);panel(u-.2,5.28,3.45,.65,'#c99438');for(let j=0;j<5;j++){panel(u-.1+j*.09,1,.035,4.3,'#b98534');panel(u+2.67+j*.09,1,.035,4.3,'#b98534');}panel(u-.2,.75,3.45,.14,cream);}
}
function drawRoom(night){b.clearRect(0,0,720,510);const gr=b.createLinearGradient(0,0,0,510);gr.addColorStop(0,night?'#1c2e49':'#f0e3cb');gr.addColorStop(1,night?'#4a526b':'#cabba2');b.fillStyle=gr;b.fillRect(0,0,720,510);
box(b,0,0,-.4,14,14,.4,wood);for(let x=0;x<14;x++)for(let y=0;y<14;y++)face(b,[[x,y,0],[x+.98,y,0],[x+.98,y+.98,0],[x,y+.98,0]],(x+y)%2?'#98704c':'#a77b53');
const ring=(radius,col)=>{const points=[];for(let i=0;i<64;i++){const a=i*Math.PI/32;points.push(P(7+radius*Math.cos(a),7+radius*Math.sin(a),.03));}poly(b,points,col);};ring(6.55,'#2f4266');ring(6.22,'#dbc08a');ring(5.85,'#3d578a');ring(1.45,'#d0ab5e');ring(1.28,'#394e78');
for(let i=0;i<18;i++){const a=i*Math.PI/9;const x=7+1.05*Math.cos(a),y=7+1.05*Math.sin(a);box(b,x-.045,y-.045,.04,.09,.09,.025,'#f4d28b');}
face(b,[[6.6,7,.05],[7,6.55,.05],[7.4,7,.05],[7,7.45,.05]],'#d4ac5c');
wall(b,0,night);wall(b,1,night);
for(const [x,y] of [[2.4,.45],[9.7,.45]]){box(b,x,y,0,.18,.18,5.3,gold);for(let i=0;i<8;i++)box(b,x+.14,y,2.4+i*.3,.72,.12,.3,i%2?'#e9d7be':'#a33d46');box(b,x+.14,y,3.9,.35,.14,.92,navy);}
objects.sort((a,b)=>a.x+a.y+a.w+a.d-b.x-b.y-b.w-b.d).forEach(o=>box(b,o.x,o.y,o.z,o.w,o.d,o.h,o.col));
if(night){b.fillStyle='rgba(25,40,70,.13)';b.fillRect(0,0,720,510);}
}
function character(x,y,phase,dir,mode){const bob=mode==='walk'?Math.abs(Math.sin(phase))*.10:Math.sin(phase*.25)*.025;const p=P(x,y,0);ctx.fillStyle='rgba(18,28,48,.22)';ctx.beginPath();ctx.ellipse(p[0],p[1],13,5,0,0,Math.PI*2);ctx.fill();
const C=(dx,dy,z,w,d,h,col)=>box(ctx,x+dx,y+dy,z+bob,w,d,h,col);const stride=mode==='walk'?Math.sin(phase)*.16:0;
C(-.35,-.19+stride,.03,.27,.45,.35,'#29364f');C(.08,-.19-stride,.03,.27,.45,.35,'#29364f');C(-.38,-.27+stride,0,.32,.53,.13,'#242a36');C(.07,-.27-stride,0,.32,.53,.13,'#242a36');C(-.39,-.26,.35,.78,.62,.68,'#304669');C(-.52,-.15-stride,.42,.18,.29,.48,'#40587c');C(.34,-.15+stride,.42,.18,.29,.48,'#40587c');C(-.51,-.12-stride,.35,.17,.21,.17,'#edbd91');C(.35,-.12+stride,.35,.17,.21,.17,'#edbd91');C(-.49,-.37,1.0,.98,.8,.72,'#efbc90');C(-.52,-.42,1.65,1.04,.91,.22,'#e4b34c');C(-.53,-.37,1.84,.87,.73,.14,'#f6d578');C(-.58,-.36,1.52,.18,.82,.25,'#dca64b');
const front=dir==='x';const F=(u,z,w,h,color)=>{const pts=front?[[x+.5,y+u,z+bob],[x+.5,y+u+w,z+bob],[x+.5,y+u+w,z+h+bob],[x+.5,y+u,z+h+bob]]:[[x+u,y+.44,z+bob],[x+u+w,y+.44,z+bob],[x+u+w,y+.44,z+h+bob],[x+u,y+.44,z+h+bob]];face(ctx,pts,color);};F(-.28,1.36,.13,.10,'#473b35');F(.13,1.36,.13,.10,'#473b35');F(-.24,1.51,.20,.06,'#bc9141');F(.09,1.51,.20,.06,'#bc9141');F(-.09,1.14,.18,.035,'#9e6853');F(-.12,.64,.24,.30,'#f4eadc');F(-.045,.48,.09,.40,'#bd4445');
}
const route=[[4.1,5.1],[7.3,5.1],[9.2,7.2],[8.1,9.3],[5.1,9.3],[4.1,7.4],[4.1,5.1]];let started=performance.now(),lastNight=null,lastFrame=0,raf=0;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function frame(now){if(now-lastFrame<45&&!reduce){raf=requestAnimationFrame(frame);return;}lastFrame=now;const hr=Number(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',hourCycle:'h23'}).format(new Date()));const night=hr<6||hr>=19;if(night!==lastNight){drawRoom(night);lastNight=night;}ctx.drawImage(bg,0,0);const t=reduce?0:(now-started)/1000;const seg=Math.floor(t/7)%(route.length-1),u=t%7;const a=route[seg],d=route[seg+1];const f=Math.min(1,u/5.6);const x=a[0]+(d[0]-a[0])*f,y=a[1]+(d[1]-a[1])*f;character(x,y,t*9,Math.abs(d[0]-a[0])>Math.abs(d[1]-a[1])?'x':'y',u<5.6&&!reduce?'walk':'idle');if(!reduce&&!document.hidden)raf=requestAnimationFrame(frame);}
try{drawRoom(false);frame(performance.now());root.insertBefore(canvas,root.firstChild);if(old)old.style.display='none';root.style.background='none';root.style.aspectRatio='auto';root.style.minHeight='0';const tag=root.querySelector('.tag');if(tag)tag.style.zIndex='1';document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden&&!reduce){lastFrame=0;raf=requestAnimationFrame(frame);}});}catch(e){canvas.remove();if(old)old.style.display='';console.warn('Office animation fallback',e);}
})();