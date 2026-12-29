const first={ja:0,en:3,es:6}[document.documentElement.lang]
const gallery=document.querySelector('.gallery'),atlas=new Image()
atlas.src='../atlas.png'
const options=[['春','夏'],['2 h','3 h','4 h','6 h'],null,['16:9','1:1','9:16'],['Lime','Clay','Iris'],['Q1','Q2','Q3','Q4'],['Espresso','Cortado','Café con leche'],null,null]
const sample=[3,13,13,12,19,19,12,13,21]
let active,frame
for(let n=0;n<3;n++){
 let i=first+n,story=stories[i],file=['film','film2','film3'][n],block=document.createElement('div'),opts=options[i]
 block.className='episode'
 block.innerHTML='<h3>0'+(i+1)+'　'+story[0]+'</h3><video id="'+file+'" controls playsinline preload="none" poster="'+file+'.jpg" src="'+file+'.mp4"></video><a href="'+file+'.mp4">'+story[0]+' ↗</a><details><summary>'+story[1]+'</summary><canvas width="1280" height="720"></canvas><div class="knobs"></div></details>'
 gallery.append(block)
 let video=block.querySelector('video'),fold=block.querySelector('details'),canvas=block.querySelector('canvas'),ctx=canvas.getContext('2d'),panel=block.querySelector('.knobs'),value=0
 video.onplay=()=>{for(const other of document.querySelectorAll('video'))if(other!==video)other.pause();fold.open=false}
 function draw(){if(atlas.naturalWidth)paint(ctx,atlas,i,sample[i],value)}
 atlas.addEventListener('load',draw)
 function set(x){value=x;draw();if(opts)[...panel.children].forEach((el,j)=>el.setAttribute('aria-pressed',Math.round(x*(opts.length-1))===j))}
 fold.ontoggle=()=>{if(fold.open){video.pause();draw()}}
 if(opts)opts.forEach((o,j)=>{let b=document.createElement('button');b.textContent=o;b.onclick=()=>set(j/(opts.length-1));panel.append(b)})
 else{
 let range=document.createElement('input');range.type='range';range.setAttribute('aria-label',story[1]);range.oninput=()=>set(range.value/100);panel.append(range)
 if(i==2){canvas.style.touchAction='pan-y';canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId);canvas.onpointermove=e=>{if(e.buttons){range.value=100*e.offsetX/canvas.clientWidth;range.oninput()}}}
 }
 set(opts?0:.5)
}
