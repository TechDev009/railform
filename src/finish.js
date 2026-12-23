import * as T from 'three'
import {paint} from './workshop.js'

function texture(size,draw){
  const c=document.createElement('canvas')
  c.width=c.height=size
  let state=15436
  const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
  draw(c.getContext('2d'),size,random)
  const map=new T.CanvasTexture(c)
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=8
  return map
}
const weave=texture(512,(ctx,n,rand)=>{
  ctx.fillStyle='#e1e5e6';ctx.fillRect(0,0,n,n)
  for(let y=0;y<n;y+=32)for(let x=0;x<n;x+=32){
    ctx.strokeStyle='#bfc5c6';ctx.lineWidth=1.6
    ctx.beginPath()
    ctx.moveTo(x,y+14);ctx.lineTo(x+16,y+3);ctx.lineTo(x+32,y+14);ctx.stroke()
    ctx.fillStyle='#f4f4f4';ctx.fillRect(x+15,y+15,4,6)
  }
  for(let i=0;i<49000;i++){
    ctx.fillStyle=rand()>.5?'#18181832':'#ffffff55'
    ctx.fillRect(rand()*n,rand()*n,1.6,3)
  }
  for(let y=0;y<n;y+=4){ctx.fillStyle='#39393922';ctx.fillRect(0,y,n,1)}
})
const grain=texture(512,(ctx,n,rand)=>{
  ctx.fillStyle='#c2956a';ctx.fillRect(0,0,n,n)
  for(let i=0;i<1300;i++){
    const y=rand()*n
    ctx.strokeStyle=rand()<.5?'#552f1611':'#ffe4bf21'
    ctx.lineWidth=.3+rand()*2
    ctx.beginPath();ctx.moveTo(0,y)
    ctx.bezierCurveTo(175,y+rand()*16,308,y-rand()*16,512,y);ctx.stroke()
  }
})
const speckle=texture(512,(ctx,n,rand)=>{
  ctx.fillStyle='#7f8584';ctx.fillRect(0,0,n,n)
  for(let i=0;i<35000;i++){
    ctx.fillStyle=rand()>.5?'#151d2166':'#f8f2e057'
    ctx.fillRect(rand()*n,rand()*n,rand()*3,rand()*3)
  }
  const grad=ctx.createLinearGradient(0,0,0,n)
  for(const [p,c] of [[0,'#0009'],[.4,'#0007'],[.45,'#0000'],[.55,'#0000'],[.6,'#0007'],[1,'#0009']])grad.addColorStop(p,c)
  ctx.fillStyle=grad;ctx.fillRect(0,0,n,n)
})
export const floor=paint('Speckled rubber',0xffffff,.03,.8,{map:speckle})
export const oak=paint('Honey ash',0xffffff,.04,.48,{map:grain})
export const porcelain=paint('Porcelain shell',0xe9ecee,.08,.54)
export const linen=paint('Warm ivory',0xfff8e8,.04,.59)
export const graphite=paint('Charcoal armrest',0x303b40,.05,.71)
export const brass=paint('Satin titanium',0xbac9d1,.55,.31)
export const caramel=paint('Cinnamon bolster',0x59877e,.02,.65)
export const diffuser=paint('Opal diffuser',0xfff5d7,.01,.35,{emissive:0xfff0df,emissiveIntensity:2.4})
export const fabric=[0x364a60,0x365d8d,0x276764].map((color,i)=>paint(['Graphite twill','Indigo twill','Jade twill'][i],color,.01,.89,{map:weave}))
export const bolster=[0x9f4d2b,0x17385d,0x114e50].map((color,i)=>paint(['Terracotta','Ink','Deep jade'][i],color,.01,.65))
export const seatTag=paint('Row marker',0x182b36,.12,.49)
export const bind=paint('Saddle piping',0x95c7cf,.1,.57)
export const windowPane=paint('Low tint laminated glass',0x24495b,.23,.19,{transparent:true,opacity:.65,depthWrite:false,side:T.FrontSide})
export const doorPaint=[0,1,2,3,4].map(i=>paint('Entry finish '+i,0xf6f6ef,.25,.26))

const leather=texture(384,(ctx,n,random)=>{
  const grad=ctx.createLinearGradient(0,0,0,n)
  grad.addColorStop(0,'#ddd8d2')
  grad.addColorStop(.3,'#fffdf7')
  grad.addColorStop(.78,'#e4e2df')
  grad.addColorStop(1,'#a09c97')
  ctx.fillStyle=grad;ctx.fillRect(0,0,n,n)
  for(let k=0;k<70000;k++){
    ctx.fillStyle=random()<.5?'#1111111a':'#ffffff22'
    ctx.fillRect(random()*n,random()*n,1.4,1.5)
  }
  for(const x of [14,370]){
    ctx.fillStyle='#291a1155'
    ctx.fillRect(x-3,0,5,n)
    ctx.fillStyle='#ffffffbe'
    for(let y=0;y<n;y+=16)ctx.fillRect(x-2,y,3,10)
  }
  ctx.strokeStyle='#ffffff50';ctx.lineWidth=3
  for(let i=0;i<3;i++){
    ctx.beginPath()
    ctx.moveTo(147+i*22,211);ctx.lineTo(169+i*22,170);ctx.stroke()
  }
})
export const headrest=[0xded3b8,0xdfe8ef,0x83b2a9].map((colour,i)=>paint('Stitched leather '+i,colour,.025,.6,{map:leather}))
const shellMap=texture(256,(ctx,n,random)=>{
  const grad=ctx.createLinearGradient(0,0,0,n)
  for(const [p,c] of [[0,'#aba9a1'],[.045,'#f6f6f6'],[.08,'#ededeb'],[.17,'#ffffff'],[.23,'#bfbdb8'],[.56,'#dbdbdb'],[.68,'#a0a09e'],[.7,'#dadada'],[1,'#666663']])grad.addColorStop(p,c)
  ctx.fillStyle=grad;ctx.fillRect(0,0,n,n)
  for(let i=0;i<30000;i++){
    ctx.fillStyle=random()<.5?'#0000000b':'#ffffff0e'
    ctx.fillRect(random()*n,random()*n,1,1)
  }
})
export const shell=[0xd6d0c0,0xe0dcd2,0x576464].map((color,i)=>paint('Seat moulding '+i,color,.07,.55,{map:shellMap}))
