import {stage} from './stage.js'
const language=document.documentElement.lang,start={ja:0,en:3,es:6}[language]
const options=[['春','夏'],['2 h','3 h','4 h','6 h'],null,['16:9','1:1','9:16'],null,['Data','Chart','Headline'],['Latte','Matcha','Moca'],null,null]
const hero=document.querySelector('.stage video')
document.querySelector('.stage button').onclick=()=>hero.paused?hero.play():hero.pause()
hero.onplaying=hero.onpause=()=>hero.nextElementSibling.textContent=hero.paused?'▶':'Ⅱ'
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)hero.play().catch(()=>{})
const {meta}=await import('./'+language+'.js')
for(let n=0;n<3;n++){
 let i=start+n,file=['film','film2','film3'][n],m=meta[n],opts=options[i]
 const block=document.createElement('div')
 block.className='episode'
 block.innerHTML=`<h3>0${i+1}　${m.title}</h3><video id="${file}" controls playsinline preload="none" poster="${file}.jpg?v=3d" src="${file}.mp4?v=3d"></video><a href="${file}.mp4?v=3d">${stories[i][0]} ↗</a><details><summary>3D　/　${m.label}</summary><canvas width="1280" height="720"></canvas><div class="knobs"></div></details>`
 document.querySelector('.gallery').append(block)
 const [video,fold,canvas,panel]=block.querySelectorAll('video,details,canvas,.knobs')
 let model,angle=0,value=.5,target=.5,frame
 video.onplay=()=>{for(let v of document.querySelectorAll('video'))if(v!==video)v.pause();fold.open=false}
 function run(now){
 if(!fold.open)return
 value+=(target-value)*.13
 model.draw(i===4?.16+.6*value:.49+.06*Math.sin(now*.002),value,angle,true)
 frame=requestAnimationFrame(run)
 }
 fold.ontoggle=async()=>{
 cancelAnimationFrame(frame)
 if(!fold.open)return
 video.pause()
 for(let f of document.querySelectorAll('details'))if(f!==fold)f.open=false
 try{model??=await stage(canvas,i);cancelAnimationFrame(frame);frame=requestAnimationFrame(run)}
 catch(e){canvas.replaceWith(document.createTextNode('WebGL 2 — '+e.message))}
 }
 if(opts)opts.forEach((name,j)=>{
 let b=document.createElement('button');b.textContent=name
 b.onclick=()=>{target=i===1?[0,.41,.63,1][j]:j/(opts.length-1);for(let el of panel.children)el.setAttribute('aria-pressed',el===b)}
 panel.append(b);if(j===1)b.click()
 })
 else{
 let s=document.createElement('input');s.type='range';s.setAttribute('aria-label',m.label);s.oninput=()=>target=s.value/100;panel.append(s)
 }
 canvas.style.cssText='touch-action:pan-y;cursor:grab'
 canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId)
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){
 let v=Math.max(0,Math.min(1,e.offsetX/canvas.clientWidth))
 if(i===2||i===8){target=v;panel.firstChild.value=v*100}else angle=(v-.5)*2.7
 }}
}
document.querySelector('[href="#film"]').onclick=()=>document.querySelector('#film').play()
