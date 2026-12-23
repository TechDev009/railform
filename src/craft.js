import {paint,sides} from './workshop.js'
import {brass,diffuser,bolster,fabric} from './finish.js'

export const walnut=paint('Mist composite',0xb9c7c9,.19,.39)
export const wine=paint('Pacific moquette',0x396575,.02,.82,{map:fabric[1].map})
export const deepWine=paint('Midnight marine',0x152d42,.06,.52)
export const lake=paint('Mineral blue',0x526b9c,.02,.83,{map:fabric[1].map})
export const sand=paint('Limestone',0xede8de,.08,.58)
export const inlay=paint('Smoked titanium',0x263e4c,.38,.38)
export const vellum=paint('Frosted LED',0xfafaff,.02,.3,{emissive:0xfff6ec,emissiveIntensity:1.5})
export function lamp(g,x,y,z,side,height=.322){
  const {box}=g
  box(inlay,x,y,z,.059,height+.043,.026,.012)
  box(vellum,x,y,z+side*.015,.025,height,.01,.005)
}
export function chairTrim(g,i,start,end){
  const {box,section}=g
  const count=[9,12,11][i],pitch=(end-start)/count
  for(const t of sides){
    section(t>0?'Near side':'Far side')
    for(let k=1;k<count;k++){
      const x=start+k*pitch
      box(walnut,x,2.544,t*1.422,.128,.939,.039,.014)
      lamp(g,x,2.666,t*1.392,-t,.233)
    }
    for(let k=0;k<count;k++){
      const x=start+(k+.5)*pitch
      box(walnut,x,1.982,t*1.438,pitch-.013,.135,.038)
      box(inlay,x,1.982,t*1.411,pitch-.04,.098,.022)
      box(diffuser,x,2.039,t*1.399,pitch-.012,.008,.016)
      box(bolster[i],x,3.175,t*.953,pitch-.014,.116,.052,.018)
      box(brass,x,3.124,t*.921,pitch-.03,.009,.012)
      box(diffuser,x,3.218,t*.924,pitch-.065,.008,.009)
    }
  }
}
