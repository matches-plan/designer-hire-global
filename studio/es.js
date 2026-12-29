export const meta=[
{bg:'#a5decf',label:'Elegir bebida',title:'La carta que se lee'},
{bg:'#281440',label:'Ajustar el ritmo',title:'El ritmo del cartel'},
{bg:'#ffd6ae',label:'Abrir las capas',title:'Del boceto al espacio'}]
export function build(T,root,i){
const tau=Math.PI*2, W='#fff3ce',D='#12443d',R='#fc4a32',Y='#d6fc45',B='#291533'
function at(p,o,x=0,y=0,z=0){p.add(o);o.position.set(x,y,z);return o}
function mesh(p,g,c,...v){return at(p,new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.33,side:T.DoubleSide})),...v)}
function box(p,w,h,d,c,...v){return mesh(p,new T.BoxGeometry(w,h,d),c,...v)}
function disc(p,r,h,c,...v){return mesh(p,new T.CylinderGeometry(r,r,h,80),c,...v)}
function ring(p,r,d,c,...v){return mesh(p,new T.TorusGeometry(r,d,12,96),c,...v)}
function type(p,s,w,h,c,...v){
const a=document.createElement('canvas');a.width=1024;a.height=Math.ceil(1024*h/w)
let ctx=a.getContext('2d');ctx.font='900 '+a.height*.95+'px Arial';ctx.fillStyle=c;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,512,a.height*.54,1000)
let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
return at(p,new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false})),...v)}
const g=at(root,new T.Group())
if(i===6){
const cup=mesh(g,new T.LatheGeometry([[0,-1],[.69,-1],[.74,-.96],[.74,-.86],[.96,-.79],[1.14,-.61],[1.27,-.35],[1.39,.29],[1.41,.77],[1.39,.81],[1.32,.81],[1.3,.76],[1.28,.3],[0,.3]].map(v=>new T.Vector2(...v)),100),R)
let handle=ring(g,.56,.135,R,1.44,.02,0)
disc(g,1.99,.105,W,0,-1.05,0)
ring(g,1.95,.08,W,0,-.99,0).rotation.x=tau/4
ring(g,1.76,.021,D,0,-.99,0).rotation.x=tau/4
let top=disc(g,1.31,.04,'#995522',0,.68,0)
ring(g,1.15,.04,'#edbb7a',0,.71,0).rotation.x=tau/4
let h=new T.Shape()
h.moveTo(0,-.75);h.bezierCurveTo(-1.85,.54,-.34,1,0,.4);h.bezierCurveTo(.34,1,1.85,.54,0,-.75)
mesh(g,new T.ShapeGeometry(h,36),W,0,.716,0).rotation.x=-tau/4
let sign=at(root,new T.Group(),0,-1.72,.99)
box(sign,4.08,.76,.12,D)
let opts=[['Latte','3,50 €',R,'#994318'],['Matcha','4,20 €','#ff94ac','#769d2e'],['Moca','3,90 €','#2876c5','#551e10']].map(([n,m,c,b])=>[type(sign,n,1.73,.47,W,-1,0,.07),type(sign,m,1.45,.45,Y,1.04,0,.07),c,b])
return(t,u)=>{
let j=Math.round(2*u)
opts.forEach(([a,b],k)=>a.visible=b.visible=k===j)
cup.material.color.set(opts[j][2]);handle.material.color.copy(cup.material.color);top.material.color.set(opts[j][3])
g.position.y=.5+.09*Math.sin(t*tau*3)
g.rotation.set(.48+.18*Math.sin(t*tau),.3*Math.sin(t*tau*2)+.4*u,-.13)
}}
if(i===7){
disc(g,1.51,.21,'#100919').rotation.x=tau/4
for(let a=0;a<13;a++)ring(g,.76+.056*a,.011,a%4?'#433350':'#9158df',0,0,.11)
disc(g,.69,.08,R,0,0,.13).rotation.x=tau/4
ring(g,.59,.014,W,0,0,.18)
let bars=Array.from({length:88},(_,k)=>{
let a=k*tau/88,o=at(g,new T.Group())
o.rotation.z=a
return box(o,.082,1,.22,[Y,Y,'#aa6afe',R,R,'#ff9bc4'][Math.floor(k/6)%6],0,1.65,0)})
type(root,'PULSO',2.55,.77,Y,0,.02,.47)
type(root,'F E S T',1,.21,W,0,-.38,.42)
return(t,u)=>{
let e=(.38+.62*u)*(.26+.74*Math.exp(-Math.pow((t-.47)*6,2)))
bars.forEach((o,k)=>{
let a=k*tau/88,l=.11+.97*e*(.5+.32*Math.sin(a*7+t*55)+.18*Math.cos(a*13-t*32+u*22))
o.scale.y=l;o.position.y=1.56+l/2})
g.rotation.set(.12+.15*Math.sin(t*14),.24*Math.cos(t*10),t*2+u*.6)
}}
let back=at(g,new T.Group()),front=at(g,new T.Group()),roof=at(g,new T.Group())
box(back,4,3.83,.18,W)
for(let k=-6;k<=6;k++){
box(back,3.99,.012,.01,'#c8aa84',0,k*.3,.1)
box(back,.012,3.8,.01,'#c8aa84',k*.3,0,.1)}
box(front,4.2,.24,.74,D,0,-1.82,0)
for(let [x,w] of [[-.69,2.32],[1.24,1.19]]){
box(front,w,2.61,.23,D,x,-.4,0)
box(front,w-.24,2.33,.09,'#70b6bd',x,-.39,.13)
for(let a of [-.09,.09])box(front,.05,.75,.04,W,x+a,-.18,.2).rotation.z=-.49}
box(front,2.19,.54,.13,D,-.69,-1.4,.21)
box(front,.09,.37,.14,'#ffc432',.9,-.55,.25)
box(front,3.86,.85,.25,D,0,1.45,0)
type(front,'BIENVENIDOS',3.24,.47,W,0,1.45,.14)
let stripes=[]
for(let k=-5;k<=5;k++){
let x=k*.36
let a=box(roof,.36,.12,1.11,W,x,.82,.43);a.rotation.x=.39
let b=disc(roof,.18,.14,W,x,.61,.94);b.rotation.x=tau/4
if(k%2)stripes.push(a,b)}
return(t,u)=>{
back.position.z=-.24-1.37*u
roof.position.z=.15+1.12*u
g.rotation.set(.15,-.16-.59*u+.07*Math.sin(t*12),0)
g.position.y=.06*Math.sin(t*15)
g.scale.setScalar(.9)
for(let o of stripes)o.material.color.set(W).lerp(new T.Color(R),T.MathUtils.smoothstep(t,.26,.49))
}
}
