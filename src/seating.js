import {inlay,walnut} from './craft.js'
import {sleeper,bayPitch,bayCentre} from './service.js'
import {pi,sides,iron,alloy,steel,rubber,navy,slate,gold} from './workshop.js'
import {oak,graphite,porcelain,brass,headrest,shell,fabric,bolster,bind,seatTag} from './finish.js'

export function layout(i){
  if(sleeper&&i>0)return {start:-8.85,end:8.85,rows:8,centre:i===1?1.04:.65,pitch:bayPitch,first:bayCentre(0)}
  const start=i===0?-4.82:-8.85,end=8.85,rows=[11,16,17][i]
  const pitch=(end-start-1.18)/(rows-1)
  return {start,end,rows,pitch,first:start+.59,centre:i===2?-.205:0}
}
function seat(g,x,z,w,i){
  const {box,rod}=g
  const cloth=fabric[i],edge=bolster[i],back=shell[i]
  const lean=[0,0,-.112]
  const width=w-.025
  box(graphite,x+.01,1.666,z,.464,.086,width,.037)
  box(cloth,x-.008,1.747,z,.479,.119,width,.049,[0,0,.026])
  box(edge,x+.193,2.091,z,.158,.77,width,.069,lean)
  box(cloth,x+.118,2.102,z,.072,.65,width-.068,.035,lean)
  box(back,x+.276,2.082,z,.046,.718,width-.014,.023,lean)
  box(edge,x+.243,2.467,z,.177,.227,width-.028,.071,lean)
  box(headrest[i],x+.274,2.487,z,.174,.205,width*.672,.027,lean)
  box(headrest[i],x+.138,2.506,z,.079,.17,width*.672,.031,lean)
  box(headrest[i],x+.205,2.568,z,.162,.043,width*.67,.02,lean)
  for(const t of sides)box(edge,x+.145,2.466,z+t*width*.414,.092,.173,width*.148,.024,lean)
  for(const t of sides){
    const a=z+t*(width*.5-.026)
    box(edge,x+.048,1.799,a,.344,.062,.048,.023)
    box(edge,x+.12,2.09,a,.122,.61,.068,.033,lean)
    rod(bind,[x+.041,1.843,a],[x+.101,2.37,a],.0035,5)
  }
  box(cloth,x+.069,1.984,z,.117,.185,width-.098,.049,lean)
  for(const t of sides)box(brass,x+.093,2.235,z+t*(width*.5-.043),.008,.262,.007,0,lean)
  // Recessed tray and a separate latch on the side facing the next passenger.
  box(graphite,x+.316,2.149,z,.036,.292,width*.848,.016,lean)
  box(walnut,x+.335,2.146,z,.027,.257,width*.788,.013,lean)
  box(inlay,x+.359,2.153,z,.009,.187,width*.646,0,lean)
  for(const s of sides)box(brass,x+.36,2.151,z+s*width*.334,.01,.201,.008,0,lean)
  box(graphite,x+.372,2.286,z,.036,.038,.076,.011,lean)
  box(brass,x+.392,2.286,z,.007,.016,.05)
  for(const t of sides)box(alloy,x+.312,2.021,z+t*width*.294,.036,.025,.054,.008)
  box(rubber,x+.265,1.867,z,.039,.187,width*.78,.018,lean)
  for(let j=0;j<5;j++)box(graphite,x+.291+j*.003,1.796+j*.03,z,.013,.013,width*.748)
  box(edge,x+.307,1.948,z,.033,.023,width*.8,.008)
  box(graphite,x+.331,2.38,z,.023,.052,.129,.009)
  for(const t of sides){
    box(alloy,x+.342,2.38,z+.031*t,.007,.016,.026)
    box(rubber,x+.346,2.38,z+.031*t,.004,.01,.019)
    box(brass,x+.35,2.38,z+.031*t,.003,.003,.012)
  }
}
export function seating(g,i){
  const {section,box,rod,label}=g
  const {rows,pitch,first,centre}=layout(i)
  const aisle=i===2?.512:.582
  section('12 Passenger seats')
  for(let j=0;j<rows;j++){
    const x=first+j*pitch
    for(const s of sides){
      const n=s>0&&i===2?3:2
      const inside=centre+s*aisle/2
      const w=(1.45-s*inside)/n
      box(iron,x,1.594,(inside+s*1.433)/2,.105,.11,w*n,.014)
      rod(steel,[x+.306,1.463,inside+s*.059],[x+.306,1.463,s*1.395],.018)
      for(const pos of [.19,.86]){
        const z=inside+s*pos*w*n
        box(graphite,x,1.32,z,.39,.032,.088,.014)
        box(slate,x,1.463,z,.117,.292,.052,.02,[0,0,-.19])
        rod(iron,[x+.306,1.463,z],[x,1.587,z],.017)
      }
      for(let k=0;k<=n;k++){
        const z=inside+s*k*w
        if(k<n)seat(g,x,z+s*.5*w,w,i)
        box(alloy,x+.114,1.806,z,.075,.283,.034,.014,[0,0,-.24])
        box(graphite,x-.007,1.965,z,.379,.062,.048,.022)
        box(i===1?walnut:oak,x-.012,1.991,z,.344,.028,.047,.012)
      }
      const firstNo=j*(i===2?5:4)+(s>0?3:1)
      const text=Array.from({length:n},(_,k)=>(firstNo+k).toString().padStart(2,'0')).join('   ')
      section(s===1?'Near side':'Far side')
      box(seatTag,x,3.058,s*.913,.292,.081,.021,.009)
      label(text,x,3.057,s*.9,.239,.057,-s,'#fffbec','','Mono')
      section('12 Passenger seats')
    }
  }
}
