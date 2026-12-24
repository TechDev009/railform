import {sides,pi,paint,steel,alloy,teal} from './workshop.js'
import {porcelain,graphite,brass} from './finish.js'
import {bays,bayCentre,sleeper} from './service.js'
import {layout} from './seating.js'

const throat=paint('Nozzle opening',0x091f26,.15,.72)
const rotor=paint('Cross-flow blades',0x367276,.46,.38)
const housing=paint('Mist enamel',0xb4c7c1,.24,.46)
const fanPitch=17.7/8

// A pair of narrow cartridges sits between the supply and extract ducts.
// Both grille faces open to the cabin. The rotor has no outdoor-air connection.
export function circulation(g,deck){
  const {box,rod,section}=g
  for(const s of sides){
    const z=.465*s
    let start=-8.85
    for(let j=0;j<6;j++){
      const x=(j-2.5)*fanPitch
      section('Ceiling diffusers')
      deck(start,x-.731,z,.214)
      start=x+.731
      section('Recessed cross-flow fans')
      box(graphite,x,3.584,z,1.462,.012,.214)
      for(const t of sides){
        box(housing,x,3.493,z+t*.102,1.462,.171,.01)
        box(porcelain,x,3.408,z+t*.109,1.493,.018,.024)
        box(housing,x+t*.696,3.493,z,.07,.171,.194)
        box(porcelain,x+t*.696,3.408,z,.075,.018,.204)
        rod(steel,[x+t*.661,3.492,z-s*.027],[x+t*.65,3.492,z-s*.027],.056,18)
        box(teal,x+t*.696,3.397,z,.009,.004,.086)
      }
      rod(graphite,[x-.65,3.492,z-s*.027],[x+.65,3.492,z-s*.027],.019)
      for(let k=0;k<18;k++){
        const a=k*pi/9
        box(rotor,x,3.492+.046*Math.cos(a),z-s*.027+.046*Math.sin(a),1.3,.018,.003,0,[a+.44,0,0])
      }
      // Narrow intake slots and angled discharge vanes, flush with the liner.
      for(let k=0;k<9;k++)box(alloy,x,3.409,z+s*(k*.012-.093),1.322,.018,.004)
      for(let k=0;k<4;k++)box(porcelain,x,3.416,z+s*(.026+k*.02),1.322,.034,.006,0,[-s*.48,0,0])
      for(let k=-3;k<=3;k++)box(housing,x+k*.168,3.403,z,.009,.012,.195)
    }
    section('Ceiling diffusers')
    deck(start,8.85,z,.214)
  }
}

// Fixed bezels with a tapered swivel and a marked flow collar. Keep the
// outlet batches distinct so exported geometry can be counted by duty.
function nozzle(g,x,y,z,dx,dy,dz,depth=1){
  const at=d=>[x+dx*d*depth,y+dy*d*depth,z+dz*d*depth]
  g.rod(graphite,at(-.002),at(.005),.049,20)
  g.rod(brass,at(.005),at(.009),.045,20)
  g.rod(porcelain,at(.009),at(.024),.041,20,.032)
  g.rod(teal,at(.024),at(.029),.032,20)
  g.rod(throat,at(.029),at(.03),.024,20)
  g.box(brass,x+dx*.027+(dx?0:.034),y+dy*.027*depth+(dx?.034:0),z+dz*.027,.008,.008,.005)
}

// Envelope study. The branch runs are solid proxies for hollow ductwork.
function feed(g,x,s,z,y){
  g.box(housing,x,(3.51+y)/2,s*z,.09,3.51-y,.053)
  g.box(housing,x,3.492,s*(z+1)/2,.09,.052,z-1)
}
function chairOutlets(g){
  const {first,pitch,rows,centre}=layout(2)
  for(let j=0;j<rows;j++){
    const x=first+j*pitch-.2
    for(const s of sides){
      const n=s>0?3:2,inner=centre+s*.256
      const step=(1.45-s*inner)/n
      const edge=s*inner+step/2-.084
      g.section('Rack supply rails')
      feed(g,x,s,1.45,2.991)
      g.box(housing,x,2.99,s*(1.47+edge)/2,.145,.06,1.47-edge,.018)
      g.box(brass,x+.068,2.981,s*(1.47+edge)/2,.007,.006,1.425-edge)
      g.section('Seat vents')
      for(let i=0;i<n;i++)nozzle(g,x,2.96,inner+s*(i+.5)*step,0,-1,0)
    }
  }
}

function sleeperOutlets(g){
  for(let k=0;k<bays;k++){
    const x=bayCentre(k)
    for(const t of sides){
      // The head riser stays behind the transverse hinge and the window jamb.
      const head=x+t*1.004,rail=x+t*.477
      g.section('Berth supply rails')
      feed(g,head,-1,1.423,1.91)
      g.box(housing,head,2.603,-1.425,.118,1.458,.061,.013)
      g.box(housing,(head+rail)/2,2.824,-1.426,.531,.059,.059)
      // Recess the branch into the fixed frame to retain middle-berth headroom.
      g.box(housing,rail,2.824,-.507,.119,.058,1.888,.012)
      g.section('Transverse berth vents')
      for(const y of [1.996,2.585,3.166])nozzle(g,head,y,-1.395,0,0,1)
      g.section('Seat vents')
      for(const j of [-1,0,1])nozzle(g,rail,2.795,-.458+j*.62,0,-1,0,.15)

      // Shallow end plates clear the full stroke of the sliding side seats.
      const end=x+t*1.047
      g.section('Berth supply rails')
      g.box(housing,end,3.492,1.114,.051,.052,.234)
      g.box(housing,end,2.932,1.179,.051,1.12,.12,.012)
      g.box(housing,x+t*.787,2.727,1.179,.527,.058,.118,.011)
      g.section('Seat vents')
      nozzle(g,x+t*.58,2.698,1.179,0,-1,0,.15)
      g.section('Side berth vents')
      nozzle(g,end-t*.025,t<0?3.106:2.444,1.179,-t,0,0)
    }
  }
}
export function personalAir(g){
  if(sleeper)sleeperOutlets(g)
  else chairOutlets(g)
}

export function airJets(arrow){
  for(const s of sides){
    for(const t of sides){
      const x=t*fanPitch/2
      arrow(0x15c8ac,[x-.32,2.99,s*.22],[x-.32,3.39,s*.41],.023)
      arrow(0x15c8ac,[x+.32,3.39,s*.52],[x+.32,2.85,s*.69],.024)
    }
    if(sleeper){
      const x=bayCentre(4)+s*1.004
      for(const y of [1.996,2.585,3.166])arrow(0x04a7ca,[x,y,-1.36],[x,y,-.88],.022)
    }else{
      const x=layout(2).pitch*3*s-.2
      for(const z of [-1.203,-.708,.284,.751,1.217])arrow(0x04a7ca,[x,2.93,z],[x+.18,2.51,z],.02)
    }
  }
}
