const hero=document.querySelector(".stage video"),key=hero.nextElementSibling,reduce=matchMedia("(prefers-reduced-motion:reduce)").matches
key.onclick=()=>hero.paused?hero.play():hero.pause()
hero.onplaying=hero.onpause=()=>key.textContent=hero.paused?"▶":"Ⅱ"
key.textContent="▶"
if(!reduce)hero.play().catch(()=>{})
document.querySelectorAll("video").forEach(v=>v.addEventListener("play",()=>document.querySelectorAll("video").forEach(o=>{if(o!==v)o.pause()})))
for(const el of document.querySelectorAll(".episode")){
 const n=+el.dataset.n,o=el.querySelector("output"),btn=[...el.querySelectorAll("button")]
 btn.forEach((b,i)=>b.onclick=()=>{
  btn.forEach(x=>x.setAttribute("aria-pressed",String(x===b)))
  o.textContent=b.dataset.value
  o.style.background=["#fff","#baf6ee","#ffdf63","#d1c4ff"][i]
  if(n===0||n===6)o.style.background="linear-gradient(to right,#8fead4 "+[33,50,67,100][i]+"%,white 0)"
  if(n===5){o.style.fontSize=i?"clamp(32px,6vw,70px)":"22px";o.style.color=i===2?"#6233ec":"#171438"}
  if(!reduce)o.animate([{transform:["rotateY(75deg)","translateZ(-240px) translateX(-15%)","rotateX(-85deg)","rotateY(-75deg)","translateZ(-380px)","scale(.7)","rotateX(65deg)","rotateZ(-8deg) rotateY(50deg)","rotateY(90deg)"][n],opacity:.15},{transform:"rotateX(9deg)",opacity:1}],{duration:480,easing:"ease-out"})
 })
 btn[0].click()
}
