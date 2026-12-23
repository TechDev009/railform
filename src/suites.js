import {brass,porcelain,diffuser,linen,graphite} from './finish.js'
import {inlay,walnut,deepWine,wine,sand,lamp} from './craft.js'
import {bayPitch,bayCentre} from './service.js'
import {sides,paint} from './workshop.js'
const glass=paint('Opal privacy glass',0xc3dee1,.06,.34,{transparent:true,opacity:.91})
export const coupe=k=>k%2===1
export const suiteNumber=k=>Math.floor(k/2)*6+1+(coupe(k)?4:0)
export function suite(g,k){
  const {section,box,label,rod,panel}=g
  const x=bayCentre(k),w=bayPitch
  section('Suite screens')
  for(const t of sides){
    const u=x+t*(w+.82)/4
    box(porcelain,u,2.347,.595,(w-.82)/2,2.082,.055,.014)
    panel(walnut,u,2.334,.625,.594,1.874,.015,.09)
    panel(deepWine,u,1.835,.635,.588,.868,.01,.08)
    box(inlay,x+t*.416,2.347,.636,.018,2.07,.016)
    box(diffuser,x+t*1.066,2.347,.636,.013,1.931,.016)
  }
  panel(deepWine,x,3.26,.633,.992,.174,.036,.065)
  label((coupe(k)?'COUPÉ':'CABIN')+'    0'+(k+1),x,3.26,.656,.5,.086,1,'#d6f2ff')
  box(diffuser,x,3.16,.604,.76,.012,.055)
  lamp(g,x-.751,2.658,.657,1,.347)
  box(porcelain,x,1.812,1.428,w-.019,.434,.042,.015)
  box(inlay,x,1.988,1.4,w-.068,.056,.009)
  rod(brass,[x-w/2,2.014,1.358],[x+w/2,2.014,1.358],.019)
  section('Suite doors')
  box(deepWine,x,2.244,.716,.819,1.848,.054,.016)
  for(const s of sides){
    panel(glass,x,2.532,.716+s*.031,.67,1.047,.006,.096)
    panel(walnut,x,1.693,.716+s*.033,.67,.496,.012,.067)
    box(brass,x-.337,2.162,.716+s*.071,.029,.33,.029,.014)
    for(const t of sides)box(brass,x-.337,2.162+t*.143,.716+s*.05,.027,.025,.054,.012)
  }
  if(!coupe(k))return
  section('Coupe writing desk')
  const a=x-.78
  box(walnut,x-.994,1.722,-.457,.108,.842,1.84,.041)
  for(const z of [-1.178,.229])box(deepWine,a,1.65,z,.432,.685,.331,.046)
  box(deepWine,a,1.966,-.457,.486,.073,1.832,.032)
  box(sand,a,2.013,-.457,.502,.042,1.856,.021)
  box(diffuser,a+.236,1.942,-.457,.012,.009,1.698)
  box(porcelain,x-1.035,2.681,-.45,.083,1.353,1.88,.038)
  panel(deepWine,x-.981,2.622,-.463,1.454,.721,.036,.113,[0,Math.PI/2,0])
  panel(wine,x-.958,2.622,-.463,1.401,.665,.015,.087,[0,Math.PI/2,0])
  for(const t of sides)box(diffuser,x-.935,2.631,-.463+t*.644,.014,.408,.022,.007)
  box(diffuser,x-.969,3.12,-.385,.058,.026,1.675)
  box(inlay,x-.955,2.191,-.426,.051,.313,1.62,.025)
  box(diffuser,x-.927,2.265,-.426,.013,.014,1.48)
  for(let i=0;i<3;i++)box(brass,x-.925,2.15,-.862+i*.094,.014,.026,.054,.007)
  box(graphite,a+.045,2.041,-.674,.286,.014,.437,.007)
  for(const t of sides){
    const z=-.674+t*.096
    rod(linen,[a+.045,2.048,z],[a+.045,2.112,z],.043,24,.05)
    rod(wine,[a+.045,2.112,z],[a+.045,2.113,z],.043,24)
  }
}
