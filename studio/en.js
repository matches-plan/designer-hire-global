export const meta=[
{title:'Through the Viewfinder',label:'Reframe the can',bg:'#abdfd2'},
{title:'The Nameless Parcel',label:'Mix the ink',bg:'#ffcfab'},
{title:'Beyond the Numbers',label:'Build the chart',bg:'#c9cdfc'}]
export function build(T,root,i){
 const ink='#211947',cream='#fff6db',orange='#ff5313',pi=Math.PI,s=Math.sin,c=Math.cos
 function add(p,m,x=0,y=0,z=0){p.add(m);m.position.set(x,y,z);return m}
 const group=(p,...v)=>add(p,new T.Group(),...v)
 const mesh=(p,g,color,...v)=>add(p,new T.Mesh(g,new T.MeshStandardMaterial({color,roughness:.42})),...v)
 const box=(p,col,w,h,d,...v)=>mesh(p,new T.BoxGeometry(w,h,d),col,...v)
 const disc=(p,col,r,d,...v)=>mesh(p,new T.CylinderGeometry(r,r,d,64),col,...v)
 function label(p,txt,col,w,h,x,y,z,bg){
 let a=document.createElement('canvas');a.width=512;a.height=192
 let ctx=a.getContext('2d')
 if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,512,192)}
 ctx.fillStyle=col;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 148px Arial';ctx.fillText(txt,256,104,480)
 let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
 return add(p,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,alphaTest:.1})),x,y,z)
 }
 const step=(a,b,u)=>T.MathUtils.smoothstep(u,a,b)
 const stage=group(root)
 if(i===3){
 let can=group(stage),frame=group(stage,0,0,.93)
 let points=[[.55,-1.3],[.6,-1.26],[.67,-1.12],[.68,-1.05],[.68,1.04],[.66,1.1],[.58,1.23],[.58,1.3]]
 mesh(can,new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),96),orange)
 for(let sign of [-1,1]){
 disc(can,'#bebdba',.58,.05,0,1.28*sign)
 let rim=mesh(can,new T.TorusGeometry(.576,.037,14,72),'#eeeff4',0,1.3*sign)
 rim.rotation.x=pi/2;rim.material.metalness=.45
 }
 let tab=mesh(can,new T.TorusGeometry(.11,.039,10,32),ink,0,1.33,0)
 tab.rotation.x=pi/2;tab.scale.y=1.7
 label(can,'POP',cream,1.06,.62,0,.39,.693)
 label(can,'CITRUS',cream,.7,.16,0,-.91,.69)
 let fruit=group(can,0,-.31,.69)
 disc(fruit,cream,.36,.025).rotation.x=pi/2
 for(let n=0;n<8;n++)mesh(fruit,new T.RingGeometry(.04,.31,12,1,n*pi/4,.69),'#ffa914',0,0,.02)
 let bars=[]
 for(let j of [-1,1]){
 bars.push([j,box(frame,ink,1,.037,.04),box(frame,ink,.037,1,.04)])
 }
 return(t,u)=>{
 let a=step(.2,.5,u),b=step(.53,.8,u),w=4.72-1.57*a-.99*b,h=2.7+.45*a+.69*b
 for(let [j,l,r] of bars){l.position.y=j*h/2;l.scale.x=w;r.position.x=j*w/2;r.scale.y=h}
 can.position.set(1.14*(1-a),.05*s(t*19),0)
 can.rotation.set(.16+.08*s(t*17),.22*s(t*18),-.18+.16*a)
 can.scale.setScalar(.86+.17*a+.14*b)
 fruit.rotation.z=t*8
 }
 }
 if(i===4){
 let pack=group(stage),card=group(stage),petals=[]
 box(pack,'#ce864b',2.84,2.6,2)
 box(pack,'#f1bd7f',.47,.018,2,0,1.31,0)
 box(pack,'#f1bd7f',.47,.43,.018,0,1.09,1)
 box(pack,'#734226',.018,.01,2,0,1.325,0)
 for(let j of [-1,1])box(pack,'#a56639',.012,2.6,.02,1.33*j,0,1)
 box(card,'#fffdf2',1.82,2.52,.07)
 function mark(p,x,y,z,r){
 let g=group(p,x,y,z)
 for(let k=0;k<4;k++){
 let a=k*pi/2
 let m=mesh(g,new T.SphereGeometry(.37*r,32,18),ink,.45*r*c(a),.45*r*s(a),0)
 m.scale.set(1.42,.83,.27);m.rotation.z=a+.45;petals.push(m)
 }
 return g
 }
 let bloom=mark(pack,0,-.14,1.04,.92)
 mark(card,-.46,.75,.05,.36)
 label(card,'PRIORITY',ink,.72,.22,.38,.75,.05)
 for(let j=0;j<4;j++)box(card,ink,1.38-.14*j,.046,.01,-.07*j,.2-.15*j,.05)
 for(let j=0;j<34;j++)box(card,ink,.008+.027*Math.abs(c(j*21)),.42,.01,-.735+j*.044,-.81,.05)
 return(t,u)=>{
 let a=step(.14,.4,t),b=step(.48,.76,t)
 pack.scale.setScalar(.001+.999*a)
 bloom.scale.setScalar((1.4-.4*a)/pack.scale.x)
 bloom.rotation.z=(1-a)*pi+.13*s(14*t)
 pack.rotation.y=-.39*a+.12*s(t*15)
 pack.rotation.x=.24*a
 pack.position.x=-1.04*b
 card.position.set(1.46,.09*s(t*16),1.06)
 card.rotation.z=-.11+.05*c(t*19)
 card.scale.setScalar(.001+b*.98)
 petals.forEach(m=>m.material.color.setHSL(.65+.32*u,.85,.145))
 }
 }
 let data=[24,32,40,60],bars=[],lines=[]
 for(let k=0;k<4;k++){
 let g=group(stage,(k-1.5)*1.21,-1.54,0)
 let bar=box(g,k===3?'#ff5326':'#5341c7',.94,1,.83)
 label(g,'Q'+(k+1),ink,.74,.39,0,-.33,.44)
 let num=label(g,String(data[k]),ink,.82,.51,0,0,.44)
 bars.push({bar,num})
 }
 for(let j=0;j<6;j++)lines.push(label(stage,'18   12   24   36   19   28   03   25', '#7876b5',4.73,.3,0,1.76-j*.39,-.64))
 let banner=label(stage,'Q4   +20',cream,3.54,.76,0,1.88,.25,ink)
 label(stage,'SAMPLE DATA',ink,1.28,.2,0,-2.28,.25)
 return(t,u)=>{
 let a=step(.23,.49,u),b=step(.6,.8,u)
 lines.forEach((l,k)=>{l.material.opacity=1-a;l.position.x=.12*s(t*19+k)})
 banner.scale.setScalar(.001+b)
 stage.rotation.y=.13*s(t*11)
 bars.forEach(({bar,num},k)=>{
 let f=step(.31+.047*k,.55+.055*k,u)
 let h=.13+f*data[k]*.042
 bar.scale.y=h;bar.position.y=h/2;num.position.y=h+.31-.22*f
 num.position.z=.51;num.material.color.set(f>.72?cream:ink)
 num.position.y-=.38*f
 })
 }
}
