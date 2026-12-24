import {paint,pi,sides,steel,slate,iron} from './workshop.js'
import {fabric,bolster,headrest,porcelain,graphite,diffuser,linen,brass,bind} from './finish.js'
import {suite,coupe,suiteNumber} from './suites.js'
import {inlay,lamp,walnut,wine,deepWine,lake,sand} from './craft.js'
import {bays,bayPitch,bayCentre,triple} from './service.js'
import {dimensions,sideGuide,sideBack,sideTop,panLength,runnerLength} from './mechanism.js'

const ink=paint('Cobalt',0x20466e,.16,.37)
const jade=paint('Eucalyptus',0x106560,.12,.4)
const frost=paint('Ice blue',0xa5c0d1,.08,.5)
const mist=paint('Sea mist',0x81b8b3,.09,.55)
const curtain=paint('Dove acoustic fabric',0x8b9da9,.01,.92,{map:fabric[0].map})
const led=paint('Reading light',0xfff8df,.05,.35,{emissive:0xffdfad,emissiveIntensity:1.7})
const high=['Backrest to middle berth','The lower bench stays fixed. Its padded back swings up on the long hinge. Pins extend into the end supports when level. Each side pair slides together on perpendicular guides.']
export const nightFleet=[
  {name:'Vande Kesar',type:'First AC',code:'1A',ref:'LHB First AC',role:'First AC',seats:24,accent:deepWine,
    features:[['Private rooms','Four four-berth cabins alternate with four two-berth coupés. Each sofa back lifts under the upper bed, freeing the full seat cushion for sleeping.'],['Work and rest','A floating desk, task light and sliding privacy door enclose each coupé. The lower plinth holds a linen drawer.']]},
  {name:'Vande Raat',type:'AC two-tier',code:'2A',ref:'VB Sleeper / LHB',role:'AC two-tier',seats:48,accent:ink,
    features:[['Open bays','Two wide sofas per bay. The upholstered backs pivot under the fixed upper beds. Each lower bench becomes a flat berth.'],['Side bed','Both seat pans slide inward as their back cushions follow vertical rails. The four surfaces meet at one height.']]},
  {name:'Vande Nila',type:'AC three-tier',code:'3A',ref:'VB Sleeper / LHB',role:'AC three-tier',seats:64,accent:lake,
    features:[high,['Personal spaces','Eight bays with six transverse and two longitudinal berths each. Soft head pads, individual task lights and sealed glazing.']]},
  {name:'Vande Tara',type:'Sleeper',code:'SL',ref:'LHB Sleeper',role:'Non-AC sleeper',seats:64,accent:jade,
    features:[high,['Personal air','Each bay has eight outlets beneath fixed bunks for sitting and eight at berth level for sleeping. Twelve recessed cross-flow fans circulate cabin air. Sixteen lower panes lift behind clear guards. Fans cannot cool below outdoor temperature.']]}
]
function scheme(i){
  const cloth=[null,wine,fabric[1],lake,fabric[2]][i]
  const base=[null,deepWine,bolster[1],ink,bolster[2]][i]
  return {i,cloth,base,accent:[null,sand,frost,frost,mist][i],head:i===4?headrest[2]:headrest[1]}
}
const centre=-.458,length=1.86
function upper(g,m,x,height,z,width,len,side=false,sign=1){
  const {box,section}=g
  section('Fixed upper bunks')
  function pad(mat,a,b,c,w,h,d,r){
    if(side)box(mat,x+c,height+b,z+a,d,h,w,r)
    else box(mat,x+a*sign,height+b,z+c,w,h,d,r)
  }
  pad(porcelain,0,-.083,0,width+.025,.066,len+.008,.029)
  pad(m.base,0,-.061,0,width+.028,.023,len+.012,.011)
  pad(linen,0,0,0,width,.104,len,.046)
  pad(m.cloth,0,.064,.218,width+.003,.043,len-.478,.019)
  pad(linen,0,.073,-len/2+.205,width-.103,.096,.344,.045)
  pad(m.accent,0,.088,len/2-.21,width+.005,.018,.271,.009)
  pad(diffuser,0,-.119,0,.022,.006,len-.325)
  for(const t of sides)pad(m.base,-width/2+.025,.015,t*.47,.031,.197,.032,.014)
  pad(m.base,-width/2+.025,.144,0,.043,.158,1.018,.021)
  pad(m.accent,-width/2+.025,.219,0,.045,.015,.954,.007)
}
// In joint groups the long hinge axis is local Z. Every piece of upholstery,
// including the textile face and pull strip, moves with the structural tray.
function backrest(g,m,k,t,d,crown){
  const {section,box,rod}=g
  const three=triple(m.i),x=bayCentre(k),{height:y,pivot,radius:r}=d
  const a=x+t*pivot, id=m.i+'-'+k+'-'+t
  const name=three?'Middle berth':'Lift back'
  const n=three?3:2, pitch=length/n
  section('Fixed hinge rails')
  box(m.base,a+t*.071,y-.018,centre,.072,.047,length,.012)
  if(three)box(m.cloth,a+t*.062,y+.033,centre,.083,.068,length,.017)
  for(const s of sides){
    const z=centre+s*.936
    rod(steel,[a,y,z-.016],[a,y,z+.016],.026,16)
    rod(m.base,[a,y,z-.019],[a,y,z+.019],.016,16)
  }
  section(name+' '+id,{kind:'back',t,x:a,y,z:centre})
  box(porcelain,-t*r/2,-.015,0,r,.029,length,.014)
  box(m.base,-t*(r/2+.001),.003,0,r-.005,.019,length,.008)
  box(m.cloth,-t*(r/2+.004),.037,0,r-.012,.058,length-.004,.027)
  for(let i=0;i<n;i++){
    const z=(i+.5-n/2)*pitch
    for(const b of sides){
      box(m.base,-t*r*.52,.066,z+b*(pitch/2-.024),r-.09,.002,.003)
      box(m.accent,-t*r*.52,.0665,z+b*(pitch/2-.03),r-.094,.002,.002)
    }
    for(let j=-3;j<=3;j++)box(m.base,-t*r*.44,.0665,z+j*.027,r*.37,.002,.003)
    if(!three)box(m.head,-t*.112,.079,z,.188,.049,pitch-.124,.024)
  }
  box(m.accent,-t*(r-.018),.031,0,.034,.066,length-.025,.016)
  box(inlay,-t*(r-.001),.025,0,.011,.038,.185,.005)
  box(led,-t*r,.026,0,.012,.009,.106,.004)
  box(inlay,-t*(r-.07),-.03,0,.029,.004,1.69)
  box(diffuser,-t*(r-.07),-.034,0,.013,.005,1.62)
  for(const s of sides){
    const z=centre+s*.949,edge=s>0?x+t*.612:x+t*.799
    section('End receivers')
    box(m.base,edge,(crown-.102+y)/2,z,.044,crown-.102-y,.029,.012)
    box(m.base,edge,crown-.093,z-s*.026,.072,.058,.075,.016)
    box(brass,edge,y+.061,z,.048,.008,.033)
    box(brass,edge,y-.014,z,.063,.064,.03,.014)
    rod(graphite,[edge,y-.014,z-.016],[edge,y-.014,z+.016],.015)
    // Pins are mounted in the stationary cheeks and extend into the horizontal tray.
    section('Catch '+id+'-'+s,{kind:'pin',t:-s,x:edge,y:y-.014,z:z+s*.011})
    rod(steel,[0,0,-.024],[0,0,.024],.011,16)
    rod(m.accent,[0,0,s*.02],[0,0,s*.028],.017,16)
  }
  if(!three)return
  section('Head guides')
  for(let j=-1;j<=1;j++){
    for(const h of [2.45,2.53])box(steel,a+t*.087,h,centre+pitch*j,.114,.022,.062,.006)
  }
  section('Head slide '+id,{kind:'head',t,x:0,y:0,z:0})
  for(let j=-1;j<=1;j++){
    const z=centre+pitch*j
    box(m.base,a-t*.011,2.493,z,.058,.231,.578,.06)
    box(m.head,a-t*.073,2.493,z,.079,.195,.525,.05)
    for(const b of sides)box(m.base,a-t*.078,2.493,z+.264*b,.094,.189,.048,.023)
  }
}
function bench(g,m,k,t,start,pair){
  const {box,rod,section,label}=g,three=triple(m.i)
  const x=bayCentre(k),d=dimensions(three),y=d.seat
  const width=m.i===1?.773:three?.665:.74
  const a=x+t*(1.034-width/2),crown=three?2.912:2.814
  section('Continuous lower sofa')
  box(graphite,a,(1.316+y-.117)/2,centre,width-.07,y-.117-1.316,length-.042,.029)
  box(porcelain,a,y-.113,centre,width+.002,.054,length,.025)
  box(m.base,a,y-.081,centre,width,.029,length,.014)
  box(m.cloth,a,y-.04,centre,width,.08,length,.038)
  box(m.accent,a-t*(width/2-.003),y-.065,centre,.009,.009,length-.073,.004)
  for(const s of sides){
    const z=centre+s*.45
    const h=y-1.488
    box(walnut,a-t*(width/2-.033),1.34+h/2,z,.026,h,.876,.012)
    box(inlay,a-t*(width/2-.018),y-.201,z,.012,.028,.163,.006)
    box(led,a-t*(width/2-.034),1.332,z,.016,.008,.739)
  }
  section('Acoustic lining')
  const face=x+t*1.063
  g.panel(walnut,face,2.064,centre,1.776,.541,.021,.066,[0,pi/2,0])
  g.panel(m.base,face-t*.013,2.11,centre,1.676,.087,.012,.043,[0,pi/2,0])
  box(led,face-t*.022,2.127,centre,.009,.009,1.515)
  for(let j=0;j<12;j++)box(graphite,face-t*.014,1.954,-1.154+j*.019,.011,.089,.005)
  for(const h of [1.946,2.005]){
    box(inlay,face-t*.014,h,.161,.012,.044,.234,.006)
    for(const v of sides)box(brass,face-t*.022,h,.161+v*.055,.006,.01,.039)
  }
  backrest(g,m,k,t,d,crown)
  upper(g,m,a,crown,centre,width,length,false,t)
  section('Steps and lights')
  const post=x+t*.612
  const cx=post+t*.15
  for(const s of sides)box(m.base,cx+s*.15,s===-t?(d.height+1.314-.03)/2:(crown+1.314-.105)/2,.491,.032,s===-t?d.height-1.314-.03:crown-1.314-.105,.036,.013)
  for(let n=0;n<5;n++){
    const b=1.49+n*.261
    box(brass,cx,b,.495,.268,.031,.054,.014)
    box(graphite,cx,b+.016,.494,.246,.004,.027)
  }
  const num=start+(pair||t<0?0:three?3:2)
  box(m.base,cx,crown-.083,.511,.342,.106,.027,.013)
  label(three?[num,num+1,num+2].join('   '):num+'     '+(num+1),cx,crown-.082,.526,.254,.051,1,'#f0fbff')
  for(const h of [1.942,crown+.275]){
    const u=x+t*.865
    box(inlay,u,h,-1.421,.209,.087,.03,.014)
    rod(brass,[u-.052,h,-1.408],[u-.052,h,-1.391],.031,18)
    rod(led,[u-.052,h,-1.39],[u-.052,h,-1.389],.022,18)
    for(const b of sides)box(steel,u+.038+b*.021,h,-1.404,.028,.008,.006)
  }
}
function sidePair(g,m,k,start){
  const {section,box,rod,label}=g
  const x=bayCentre(k),z=1.179,y=sideTop
  const crown=2.814
  section('Side carriage frame')
  for(const s of sides){
    box(m.base,x+s*.753,1.478,z,.532,.329,.431,.027)
    box(walnut,x+s*.753,1.476,.948,.464,.224,.018,.012)
    box(graphite,x+s*.753,1.548,.933,.143,.025,.009,.004)
    
    for(const t of sides){
      box(porcelain,x+t*.755,1.603,z+s*.232,.534,.038,.036,.012)
      const a=x+t*sideGuide
      box(m.base,a,1.978,z+s*.263,.036,.608,.018,.009)
      box(steel,a,1.978,z+s*.263-s*.01,.017,.538,.004)
    }
  }
  upper(g,m,x,crown,z,.515,1.982,true)
  section('Side carriage frame')
  for(const t of sides)box(m.base,x+.846+t*.13,2.076,.889,.03,1.518,.032,.014)
  for(let n=0;n<5;n++)box(brass,x+.846,1.49+n*.261,.889,.254,.029,.054,.013)
  box(m.base,x,crown-.083,.913,.347,.102,.027,.013)
  label((start+4)+'     '+(start+5),x,crown-.08,.896,.242,.056,-1,'#f0fbff')
  for(const t of sides){
    const id=m.i+'-'+k+'-'+t
    const guide={t,x,y,z}
    section('Side runner '+id,{...guide,kind:'runner'})
    for(const s of sides)box(steel,0,-.102,s*.232,runnerLength,.035,.028,.006)
    section('Side carriage '+id,{...guide,kind:'pan'})
    box(porcelain,-t*panLength/2,-.073,0,panLength,.022,.507,.01)
    box(m.cloth,-t*panLength/2,-.033,0,panLength,.066,.51,.03)
    box(m.accent,-t*panLength/2,-.052,-.254,panLength-.022,.009,.006)
    rod(brass,[0,-.004,-.264],[0,-.004,-.247],.016)
    section('Side recliner '+id,{...guide,kind:'side'})
    box(m.base,t*sideBack/2,-.074,0,sideBack-.002,.02,.507,.01)
    box(m.cloth,t*sideBack/2,-.033,0,sideBack-.003,.066,.51,.03)
    box(m.accent,t*(sideBack-.064),-.03,0,.124,.06,.508,.028)
    for(let j=-3;j<=3;j++)box(m.base,t*.205,.0004,j*.033,.149,.001,.003)
    for(const s of sides)rod(steel,[t*sideBack,0,s*.237],[t*sideBack,0,s*.266],.012)
    section('Screen folds')
    const u=x+t*1.012
    const h=m.i===4?.816:1.966
    for(let n=0;n<5;n++)box(curtain,u-t*n*.017,2.38,.487+Math.sin(n*2)*.013,.022,h,.029,.01)
    box(m.base,u-t*.034,2.166,.501,.109,.081,.022,.01)
    box(m.accent,u-t*.034,2.166,.514,.056,.008,.004)
  }
}
function bay(g,m,k){
  const {box,rod,section}=g,x=bayCentre(k)
  const first=m.i===1,three=triple(m.i)
  const start=first?suiteNumber(k):k*(three?8:6)+1
  const pair=first&&coupe(k)
  for(const t of sides)if(!pair||t>0)bench(g,m,k,t,start,pair)
  section('Window console')
  box(porcelain,x,1.689,-1.431,.447,.737,.064,.032)
  box(inlay,x,1.708,-1.395,.318,.355,.029,.014)
  for(let i=-6;i<=6;i++)box(slate,x+i*.02,1.71,-1.377,.006,.273,.011,.003)
  box(m.base,x,2.003,-1.237,.399,.061,.394,.029)
  box(sand,x,2.035,-1.237,.403,.024,.397,.012)
  box(led,x,1.977,-1.069,.337,.006,.009)
  for(const t of sides){
    box(m.base,x+t*.088,1.944,-1.327,.023,.102,.167,.01)
    rod(brass,[x+t*.096,2.047,-1.217],[x+t*.096,2.05,-1.217],.057,28)
    rod(graphite,[x+t*.096,2.05,-1.217],[x+t*.096,2.051,-1.217],.05,28)
    lamp(g,x+t*.884,2.53,-1.443,1,.551)
  }
  if(first)suite(g,k)
  else sidePair(g,m,k,start+(three?2:0))
}
export function berths(g,i){
  const m=scheme(i),{section,box,label}=g
  section('Roof')
  if(i!==4){
    box(linen,0,3.449,0,17.7,.058,2.982)
    for(const t of sides){
      box(graphite,0,3.41,t*.825,17.7,.026,.142)
      for(let j=-2;j<=2;j++)box(porcelain,0,3.392,t*.825+j*.028,17.7,.016,.014)
    }
  }
  for(const z of [-1.08,i===4?.245:.423,.932]){
    box(inlay,0,3.394,z,17.7,.04,.076)
    box(diffuser,0,3.371,z,17.59,.011,.035)
  }
  for(let k=0;k<=bays;k++){
    const x=bayCentre(k)-bayPitch/2
    section('Bay dividers')
    box(porcelain,x,2.351,-.497,.047,2.087,1.913,.022)
    box(m.base,x,2.329,.463,.068,2.024,.047,.018)
    box(diffuser,x,2.364,.489,.01,1.828,.008)
    for(const s of sides){
      box(walnut,x+s*.034,3.115,-.541,.024,.445,1.614,.011)
      box(diffuser,x+s*.055,3.285,-.563,.032,.014,1.42)
    }
    if(i===1){
      box(porcelain,x,2.351,.523,.047,2.087,.154,.019)
      if(k<bays)bay(g,m,k)
      continue
    }
    section('Side berth frames')
    box(porcelain,x,2.352,1.178,.055,2.072,.545,.02)
    box(m.base,x,2.352,.917,.069,2.058,.032,.014)
    section('Aisle')
    box(m.base,x,3.265,.673,.074,.24,.469,.03)
    for(const s of sides)label(k===bays?'EXIT':'BAY  0'+(k+1),x+s*.041,3.26,.673,.296,.067,1,'#fff3d5','','Mono',s*pi/2)
    if(k<bays)bay(g,m,k)
  }
  section('Aisle')
  for(const t of sides){
    box(brass,0,1.307,(i===1?1.036:.665)+t*.192,17.7,.004,.009)
    box(m.base,0,1.306,(i===1?1.036:.665)+t*.21,17.7,.004,.016)
  }
}
