function paint(c,img,i,t,v){
let k=Math.min(4,Math.floor(t/5.5)),p=t/5.5-k,s=stories[i],sin=Math.sin,pi=Math.PI,
cl=x=>Math.min(1,Math.max(0,x)),ease=x=>.5-.5*Math.cos(pi*cl(x)),u=ease(p*2),a=v??(k+u)/5
let [bg,ink,hi]=['fff5ec 582535 c64562','f0f3f6 132a49 005ae6','0b1732 fff9e6 ff775e','ff5514 160c06 fff8bb','102f23 f5e9d4 d1ed88','fafaf9 18212b 0054ae','ffeecb 521d0e b83712','12101c f9ffe8 74ffdf','ffd6b2 232060 aa3021'][i].split(' ').map(x=>'#'+x)
let box=(x,y,w,h,b)=>{c.fillStyle=b;c.fillRect(x,y,w,h)},txt=(m,x,y,z,b=ink,f='Arial',w=1100,wt=700)=>{c.fillStyle=b;c.font=wt+' '+z+'px "'+f+'","Yu Gothic",sans-serif';c.fillText(m,x,y,w)},pic=(x,y,w,h,z=1)=>{let d=img.width/3,r=(d-6)/Math.max(w,h)/z;c.drawImage(img,d*(i%3+.5)-w*r/2,d*(Math.floor(i/3)+.5)-h*r/2,w*r,h*r,x,y,w,h)},circle=(x,y,r,b)=>{c.fillStyle=b;c.beginPath();c.arc(x,y,r,0,pi*2);c.fill()},jp='Yu Gothic',ser='Georgia',mono='Consolas'
c.save();box(0,0,1280,720,bg);c.save();c.beginPath();c.rect(0,76,1280,514);c.clip()
if(i===0){
let summer=v!=null?v:ease((t-10)/2)
pic(0,76,635,514,1.04+.06*sin(t*.55));box(630,76,650,514,'#fff0ee');box(630,76,650*summer,514,'#c7edff')
txt('菓 子 暦',710,148,22,ink,jp);txt(summer>.5?'夏の涼':'春の香',700,356,110,summer>.5?'#0a5872':ink,'Yu Mincho',450,400)
txt(summer>.5?'夏季限定　冷やし餅':'春季限定　さくら餅',710,450,30,ink,jp)
for(let n=0;n<18;n++){c.save();c.translate((n*337+40*sin(t+n))%1260,76+(n*103+t*38)%530);c.rotate(t+n);c.scale(.43,1);circle(0,0,15,summer>.5?'#ffffffbb':'#f8a7bbbc');c.restore()}
}else if(i===1){
pic(825,76,455,514,1+.05*sin(t)**2)
let h=v==null?[2,2,4,6,4][k]:[2,3,4,6][Math.round(v*3)]
txt('展示会準備',55,176,60,ink,jp);txt(h+' h',594,176,75,hi,mono)
for(let j=0;j<5;j++){let x=60+j*146;txt('月火水木金'[j],x,245,24,ink,jp);for(let n=0;n<6;n++)box(x,265+n*48,132,41,n<h&& (v!=null||j/7<p*3+.05)?hi:'#d8dfe9')}
}else if(i===2){
let q=v??ease((t-9)/6),x=1280*q
for(let pass of [0,1]){c.save();if(pass){c.beginPath();c.rect(0,76,x,514);c.clip()}
box(0,76,1280,514,pass?'#142b5a':bg);pic(692,76,588,514,pass?1:1.17)
txt('藍の器展',80,268,104,ink,'Yu Mincho');txt('京都　工芸ギャラリー',86,335,28,ink,jp)
txt('06.12 — 06.21',80,480,pass?72:24,pass?ink:'#7282a0',ser,590);c.restore()}
box(x-3,76,6,514,hi);circle(x,340,19,hi)
if(k==1&&v==null){c.strokeStyle=hi;c.lineWidth=5;c.beginPath();c.ellipse(165,470,135,44,-.08,0,pi*2*u);c.stroke()}
}else if(i===3){
let q=v==null?ease((t-10)/2)+ease((t-15)/2):2*v,w=840-360*Math.min(q,1)-205*Math.max(q-1,0)
txt('ZEST',45,278,136,ink,'Impact',340);txt(['16 : 9','1 : 1','9 : 16'][Math.round(q)],55,378,55,hi,mono)
txt('CITRUS  /  330 ML',55,488,26,ink,mono)
c.save();c.translate(828,332);c.rotate(.025*sin(t));box(-w/2-4,-244,w+8,488,ink);box(-w/2,-240,w,480,'#ec580e');pic(-Math.min(w,480)/2,-240,Math.min(w,480),480,1+.035*sin(t)**2);c.rotate(.33);txt('Z',-33,42,99,hi,'Impact');c.restore()
}else if(i===4){
pic(610,76,670,514,1.01+.03*sin(t*.6)**2)
let color=['#ccff96','#ff9a62','#c9dafa'][Math.round(a*2)]
function mark(x,y,r){c.save();c.translate(x,y);c.rotate(.18*sin(t));for(let j=0;j<6;j++){c.rotate(pi/3);c.save();c.scale(.42,1);circle(0,r*.56,r*.46,color);c.restore()}c.restore()}
mark(300,262,110+15*sin(t));txt('FOLD',157,482,99,ink,ser);txt('SINGLE ORIGIN    /    TEA',152,536,22,color,mono)
if(k>=2||v!=null){mark(828,338,39);txt('FOLD',792,412,24,color,ser)}
if(k>=3){c.save();c.translate(1010,408-40*u);c.rotate(.09);box(0,0,215,138,'#fff9ec');box(10,10,68,68,bg);mark(44,44,26);txt('FOLD',86,54,31,bg,ser);for(let j=0;j<47;j++)box(12+j*4,92,j%3+1,32,bg);c.restore()}
}else if(i===5){
pic(0,76,396,514,1.05+.05*sin(.7*t));box(0,76,396,514,'#10375488');txt('LONDON',38,540,52,'white',ser)
let q=v??ease((t-9)/6)
txt(k>=3?'Orders doubled':'Quarterly orders',451,172,61,ink,'Georgia',760);txt('ILLUSTRATIVE DATA   /   UNITS',454,216,21,hi,mono)
;[40,52,68,80].forEach((n,j)=>{let x=464+192*j,h=n*3*cl(q*2-j*.3);box(x,505-h,133,h,j==3?hi:'#a3bfd9');txt('Q'+(j+1),x,550,28,ink,mono);txt(n+'',x,490-h,36,ink)})
}else if(i===6){
let n=v==null?[0,1,1,2,0][k]:Math.round(a*2)
c.save();c.beginPath();c.arc(316,336,247,0,2*pi);c.clip();pic(65,85,502,502,1.08+.055*sin(t));c.restore()
txt('CASA   /   MADRID',620,163,24,hi,mono)
;['Espresso','Cortado','Café con leche'].forEach((m,j)=>{let y=270+j*110;if(j==n)box(602,y-61,632,87,ink);txt(m,622,y,47,j==n?bg:ink,ser,400,400);txt(['2,00 €','2,50 €','3,20 €'][j],1032,y,j==n?50:36,j==n?bg:ink,ser)})
}else if(i===7){
pic(500,76,780,514,1.02+.06*sin(t*2)**2);box(0,76,1280,514,'#12003266')
let rate=v??[.2,.45,1,.1,.65][k]
for(let j=0;j<89;j++){let h=14+Math.abs(sin(j*.12+t*3)*sin(.44*j-t*2))*(48+rate*240);box(478+j*9,345-h/2,5,h,j%3?hi:'#ff58b1')}
txt('PULSO',38,291,165,hi,'Impact',450);txt('LIBRE',38,440,165,ink,'Impact',430);txt('GUANAJUATO   /   18 OCT',49,535,28,ink,mono)
}else{
let q=v??ease((t-6)/9),spread=v??ease((t-15)/3)
for(let j=0;j<33;j++)box(j*40,76,1,514,'#962b2244');for(let j=0;j<14;j++)box(0,j*40+76,1280,1,'#962b2244')
txt('CASA',62,277,125,ink,ser);txt('SOL',62,401,125,hi,ser);txt('OAXACA    /    FACHADA',65,487,25,ink,mono)
c.save();c.translate(650,95);c.transform(1,-.07*spread,0,1,0,0);c.strokeStyle=ink;c.lineWidth=3;c.strokeRect(0,0,465,468);c.beginPath();c.arc(232,200,106,pi,2*pi);c.lineTo(338,465);c.lineTo(126,465);c.lineTo(126,200);c.stroke()
c.translate(85*spread,28*spread);c.globalAlpha=q;pic(0,0,465,468);c.translate(94*spread,18*spread);box(114,120,236,51,ink);txt('BIENVENIDOS',138,155,25,bg,mono);c.restore()
}
c.restore();txt('Designer Hire',46,49,30);txt(s[0],321,49,28,ink,i<3?jp:ser,630);txt('CONCEPT   /   0'+(i+1),1006,48,23,ink,mono)
c.textAlign='center';txt(s[k+2],640,657,38,ink,i<3?jp:'Arial',1190);box(0,710,1280*t/27.5,10,hi);c.restore()
}
