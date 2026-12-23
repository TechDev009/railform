import {chairTrim} from './craft.js'
import {sleeper} from './service.js'
import {berths} from './berths.js'
import {airPlant} from './ventilation.js'
import {sides,pi,paint,pearl,navy,rubber,iron,steel,slate,alloy,trim,gold,light,teal,blue} from './workshop.js'
import {seating} from './seating.js'
import {fittings} from './interior.js'
import {floor,graphite,oak,diffuser,bind} from './finish.js'
export function cabin(g,cab,open,start,end,index){
  const {section,box,rod,panel}=g
  const length=end-start,mid=(start+end)/2
  section('08 Passenger cabin')
  const i=cab?0:open?2:1
  const floorStart=cab?-9.646:-11.705
  for(let k=0;k<10;k++){
    const length=(11.705-floorStart)/10
    box(floor,floorStart+(k+.5)*length,1.27,0,length,.066,3.087)
  }
  if(sleeper&&!cab)berths(g,index)
  else{seating(g,i);fittings(g,i);chairTrim(g,i,start,end)}
  section('Vestibules and storage')
  for(const sign of sides){
    const x=sign===-1?(cab?-5.99:-10.196):10.196
    section('Roof')
    box(diffuser,x,3.418,0,1.122,.042,.317,.021)
    section('Vestibules and storage')
    box(slate,x,1.308,0,1.39,.01,2.959)
    for(const s of sides){
      box(gold,x,1.317,1.396*s,1.347,.009,.057)
      for(let k=0;k<5;k++)box(iron,x,1.314,s*(1.023+k*.064),1.282,.006,.015)
      rod(steel,[x+.726,1.321,s*1.24],[x+.726,3.429,s*1.24],.025)
      rod(steel,[x-.726,1.321,s*1.24],[x-.726,3.429,s*1.24],.025)
      const u=x+sign*.991
      if(s<0){
        box(trim,u,2.335,s*.982,.471,2.059,.958,.03)
        panel(slate,u,2.249,s*.494,.376,1.662,.025,.037)
        for(let k=0;k<7;k++)box(iron,u,1.59+k*.04,s*.473,.285,.016,.018)
        box(gold,u+.121,2.078,s*.472,.037,.171,.034)
      }else{
        for(let k=0;k<3;k++){
          box(alloy,u,1.48+k*.521,.989,.525,.047,.871,.014)
          rod(steel,[u-.246,1.542+k*.521,.558],[u+.246,1.542+k*.521,.558],.012)
        }
        for(const a of sides)rod(iron,[u+.246*a,1.311,.56],[u+.246*a,2.591,.56],.019)
      }
    }
    if(sign>0||!cab){
      section(sign>0?'Rear gangway':'Forward gangway')
      panel(steel,11.687*sign,2.349,0,1.354,2.128,.042,.077,[0,pi/2,0])
      panel(navy,11.66*sign,2.595,0,.817,.822,.022,.063,[0,pi/2,0])
    }
  }
  section('08 Passenger cabin')
  if(cab){
    section('09 Driving desk')
    box(trim,-7.675,2.359,0,.108,2.172,3.076)
    for(const t of sides){
      panel(slate,-7.675+t*.063,2.351,0,.868,2.077,.023,.046,[0,pi/2,0])
      panel(navy,-7.675+t*.079,2.665,0,.395,.409,.018,.033,[0,pi/2,0])
    }
    box(iron,-9.584,1.756,0,.65,.913,2.548,.104)
    box(slate,-9.442,2.175,0,.964,.156,2.64,.067)
    for(const s of sides){
      box(graphite,-8.68,1.491,s*.697,.178,.386,.153)
      box(navy,-8.68,1.749,s*.697,.504,.123,.573,.045)
      box(navy,-8.446,2.058,s*.697,.153,.747,.57,.053,[0,0,-.115])
      box(bind,-8.411,2.461,s*.697,.165,.197,.407,.054)
      panel(rubber,-9.486,2.31,s*.682,.617,.298,.072,.04,[0,pi/2,-.15])
      box(teal,-9.434,2.33,s*.682,.016,.226,.516)
      for(let j=0;j<5;j++)rod(j===0?gold:steel,[-9.158,2.252,s*(.562+j*.071)],[-9.158,2.282,s*(.562+j*.071)],.022)
    }
  }
}
export function roofPlant(g,open,cab){
  const {section,box,rod,panel}=g
  section('11 Roof equipment')
  if(open)return airPlant(g)
  for(const x of cab?[-4.425,8.075]:[-8.075,8.075]){
    box(slate,x,3.979,0,3.846,.151,1.638,.074)
    box(alloy,x,4.041,0,3.79,.181,1.566,.08)
    for(const s of sides){
      const a=x+s*.552
      rod(iron,[a,4.129,0],[a,4.143,0],.457,36)
      rod(slate,[a,4.144,0],[a,4.15,0],.105,24)
      for(let k=0;k<11;k++){
        const z=(k-5)*.076
        box(alloy,a,4.15,z,2*Math.sqrt(.457**2-z*z),.008,.019)
      }
      box(iron,x+s*1.45,4.132,0,.525,.014,1.238)
      for(let k=-5;k<=5;k++)box(slate,x+s*1.45+.045*k,4.144,0,.022,.014,1.229)
    }
  }
}
