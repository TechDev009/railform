import {sleeper,bays,arrange,lastCar} from './service.js'
import {nightFleet} from './berths.js'
import {ventedRoof} from './ventilation.js'
import {fitScreens} from './perforations.js'
import {registerWindows} from './windows.js'
import {workshop,sides,pi,pearl,navy,black,iron,slate,rubber,steel,alloy,saffron,light,glass,blue,teal,gold,trim} from './workshop.js'
import {cabFace} from './nose.js'
import {runningGear,gangway} from './gear.js'
import {windows} from './interior.js'
import {doorPaint} from './finish.js'
import {cabin,roofPlant} from './saloon.js'

const dayFleet=[
  {name:'Vande Aero',type:'Driving cab',code:'DTC',ref:'Vande Bharat',role:'Driving trailer',seats:44,accent:saffron,
   features:[['Wraparound cab','The raked windscreen continues into side lights for a wider view on approach to platforms.'],['Front lighting','Separate projector lamps sit below the windscreen line. A recessed band carries the daytime lights.'],['Passenger saloon','Eleven rows of paired seats sit behind the two driving positions. Traction would come from motor cars elsewhere in the train.']]},
  {name:'Vande Neel',type:'AC coach',code:'CC',ref:'LHB',role:'AC chair car',seats:64,accent:blue,
   features:[['Paired seating','Sixteen rows of 2+2 seats trade capacity for wider chairs and a central aisle.'],['Climate control','Two low-profile roof units serve a sealed cabin with large tinted windows.'],['Platform visibility','Blue door surrounds, class signs and high-contrast step edges make boarding points easier to spot.']]},
  {name:'Vande Vayu',type:'Non-AC coach',code:'2S',ref:'LHB',role:'Non-AC second sitting',seats:85,accent:teal,
   features:[['Lift windows','The lower glass slides up 400 mm. A fixed clear perforated guard covers the opening beside the seated passenger. This alternative to the prescribed LHB bars needs separate impact, reach, retention and emergency exit approval.'],['Personal air','Twelve recessed cross-flow fans circulate cabin air. Each of the 85 seats has its own directional nozzle beneath the rack.'],['Powered fresh air','Four filtered intake fans feed the seat rails and 18 split outlets. Seven central grilles lead to a separate duct and four exhaust fans. Station stops require electrical power.'],['Crowding study','At an assumed 10 L/s per person, the outdoor air target rises from 3,060 m³/h for 85 passengers to 7,920 m³/h for 220. Choose Airflow to explore loads and faults. The coach has 85 seats. Higher counts are stress tests only.'],['Everyday seating','Seventeen rows of 3+2 seats have overhead racks and a central aisle. Deep jade upholstery, cinnamon headrests and ash trim distinguish it from the AC coach.']]}
]
export const fleet=sleeper?[dayFleet[0],...nightFleet]:dayFleet
function entry(g,x,s,accent,code){
  const {panel,box,label,rod}=g
  const z=n=>n*s
  panel(rubber,x,2.325,z(1.624),1.316,2.306,.033,.124)
  panel(accent,x,2.326,z(1.643),1.265,2.247,.022,.099)
  panel(doorPaint[fleet.findIndex(v=>v.code===code)],x,2.324,z(1.656),1.165,2.143,.014,.076)
  box(accent,x,1.426,z(1.668),1.191,.142,.009)
  box(navy,x,1.537,z(1.668),1.191,.026,.01)
  for(const a of sides){
    const u=x+.293*a
    panel(black,u,2.61,z(1.668),.439,.967,.024,.105)
    panel(navy,u,2.611,z(1.685),.37,.886,.014,.078)
    box(rubber,x+a*.624,1.639,z(1.673),.045,.463,.023)
    rod(steel,[x+a*.624,1.446,z(1.705)],[x+a*.624,1.874,z(1.705)],.017)
    box(steel,x+.471*a,1.878,z(1.668),.078,.168,.019)
  }
  box(black,x,2.327,z(1.669),.022,2.222,.019)
  box(light,x,3.389,z(1.675),.91,.025,.022)
  for(let i=0;i<3;i++){
    box(iron,x,1.159-i*.226,z(1.506),1.244,.205,.256)
    box(alloy,x,1.247-i*.226,z(1.617),1.255,.04,.16)
    box(gold,x,1.247-i*.226,z(1.705),1.239,.026,.02)
  }
  const a=x-Math.sign(x)*.916
  panel(navy,a,2.628,z(1.64),.387,.416,.026,.034)
  label(code,a,2.645,z(1.658),.331,.238,s,'#ffffff')
  panel(black,a,2.134,z(1.647),.087,.188,.03,.028)
  rod(gold,[a,2.145,z(1.662)],[a,2.145,z(1.677)],.032)
}
export function buildCoach(index){
  const {name,accent,code,role}=fleet[index]
  const cab=index===0,open=index===lastCar
  const g=workshop(name),{box,section,label,grid,panel,rod}=g
  const front=cab?-7.7:-11.77,back=11.77,len=back-front,mid=(front+back)*.5
  const start=cab?-4.82:-8.85,end=8.85,count=cab?9:sleeper?bays:open?11:12,pitch=(end-start)/count
  runningGear(g,cab)
  gangway(g,1)
  if(cab)cabFace(g)
  else gangway(g,-1)
  section('06 Body shell')
  box(navy,mid,1.122,0,len,.224,3.169,.044)
  for(const s of sides)box(navy,mid,1.267,s*1.565,len,.179,.11,.022)
  section('Roof')
  if(open)ventedRoof(g)
  else box(trim,mid,3.473,0,len,.047,3.177)
  for(const s of sides){
    if(!open)for(let j=1;j<=5;j++){
      const a=.099*j
      rod(pearl,[front,3.496+.54*Math.cos(a),1.62*s*Math.sin(a)],[back,3.496+.54*Math.cos(a),1.62*s*Math.sin(a)],.016,8)
    }
    rod(alloy,[front,3.659,1.55*s],[back,3.659,1.55*s],.014,8)
  }
  if(!open)grid(pearl,5,52,(u,v)=>[front+len*u,3.5+.54*Math.sin(v*pi),1.62*Math.cos(v*pi)])
  for(const sign of cab?[1]:sides)grid(pearl,1,50,(u,v)=>[sign*11.77,3.5+.54*u*Math.sin(v*pi),1.62*Math.cos(v*pi)],sign===-1)
  for(const s of sides){
    section(s>0?'Near side':'Far side')
    const z=n=>n*s
    const doorL=cab?-5.99:-10.196,doorR=10.196
    box(pearl,mid,1.699,z(1.554),len,.688,.132)
    box(pearl,mid,3.259,z(1.554),len,.489,.132)
    box(accent,mid,1.426,z(1.621),len,.142,.009)
    box(navy,mid,1.537,z(1.62),len,.026,.011)
    box(navy,mid,3.358,z(1.621),len,.077,.011)
    box(accent,mid,3.442,z(1.619),len,.038,.009)
    for(const x of [doorL,doorR]){
      panel(trim,x,2.355,z(1.48),1.36,2.15,.03,.07)
      for(const a of sides){
        panel(navy,x+a*.291,2.6,z(1.46),.41,.896,.025,.079)
        rod(steel,[x+a*.584,1.522,z(1.413)],[x+a*.584,2.274,z(1.413)],.023)
      }
      box(slate,x,2.355,z(1.461),.014,2.142,.018)
    }
    box(pearl,(front+start)/2,2.536,z(1.553),start-front,1.042,.13)
    box(pearl,(end+back)/2,2.536,z(1.553),back-end,1.042,.13)
    for(const x of [doorL,doorR])entry(g,x,s,accent,code)
    for(let i=0;i<count;i++){
      const x=start+(i+.5)*pitch
      const width=sleeper&&!cab?17.7/11:pitch
      if(width<pitch)for(const t of sides){
        const u=x+t*(pitch+width)/4
        box(pearl,u,2.54,z(1.551),(pitch-width)/2,1.016,.14)
        box(trim,u,2.54,z(1.471),(pitch-width)/2,1.016,.03)
        box(navy,u,2.54,z(1.619),(pitch-width)/2,1.017,.012)
        box(accent,u,2.041,z(1.628),(pitch-width)/2,.028,.012)
      }
      windows(g,x,width,s,open)
    }
    if(!cab){
      box(accent,0,1.572,z(1.627),17.7,.034,.012)
      box(gold,0,1.608,z(1.627),17.7,.009,.012)
      if(sleeper)for(const t of sides)label(code,t*8.656,2.56,z(1.634),.228,.143,s,'#ffdb9a')
    }
    for(const t of sides){
      const x=t<0?start:end
      box(black,x,2.61,z(1.624),.115,1.046,.027)
      box(steel,x,2.064,z(1.621),.073,.039,.018)
      box(slate,x,1.818,z(1.621),.009,.458,.013)
    }
    if(cab){
      panel(black,-7.186,2.813,z(1.628),1.035,.978,.029,.068)
      panel(navy,-7.212,2.82,z(1.653),.837,.805,.022,.079)
      panel(navy,-7.169,1.914,z(1.633),.858,.348,.022,.031)
      for(let j=0;j<6;j++)box(slate,-7.169,1.789+j*.049,z(1.652),.779,.018,.021)
      box(navy,-7.688,2.827,z(1.621),.043,.895,.025)
    }
    for(const x of cab?[11.232]:[-11.232,11.232]){
      panel(slate,x,2.609,z(1.624),.524,.783,.026,.089)
      panel(navy,x,2.61,z(1.646),.471,.731,.026,.077)
      for(let j=0;j<6;j++)box(alloy,x,1.76+j*.04,z(1.63),.424,.018,.018)
      box(iron,x+Math.sign(x)*.432,2.306,z(1.619),.014,2.387,.018)
    }
    section(s>0?'Near graphics':'Far graphics')
    const logoX=start+1.506
    label('भारतीय रेल',logoX,1.89,z(1.632),1.647,.205,s,'#142b45','','Devanagari')
    label('INDIAN  RAILWAYS',logoX,1.688,z(1.637),1.63,.165,s)
    for(let j=0;j<3;j++)box([saffron,pearl,teal][j],logoX-1.171*s,1.894-j*.089,z(1.633),.441,.089,.009)
    rod(navy,[logoX-1.171*s,1.805,z(1.637)],[logoX-1.171*s,1.805,z(1.645)],.039,24)
    label(role.toUpperCase(),(start+end)/2,3.211,z(1.635),2.34,.171,s)
    label('IR   26 0'+(index+1)+'   /   '+code,end-.953,1.776,z(1.637),1.52,.157,s,'#14283a','','Mono')
    label('NDLS   -   AGC',end-1.117,3.21,z(1.637),1.877,.183,s,'#ffac32','#101822','Mono')
    for(let j=0;j<3;j++)grid(accent,26,1,(u,v)=>{
      const h=.384*(u*u)*(3-2*u)
      return [end-4.9+u*2.61+j*.292+v*.153,1.491+h,1.633*s]
    },s>0)
  }
  cabin(g,cab,open,start,end,index)
  roofPlant(g,open,cab)
  const coach=g.finish()
  if(open){
    fitScreens(coach,pitch)
    registerWindows(coach)
  }
  arrange(coach)
  return coach
}
