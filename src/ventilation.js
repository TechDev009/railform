import {circulation,personalAir} from './personal-air.js'
import {bays,bayCentre} from './service.js'
import {scenario} from './air-budget.js'
import {pairedOpening,sill} from './windows.js'
import * as T from 'three'
import {sides,pi,pearl,paint,steel,alloy,iron,slate,rubber} from './workshop.js'
import {linen,porcelain,graphite} from './finish.js'

const fresh=paint('Supply duct',0x168da3,.36,.4)
const stale=paint('Extract duct',0xc56029,.34,.4)
const intakes=[7.29,8.4],outlets=[1.7,2.84]
const ports=sides.flatMap(t=>[...intakes,...outlets].map(x=>t*x)).sort((a,b)=>a-b)
const radius=.288

// The arched skin stops at each collar. The centre strip is absent across the throat.
export function ventedRoof(g){
  const {grid,box,rod}=g
  const arc=Math.acos(radius/1.62)
  function skin(l,r,a,b){
    grid(pearl,1,Math.ceil((b-a)*20),(u,v)=>{
      const angle=a+(b-a)*v
      return [l+(r-l)*u,3.5+.54*Math.sin(angle),1.62*Math.cos(angle)]
    })
  }
  let start=-11.77
  for(const x of ports){
    skin(start,x-radius,0,pi)
    skin(x-radius,x+radius,0,arc)
    skin(x-radius,x+radius,pi-arc,pi)
    start=x+radius
  }
  skin(start,11.77,0,pi)
  for(const s of sides){
    box(linen,s*10.31,3.451,0,2.92,.052,3.13)
    for(let j=2;j<=5;j++){
      const a=.099*j
      rod(pearl,[-11.77,3.496+.54*Math.cos(a),1.62*s*Math.sin(a)],[11.77,3.496+.54*Math.cos(a),1.62*s*Math.sin(a)],.016,8)
    }
  }
}
function machine(g,x,supply){
  const {box,rod,section}=g
  const mat=supply?fresh:stale
  section(supply?'Supply fans':'Extraction fans')
  // A shaft through each roof penetration ends inside the raised, side-louvred hood.
  for(const t of sides){
    box(mat,x+t*.298,3.877,0,.02,.314,.611)
    box(mat,x,3.877,t*.298,.576,.314,.02)
    box(iron,x+t*.413,4.06,0,.029,.058,.839)
    for(const a of sides)box(steel,x+a*.397,4.138,t*.406,.031,.196,.024)
    for(let j=0;j<4;j++){
      box(alloy,x,4.091+.038*j,.41*t,.787,.014,.061,0,[.55*t,0,0])
      box(alloy,x+.41*t,4.091+.038*j,0,.061,.014,.785,0,[0,0,-.55*t])
    }
    box(slate,x+t*.365,4.047,0,.154,.026,.887)
    box(slate,x,4.047,t*.365,.576,.026,.154)
  }
  section('Fan covers')
  box(mat,x,4.233,0,.965,.038,.97,.016)
  box(pearl,x,4.257,0,.979,.043,.978,.019)
  section(supply?'Supply fans':'Extraction fans')
  rod(iron,[x,3.766,0],[x,3.924,0],.085,28)
  rod(steel,[x,3.923,0],[x,3.942,0],.064,24)
  section(supply?'Intake rotors':'Exhaust rotors')
  for(let k=0;k<8;k++){
    const a=k*pi/4
    box(mat,x+.167*Math.cos(a),3.852,.167*Math.sin(a),.201,.018,.093,.008,[supply?.4:-.4,-a,0,'YXZ'])
  }
  section(supply?'Supply fans':'Extraction fans')
  for(let k=0;k<36;k++){
    const a=k*pi/18
    box(graphite,x+.274*Math.cos(a),3.844,.274*Math.sin(a),.014,.151,.051,0,[0,-a,0])
  }
  for(const s of sides)box(steel,x,3.761,s*.046,.58,.018,.016)
  if(supply){
    section('Inlet filter cartridges')
    for(let j=-13;j<=13;j++)box(alloy,x+j*.021,3.982,0,.009,.063,.56,0,[0,0,.21])
    for(const t of sides)box(graphite,x,3.985,t*.28,.57,.071,.014)
  }
}
// Leave the top plate open under each fan throat.
function cover(g,mat,a,b,w,holes){
  let last=a
  for(const x of holes){
    g.box(mat,(x-radius+last)/2,3.714,0,x-radius-last,.012,w)
    for(const t of sides)g.box(mat,x,3.714,t*(w+.576)/4,.576,.012,(w-.576)/2)
    last=x+radius
  }
  g.box(mat,(last+b)/2,3.714,0,b-last,.012,w)
}
export function airPlant(g){
  const {section,box}=g
  personalAir(g)
  for(const x of ports)machine(g,x,intakes.includes(Math.abs(x)))
  section('Supply trunk')
  for(const t of sides){
    const a=6.91*t,b=8.78*t
    cover(g,fresh,Math.min(a,b),Math.max(a,b),2.02,intakes.map(x=>x*t).sort((l,r)=>l-r))
    box(fresh,b,3.585,0,.012,.256,2.02)
    box(fresh,a,3.585,0,.012,.256,1.18)
    for(const u of sides)box(fresh,(a+b)/2,3.585,u*1.01,1.87,.256,.012)
    box(fresh,0,3.714,t*.80,13.82,.012,.42)
    for(const z of [.59,1.01])box(fresh,0,3.585,t*z,13.82,.256,.012)
  }
  section('Exhaust trunk')
  cover(g,stale,-6.68,6.68,.68,ports.filter(x=>outlets.includes(Math.abs(x))))
  for(const t of sides){
    box(stale,0,3.585,.34*t,13.36,.256,.012)
    box(stale,t*6.68,3.585,0,.013,.256,.68)
  }
  section('Ceiling diffusers')
  // All three trunks share a perforated lower deck. Split panels leave the diffuser throats open.
  function deck(l,r,z,d){
    box(linen,(l+r)/2,3.438,z,r-l,.042,d)
  }
  for(const s of sides){
    deck(-8.85,8.85,s*1.234,.688)
    deck(-8.85,8.85,s*.2405,.235)
    deck(-8.85,8.85,s*.6475,.151)
  }
  circulation(g,deck)
  function row(n,pitch,len,z,w,extract){
    let last=-8.85
    for(let j=0;j<n;j++){
      const x=(j-(n-1)/2)*pitch
      deck(last,x-len/2,z,w)
      for(const s of sides){
        box(porcelain,x,3.399,z+s*(w/2+.01),len+.052,.04,.02)
        box(alloy,x+s*(len/2+.01),3.399,z,.02,.04,w)
      }
      const count=extract?9:6
      for(let k=0;k<count;k++){
        const u=z+w*((k+.5)/count-.5)
        box(alloy,x,3.407,u,len,.036,.009,0,[extract?.09:Math.sign(z)*((k<3?1:-1)*.48),0,0])
      }
      for(let k=-1;k<=1;k++)box(porcelain,x+len*.32*k,3.39,z,.012,.022,w)
      last=x+len/2
    }
    deck(last,8.85,z,w)
  }
  row(7,1.926,.92,0,.246,true)
  for(const s of sides)row(9,1.85,1.16,s*.8065,.167,false)
}

// Diagram arrows show the proposed paths and are excluded from exported hardware.
export function airDiagram(){
  const group=new T.Group()
  function arrow(color,start,end,width){
    const a=new T.Vector3(...start), b=new T.Vector3(...end)
    const d=b.clone().sub(a),len=d.length(),tip=width*4.2
    const m=new T.MeshBasicMaterial({color,depthTest:false,depthWrite:false,transparent:true,opacity:.95,toneMapped:false})
    for(const [r,h,shift] of [[width,len-tip,(len-tip)*.5],[0,tip,len-tip*.5]]){
      const part=new T.Mesh(new T.CylinderGeometry(r,r||width*2.35,h,12),m)
      part.position.copy(a).addScaledVector(d,shift/len)
      part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize())
      part.renderOrder=20;group.add(part)
    }
  }
  for(const t of sides){
    for(const x of intakes)arrow(0x0087ac,[x*t,5.32,0],[x*t,4.22,0],.073)
    for(const x of outlets)arrow(0xe46017,[x*t,4.24,0],[x*t,5.42,0],.073)
    for(const s of sides){
      for(const x of [1.85,5.55,7.4]){
        arrow(0x04a7ca,[x*t,3.402,.85*s],[x*t,2.48,1.11*s],.038)
        arrow(0x04a7ca,[x*t,3.402,.75*s],[x*t,2.8,.25*s],.035)
      }
      for(const x of [3.5,6.4])arrow(0x9aebff,[x*t,3.751,.81*s],[(x-1.28)*t,3.751,.81*s],.044)
    }
    for(const x of [1.926,3.852,5.778])arrow(0xf47d36,[x*t,2.727,0],[x*t,3.364,0],.042)
    arrow(0xffd6a2,[5.33*t,3.75,0],[3.61*t,3.75,0],.044)
  }
  const driven=group.children.slice()
  const pairs=[]
  for(let i=0;i<bays;i++){
    const x=bayCentre(i)
    const first=group.children.length
    for(const s of sides)arrow(0x009566,[x,0,s*1.59-.501],[x,0,s*1.59+.501],.05)
    pairs.push(group.children.slice(first))
  }
  group.updatePairs=()=>{
    for(const p of driven){
      const offPair=p.position.y>4&&(p.position.x===intakes[1]||p.position.x===outlets[1])
      p.visible=scenario.sets>0&&!(scenario.sets===3&&offPair)
    }
    pairs.forEach((parts,i)=>{
      const gap=pairedOpening(i)
      for(const p of parts){
        p.visible=scenario.wind&&gap>0
        p.position.y=sill+gap/2
      }
    })
  }
  group.visible=false
  return group
}
