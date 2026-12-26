'use strict';
const palettes={
 warm:{name:'GOLDEN HOUR',sky:['#c78056','#efc894'],sun:'#fff1be',far:'#b56b64',mid:'#7f6877',near:'#293d5b',land:'#546b64',house:'#d2b78a',roof:'#a33e47',path:'#e5b97d',tree:'#273f43',water:['#556c88','#e1ac81'],bright:'#f9cc77',shadow:'#20374d'},
 cool:{name:'BLUE HOUR',sky:['#1c3157','#7ca1ca'],sun:'#e3d7b1',far:'#697cb1',mid:'#383e77',near:'#152b47',land:'#273e56',house:'#839bb7',roof:'#474b83',path:'#526a87',tree:'#152a3e',water:['#436893','#a2b8d1'],bright:'#eac27d',shadow:'#13213c'},
 muted:{name:'MUTED TONES',sky:['#a7aaa1','#ded3b8'],sun:'#eee4c5',far:'#a5a197',mid:'#777c79',near:'#46534f',land:'#778578',house:'#c1bba4',roof:'#8f726c',path:'#b8aa93',tree:'#47584f',water:['#869a94','#b9c5b7'],bright:'#d2c3a5',shadow:'#3b4745'}
};
const $=id=>document.getElementById(id);
function paint(canvas,mode){
 const p=palettes[mode],c=canvas.getContext('2d'),w=canvas.width,h=canvas.height; c.setTransform(w/640,0,0,h/540,0,0);c.clearRect(0,0,640,540);
 const poly=(fill,points)=>{c.fillStyle=fill;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
 const grd=(x1,y1,x2,y2,stops)=>{let g=c.createLinearGradient(x1,y1,x2,y2);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g};
 c.fillStyle=grd(0,0,0,275,p.sky);c.fillRect(0,0,640,540);
 c.fillStyle=p.sun;c.beginPath();c.arc(445,118,49,0,Math.PI*2);c.fill();
 c.globalAlpha=.2;c.fillStyle=p.sun;c.beginPath();c.arc(445,118,60,0,Math.PI*2);c.fill();c.globalAlpha=1;
 c.fillStyle=p.sun;c.globalAlpha=.16;for(let i=0;i<6;i++)c.fillRect(43+i*90,83+i%2*21,50+i*7,3);c.globalAlpha=1;
 poly(p.far,[[0,230],[60,188],[111,125],[162,180],[212,145],[265,209],[340,158],[403,213],[477,159],[544,209],[605,170],[640,190],[640,350],[0,350]]);
 poly(p.mid,[[0,245],[80,200],[148,239],[229,187],[298,240],[345,203],[429,269],[518,222],[640,248],[640,363],[0,363]]);
 c.fillStyle=grd(0,265,0,540,p.water);c.fillRect(0,285,640,255);
 poly(p.near,[[0,259],[68,245],[108,263],[159,247],[223,284],[283,293],[336,318],[287,365],[178,378],[103,420],[0,470]]);
 poly(p.land,[[640,254],[568,269],[530,294],[439,310],[406,349],[434,379],[536,393],[640,435],[640,540],[360,540],[316,481],[355,419],[420,392],[460,366],[490,325],[640,278]]);
 c.globalAlpha=.25;for(let i=0;i<20;i++){c.fillStyle=(i%3===0?p.sun:p.near);let x=(i*137)%452,y=290+(i*31)%195;c.fillRect(x,y,(i*17)%91+16,2)}c.globalAlpha=1;
 poly(p.path,[[638,540],[489,540],[431,494],[428,444],[471,410],[498,373],[555,373],[516,426],[492,475],[535,515]]);
 const house=(x,y,s)=>{c.fillStyle=p.house;c.fillRect(x,y,s*1.15,s*.72);poly(p.shadow,[[x+s*.74,y],[x+s*1.15,y],[x+s*1.15,y+s*.72],[x+s*.74,y+s*.72]]);poly(p.roof,[[x-s*.12,y],[x+s*.36,y-s*.48],[x+s*1.25,y],[x+s*.74,y]]);c.fillStyle=p.shadow;c.fillRect(x+s*.28,y+s*.3,s*.18,s*.42);c.fillStyle=p.bright;c.fillRect(x+s*.06,y+s*.22,s*.14,s*.13);c.fillRect(x+s*.78,y+s*.24,s*.15,s*.13);};
 house(498,323,68);house(572,291,38);house(548,301,25);
 const tree=(x,y,s)=>{c.fillStyle=p.tree;c.fillRect(x-3*s,y-50*s,6*s,50*s);for(let i=0;i<3;i++)poly(p.tree,[[x,y-(97-i*20)*s],[x-(20+i*7)*s,y-(48-i*17)*s],[x+(20+i*7)*s,y-(48-i*17)*s]])};
 tree(39,435,1.75);tree(104,395,1.05);tree(150,376,.72);tree(629,408,1.45);tree(589,361,.66);
 poly(p.shadow,[[0,495],[115,467],[175,482],[222,516],[315,540],[0,540]]);
 // Subtle deterministic surface marks, with no external image assets.
 let rand=123456;const rnd=()=>((rand=(rand*1664525+1013904223)>>>0)/4294967296);
 c.globalAlpha=.13;for(let i=0;i<1800;i++){let x=rnd()*640,y=rnd()*540;c.fillStyle=rnd()>.5?p.bright:p.shadow;c.fillRect(x,y,1+rnd()*3,.7+rnd()*1.3)}c.globalAlpha=1;c.setTransform(1,0,0,1,0,0);
}
function hsv(r,g,b){r/=255;g/=255;b/=255;let mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,h=0;if(d){if(mx===r)h=60*((g-b)/d%6);else if(mx===g)h=60*((b-r)/d+2);else h=60*((r-g)/d+4)}return [(h+360)%360,mx?d/mx:0,mx]}
function hex(r,g,b){return '#'+[r,g,b].map(n=>Math.round(n).toString(16).padStart(2,'0')).join('').toUpperCase()}
function analyze(canvas){let c=canvas.getContext('2d',{willReadFrequently:true}),{width:w,height:h}=canvas,dat=c.getImageData(0,0,w,h).data,bins=new Map,px=0;let step=Math.max(1,Math.floor(Math.sqrt(w*h/70000)));for(let y=0;y<h;y+=step)for(let x=0;x<w;x+=step){let q=(y*w+x)*4,r=dat[q],g=dat[q+1],b=dat[q+2];if(dat[q+3]<100)continue;let [hh,s,v]=hsv(r,g,b);let k=Math.round(hh/5)%72+':'+Math.round(s*20)+':'+Math.round(v*5);let o=bins.get(k)||{n:0,r:0,g:0,b:0,hs:0,hc:0,s:0,v:0};o.n++;o.r+=r;o.g+=g;o.b+=b;o.hs+=Math.sin(hh*Math.PI/180);o.hc+=Math.cos(hh*Math.PI/180);o.s+=s;o.v+=v;bins.set(k,o);px++}return [...bins.values()].map(o=>({n:o.n,r:o.r/o.n,g:o.g/o.n,b:o.b/o.n,h:(Math.atan2(o.hs,o.hc)*180/Math.PI+360)%360,s:o.s/o.n,v:o.v/o.n,weight:o.n/Math.max(1,px)})).sort((a,b)=>b.n-a.n)}
function wheel(canvas,bins){let c=canvas.getContext('2d'),w=canvas.width,h=canvas.height,x=w/2,y=h/2,R=Math.min(w,h)*.398; c.clearRect(0,0,w,h);c.fillStyle='#151b26';c.fillRect(0,0,w,h);for(let i=0;i<360;i+=2){const theta=(i-150)*Math.PI/180, theta2=(i+2.2-150)*Math.PI/180;c.beginPath();c.arc(x,y,R+8,theta,theta2);c.lineWidth=7;c.strokeStyle='hsl('+i+',57%,58%)';c.stroke()}for(let f of [.25,.5,.75,1]){c.strokeStyle='#58678265';c.lineWidth=1;c.beginPath();c.arc(x,y,R*f,0,Math.PI*2);c.stroke()}for(let i=0;i<360;i+=30){let a=(i-150)*Math.PI/180;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*R,y+Math.sin(a)*R);c.strokeStyle='#47546c5c';c.stroke()}c.font='13px system-ui';c.textAlign='center';c.textBaseline='middle';for(let [hh,label] of [[0,'R'],[60,'Y'],[120,'G'],[180,'C'],[240,'B'],[300,'M']]){let a=(hh-150)*Math.PI/180;c.fillStyle='#a0acc2';c.fillText(label,x+Math.cos(a)*(R+25),y+Math.sin(a)*(R+25))}
 let max=bins[0]?.n||1;for(let b of [...bins].reverse().slice(-380)){let a=(b.h-150)*Math.PI/180,radius=2.5+Math.sqrt(b.n/max)*12; c.beginPath();c.arc(x+R*b.s*Math.cos(a),y+R*b.s*Math.sin(a),radius,0,Math.PI*2);c.fillStyle=hex(b.r,b.g,b.b);c.fill();c.lineWidth=.8;c.strokeStyle='#e3e9f174';c.stroke()}
}
function choose(bins){let out=[];const sorted=[...bins].sort((a,b)=>(b.n*(.35+b.s)*(.55+b.v))-(a.n*(.35+a.s)*(.55+a.v)));for(let b of sorted){if(out.every(o=>Math.hypot(o.r-b.r,o.g-b.g,o.b-b.b)>50)){out.push(b);if(out.length===8)break}}return out}
function drawSwatches(target,bins,small=false){target.textContent='';for(let b of choose(bins)){let color=hex(b.r,b.g,b.b);let sw=document.createElement('i');sw.style.background=color;if(small){sw.title=color;target.append(sw)}else{let btn=document.createElement('button');btn.className='swatch';btn.append(sw,document.createTextNode(color));btn.setAttribute('aria-label','Copy '+color);btn.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(color);$('status').textContent=(document.documentElement.lang==='ja'?'コピー: ':'Copied: ')+color}catch{$('status').textContent=color}});target.append(btn)}}}
function update(mode){paint($('sample'),mode);let bins=analyze($('sample'));wheel($('map'),bins);drawSwatches($('swatches'),bins);$('sampleName').textContent=palettes[mode].name;$('status').textContent='';document.querySelectorAll('.tab').forEach(b=>{b.classList.toggle('active',b.dataset.mode===mode);b.setAttribute('aria-pressed',String(b.dataset.mode===mode))})}
paint($('heroArt'),'warm');let heroBins=analyze($('heroArt'));wheel($('heroMap'),heroBins);drawSwatches($('heroSwatches'),heroBins,true);update('warm');
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>update(b.dataset.mode)));
$('file').addEventListener('change',async(e)=>{let f=e.target.files[0];if(!f)return;let u=URL.createObjectURL(f);try{let im=new Image;im.src=u;await im.decode();let cv=$('sample'),ctx=cv.getContext('2d'),s=Math.min(cv.width/im.width,cv.height/im.height),w=im.width*s,h=im.height*s;ctx.clearRect(0,0,cv.width,cv.height);ctx.drawImage(im,(cv.width-w)/2,(cv.height-h)/2,w,h);let bins=analyze(cv);wheel($('map'),bins);drawSwatches($('swatches'),bins);$('sampleName').textContent='CUSTOM IMAGE';$('status').textContent='';document.querySelectorAll('.tab').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')})}catch{$('status').textContent=document.documentElement.lang==='ja'?'画像を読み込めませんでした。':'Could not load this image.'}finally{URL.revokeObjectURL(u);e.target.value=''}});
function setLanguage(lang){document.documentElement.lang=lang;$('lang').textContent=lang==='ja'?'EN':'日本語';$('lang').setAttribute('aria-label',lang==='ja'?'English':'日本語');try{localStorage.setItem('gamut-lens-site-lang',lang)}catch{}}
$('lang').addEventListener('click',()=>setLanguage(document.documentElement.lang==='ja'?'en':'ja'));try{let lang=localStorage.getItem('gamut-lens-site-lang');if(lang==='en')setLanguage('en')}catch{}

