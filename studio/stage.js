import * as T from './three.module.min.js'
const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
export async function stage(canvas,i){
 const lang=['ja','en','es'][Math.floor(i/3)],{build,meta}=await import('./'+lang+'.js'),m=meta[i%3]
 const r=new T.WebGLRenderer({alpha:true,antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1.12,.1,60),rig=new T.Group(),root=new T.Group()
 r.setSize(896,800);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
 scene.add(rig);rig.add(root)
 const light=new T.DirectionalLight(0xfff4df,2.25),rim=new T.DirectionalLight(0xe0efff,2)
 light.position.set(-4,7,5);rim.position.set(4,3,-4);light.castShadow=true;light.shadow.mapSize.set(1024,1024)
 scene.add(light,rim,new T.HemisphereLight(0xffffff,0xffe8e2,1.65))
 const tick=build(T,root,i)
 root.traverse(o=>{if(o.isMesh&&!o.material.transparent)o.castShadow=o.receiveShadow=true})
 const c=canvas.getContext('2d'),bg=new T.Color(m.bg),dark=bg.r*.3+bg.g*.6+bg.b*.1<.26,ink=dark?'#fff9ee':'#161926'
 const flip=[2,4,8].includes(i),cx=flip?375:905,x=flip?755:60
 const serif=[0,4,6,8].includes(i),face=i<3?'Yu Gothic, sans-serif':serif?'Georgia,serif':'Bahnschrift,Arial'
 function draw(t,u,angle=0,live=false){
 const q=Math.min(4,Math.floor(t*5)),d=t*5-q,sec=t*27.5
 tick(t,u)
 rig.rotation.y=angle+.12*Math.sin(t*Math.PI*2+i)
 cam.position.set(0,1+.45*Math.cos(6*t+i),10.7+.42*Math.sin(t*10+i)-.9*(1-smooth(t*7)));cam.lookAt(0,0,0)
 r.render(scene,cam)
 c.fillStyle=m.bg;c.fillRect(0,0,1280,720)
 const gradient=c.createRadialGradient(cx,280,10,cx,330,860);gradient.addColorStop(0,'#ffffff42');gradient.addColorStop(1,'#00051a0d');c.fillStyle=gradient;c.fillRect(0,0,1280,720)
 c.save();c.translate(cx,610);c.scale(1,.12);let g=c.createRadialGradient(0,0,0,0,0,270);g.addColorStop(0,'#130a2436');g.addColorStop(1,'#130a2400');c.fillStyle=g;c.fillRect(-270,-270,540,540);c.restore()
 c.drawImage(r.domElement,cx-390,12,780,696)
 c.fillStyle=ink
 function text(s,a,b,size,font='Arial',width=460){c.font='bold '+size+'px '+font;c.fillText(s,a,b,width)}
 text('Designer Hire',56,62,29);text('0'+(i+1)+'    /    09',1118,61,21)
 text(m.title,x,213,26,face)
 c.globalAlpha=.5;c.fillRect(x,241,450,1);c.globalAlpha=1
 let lines=[],line='',size=i<3?42:49
 c.font='bold '+size+'px '+face
 for(let w of stories[i][q+2].split(i<3?'':' ')){
 let next=line+(line&&i>=3?' ':'')+w
 if(c.measureText(next).width>453&&!/^[。、？]/.test(w)){lines.push(line);line=w}else line=next
 } lines.push(line)
 c.save();let k=live?1:smooth(d*7);c.globalAlpha=k;c.translate(0,(1-k)*25)
 lines.forEach((s,j)=>text(s,x,316+j*58,size,face));c.restore()
 if(q===4)text('designer-hire.com   ↗',x,580,28)
 else {for(let j=0;j<5;j++){c.globalAlpha=q===j?1:.2;c.fillRect(x+j*47,561,40,6)}c.globalAlpha=1}
 text(live?m.label:['架空の制作例','CONCEPT STUDY','EJEMPLO FICTICIO'][Math.floor(i/3)],56,671,20,face)
 c.globalAlpha=.25;c.fillRect(600,663,620,3);c.globalAlpha=1;c.fillRect(600,663,620*(live?u:t),4)
 }
 return {draw,m}
}
