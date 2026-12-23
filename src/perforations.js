import {bays} from './service.js'
import * as T from 'three'
import {paint,sides} from './workshop.js'

// One shared, double-sided surface. Each cell is a square with an open 12-sided port.
export function screenGeometry(){
  const positions=[],indices=[]
  for(let row=0;row<26;row++)for(let col=0;col<88;col++){
    const x=(col-43.5)*.016,y=(row-12.5)*.016
    const base=positions.length/3
    for(let i=0;i<12;i++){
      const a=(i+.5)*Math.PI/6,c=Math.cos(a),s=Math.sin(a)
      const outer=.008/Math.max(Math.abs(c),Math.abs(s))
      positions.push(x+.005*c,y+.005*s,0,x+outer*c,y+outer*s,0)
      const current=base+2*i,next=base+2*((i+1)%12)
      indices.push(current,current+1,next+1,current,next+1,next)
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function fitScreens(coach,pitch){
  const geometry=screenGeometry()
  const resin=paint('Clear vent screen',0xbadce0,.02,.39,{opacity:.085,transparent:true,depthWrite:false})
  for(const side of sides){
    const wall=coach.getObjectByName(side>0?'Near side':'Far side')
    for(let k=0;k<bays;k++){
      const panel=new T.Mesh(geometry,resin)
      panel.name='Perforated insert '+(side>0?'L':'R')+(k+1)
      panel.position.set((k-(bays-1)/2)*pitch,2.298,side*1.613)
      wall.add(panel)
    }
  }
}
