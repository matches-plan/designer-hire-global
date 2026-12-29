export const meta=[
 {bg:'#f9e9dc',label:'季節を選ぶ',title:'花びらから、波紋へ。'},
 {bg:'#c4dfda',label:'制作時間を選ぶ',title:'時間で組み立てる展示ブース'},
 {bg:'#ebdcff',label:'修正前と修正後を比較',title:'日付のための余白'}
]
export function build(T,root,i){
 const group=(p,x=0,y=0,z=0)=>{let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
 const r=group(root),dark=0x172441,white=0xfffaf0,gold=0xffb445,red=0xff4439
 function mesh(p,geo,c,x,y,z){
  let m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.32,metalness:c===gold?.46:.05}))
  m.position.set(x,y,z);p.add(m);return m
 }
 const box=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z)
 function disk(p,c,x,y,z,a,h,front=false){
  let m=mesh(p,new T.CylinderGeometry(a,a,h,64),c,x,y,z)
  if(front)m.rotation.x=Math.PI/2;return m
 }
 function ball(p,c,x,y,z,a,b=a,d=a){
  let m=mesh(p,new T.SphereGeometry(1,24,16),c,x,y,z);m.scale.set(a,b,d);return m
 }
 const ring=(p,c,x,y,z,a,d)=>mesh(p,new T.TorusGeometry(a,d,10,80),c,x,y,z)
 function type(p,s,c,x,y,z,w,h){
  let a=document.createElement('canvas');a.width=1024;a.height=256
  let ctx=a.getContext('2d');ctx.font='900 202px Arial,"Yu Gothic",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=c;ctx.fillText(s,512,132,990)
  let map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace
  let m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
  p.add(m);m.position.set(x,y,z);return m
 }
 const f=x=>Math.max(0,Math.min(1,x)),sin=Math.sin,cos=Math.cos
 if(!i){
  const tint=[],stars=[]
  tint.push(disk(r,0xff97ac,0,0,-1,2.38,.15,true))
  for(let j=0;j<3;j++)ring(r,white,0,0,-.89,1.93+j*.18,.016)
  disk(r,white,0,-1.77,0,1.62,.28);disk(r,gold,0,-1.84,0,1.64,.045)
  let p=group(r,0,-.24)
  let profile=[[0,-1.38],[.83,-1.38],[.97,-1.31],[1,-1.19],[1,.46],[.95,.62],[.8,.76],[.38,.88],[.36,1],[0,1]]
  tint.push(mesh(p,new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),72),0xff97ac,0,0,0))
  disk(p,gold,0,.99,0,.42,.25);disk(p,dark,0,1.36,0,.6,.53)
  for(let j=0;j<40;j++)disk(p,gold,.6*sin(j*.157),1.36,.6*cos(j*.157),.012,.42)
  disk(p,white,0,-.36,.96,.68,.14,true);ring(p,gold,0,-.36,1.04,.6,.023)
  for(let j=0;j<6;j++)ball(group(p,0,-.36,1.05),gold,0,.24,0,.082,.21,.06).parent.rotation.z=j*Math.PI/3
  let titles=['春の香り','夏の香り'].map(s=>type(r,s,'#192841',0,1.81,-.6,2,.56))
  for(let j=0;j<12;j++){
   let g=group(r),flower=group(g),bubble=group(g)
   for(let k=0;k<5;k++)ball(group(flower),white,0,.17,0,.115,.17,.07).parent.rotation.z=k*1.257
   ball(flower,gold,0,0,.04,.09);ball(bubble,0x33acd8,0,0,0,.23);ball(bubble,white,-.07,.08,.2,.046)
   stars.push({g,flower,bubble})
  }
  return(t,u)=>{
   let v=f((u-.34)*4)
   tint.forEach(m=>m.material.color.set(0xff97ac).lerp(new T.Color(0x5de0ed),v))
   titles.forEach((m,j)=>m.visible=j===Math.round(v));p.rotation.y=.32*sin(t*12)
   stars.forEach(({g,flower,bubble},j)=>{
    let a=j*3.14+(j%6-2.5)*.34+.15*sin(8*t)
    g.position.set((2+.3*sin(j*3+t*8))*cos(a),2*sin(a),.56*cos(j+t*8));g.rotation.z=j+t*6
    flower.scale.setScalar(.001+1-v);bubble.scale.setScalar(.001+v)
   })
  }
 }
 if(i===1){
  r.rotation.x=.19
  box(r,dark,0,-1.65,0,4.8,.4,2.8);box(r,white,0,.12,-1.19,4.65,3.24,.22)
  for(let x of [-2.19,2.19])box(r,red,x,.17,-.8,.17,3.38,.83)
  box(r,dark,0,1.88,-.82,4.82,.58,.95)
  let numbers=[2,3,4,6].map(n=>type(r,n+' 時間 / 日','white',0,1.9,-.32,2,.46))
  let bars=numbers.slice(0,0),panel=group(r,.73,.12,-.99),paper=group(r,-1,-.32,.62)
  for(let j=0;j<6;j++)bars.push(box(r,gold,(j-2.5)*.73,-1.64,1.42,.63,.2,.06))
  box(r,red,-1,-.93,.62,1.8,1,.93);type(r,'EXPO','white',-1,-.91,1.1,1.32,.5)
  for(let j=0;j<6;j++)box(paper,j===5?gold:white,0,j*.046,0,1.15,.04,.74).rotation.y=.09*j
  box(panel,dark,0,0,0,2.24,2.63,.11)
  for(let j=0;j<4;j++)disk(panel,[gold,red,white,0x6ddfca][j],-.4+.27*j,.5-.23*j,.09+j*.04,.59,.04,true)
  type(panel,'EXPO','white',0,-.91,.1,1.6,.44)
  return(t,u)=>{
   let n=u<.37?2:u<.49?3:u<.79?4:6
   numbers.forEach((m,j)=>m.visible=[2,3,4,6][j]===n)
   bars.forEach((m,j)=>m.material.color.set(j<n?gold:0x455674))
   panel.scale.y=.001+f((u-.49)*9);paper.scale.y=.001+f(u*5)
   r.rotation.y=.36*cos(7*t)
  }
 }
 function rounded(p,c,w,h,z){
  let a=w/2,b=h/2,d=.27,s=new T.Shape()
  s.moveTo(-a+d,b);s.lineTo(a-d,b);s.quadraticCurveTo(a,b,a,b-d);s.lineTo(a,-b+d);s.quadraticCurveTo(a,-b,a-d,-b);s.lineTo(-a+d,-b);s.quadraticCurveTo(-a,-b,-a,-b+d);s.lineTo(-a,b-d);s.quadraticCurveTo(-a,b,-a+d,b)
  mesh(p,new T.ExtrudeGeometry(s,{depth:.1,bevelThickness:.035,bevelSize:.035,bevelSegments:5}),c,0,0,z)
 }
 rounded(r,dark,2.62,4.67,-.18);rounded(r,white,2.38,4.4,-.02)
 box(r,dark,0,2.02,.12,.7,.14,.04)
 type(r,'ART FAIR','#172441',0,1.55,.17,2.06,.56)
 let art=group(r,0,.04,.22)
 for(let j=0;j<8;j++){
  let a=j*.785
  ball(art,j%2?0x5342ef:gold,.56*cos(a),.56*sin(a),0,.49,.2,.1).rotation.z=a+.42
 }
 disk(art,red,0,0,.05,.29,.15,true)
 let date=type(r,'08.24','#172441',0,-1.28,.19,2,.83),mark=ring(r,red,0,-1.28,.23,.6,.034)
 let chat=group(r,1.34,-.33,.55)
 rounded(chat,red,2.31,.67,0);type(chat,'日付を大きく','white',0,0,.17,2.05,.4)
 box(r,dark,0,-1.99,.15,.95,.052,.02)
 return(t,u)=>{
  let v=f((u-.38)*3),k=f((u-.15)*12)*f((.62-u)*10)
  date.scale.setScalar(.39+.61*v);art.scale.setScalar(1-.34*v)
  art.rotation.z=t*4;art.position.y=.03+.32*v
  mark.scale.set(k,.48*k,1);mark.visible=chat.visible=k>.01
  chat.scale.setScalar(k);r.rotation.y=.27*sin(t*8)
 }
}
