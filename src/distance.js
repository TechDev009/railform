import * as T from 'three'
import {layout} from './seating.js'
import {workshop,sides,rubber,steel} from './workshop.js'
import {bolster,shell,headrest,porcelain,oak,graphite} from './finish.js'

// Near rows share the original vertex buffers. A simpler shape covers distant rows while moving.
export function distanceSeats(model,i){
  const {rows,first,pitch,centre}=layout(i)
  const seats=model.getObjectByName('12 Passenger seats')
  const perRow=seats.children.map(mesh=>{
    const source=mesh.geometry
    const g=new T.BufferGeometry()
    g.setIndex(source.index)
    for(const [key,attr] of Object.entries(source.attributes))g.setAttribute(key,attr)
    mesh.geometry=g
    const count=g.index.count/rows
    if(count%3)throw Error('seat_range_mismatch')
    return (l,r)=>g.setDrawRange(l*count,(r-l)*count)
  })
  const g=workshop('Distant rows')
  g.section('Seating')
  for(const s of sides){
    const count=i===2&&s>0?3:2
    const side=centre+s*(i===2?.256:.291)
    const w=(1.45-s*side)/count
    for(let j=0;j<count;j++){
      const z=side+s*(j+.5)*w
      g.box(bolster[i],0,1.74,z,.474,.132,w-.026)
      g.box(bolster[i],.19,2.09,z,.146,.752,w-.025,0,[0,0,-.112])
      g.box(shell[i],.276,2.082,z,.046,.718,w-.039,0,[0,0,-.112])
      g.box(bolster[i],.243,2.47,z,.169,.202,w-.054)
      g.box(headrest[i],.234,2.489,z,.247,.2,(w-.025)*.672)
      g.box(i===2?porcelain:oak,.332,2.146,z,.03,.26,w*.77,0,[0,0,-.112])
      g.box(graphite,.307,1.865,z,.026,.185,w*.75)
      g.box(rubber,.33,2.379,z,.022,.046,.128)
      g.box(graphite,0,1.951,side+s*j*w,.38,.083,.043)
      g.box(steel,0,1.49,z,.164,.342,.052)
    }
  }
  const lite=g.finish()
  const groups=Array.from({length:rows},(_,r)=>{
    const row=lite.clone()
    row.position.x=first+r*pitch
    row.visible=false;model.add(row)
    return row
  })
  return (x,walking)=>{
    const distance=walking?3.5:Infinity
    const l=T.MathUtils.clamp(Math.ceil((x-first-distance)/pitch),0,rows)
    const r=T.MathUtils.clamp(Math.floor((x-first+distance)/pitch)+1,0,rows)
    perRow.forEach(range=>range(l,r))
    groups.forEach((group,rn)=>group.visible=rn<l||rn>=r)
    seats.visible=r>l
  }
}
