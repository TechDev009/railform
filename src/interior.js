import {liftWindow} from './windows.js'
import {sides,pi,paint,slate,navy,steel,alloy,rubber,black,iron,gold,teal} from './workshop.js'
import {linen,porcelain,oak,brass,diffuser,graphite,bolster,caramel,windowPane,seatTag} from './finish.js'
import {layout} from './seating.js'

const vent=paint('Vent slot',0x323b3b,.08,.68)
const cases=[paint('Burgundy suitcase',0x774043),paint('Pine suitcase',0x354f48),paint('Denim case',0x344b66)]
function baggage(g,x,s,n){
  const {box,rod}=g,m=cases[n%3]
  const z=1.196*s
  box(m,x,3.194,z,.587,.208,.346,.045)
  for(let k=-3;k<=3;k++)box(m,x+k*.068,3.198,z-s*.174,.038,.145,.015,.007)
  box(iron,x,3.198,z-s*.187,.136,.024,.019,.008)
  for(const a of sides){
    box(rubber,x+.213*a,3.193,z,.022,.211,.356,.01)
    box(steel,x+a*.213,3.198,z-s*.182,.023,.045,.013)
    rod(iron,[x+a*.277,3.111,z-s*.125],[x+a*.277,3.111,z-s*.09],.024)
  }
}
export function fittings(g,i){
  const {section,box,rod,line,label,panel}=g
  const {start,end,centre,rows,pitch,first}=layout(i)
  const len=end-start,mid=(start+end)/2
  section('Roof')
  const n=i===0?7:9
  for(let j=0;j<n;j++){
    const x=start+len*(j+.5)/n
    if(i!==2)box(linen,x,3.425,0,len/n-.009,.047,1.56,.014)
    if(i!==2)box(porcelain,x,3.395,0,len/n-.047,.033,.463,.014)
    if(i!==2&&j%2===0){
      box(graphite,x,3.372,0,.837,.029,.289,.014)
      for(let k=-5;k<=5;k++)box(porcelain,x,3.354,k*.024,.811,.022,.012,.004,[.27,0,0])
      for(const t of sides)box(porcelain,x+t*.228,3.356,0,.011,.027,.285)
    }
    for(const s of sides){
      const lamp=i===2?.239:.551
      box(graphite,x,3.398,s*lamp,len/n-.018,.055,.14,.018)
      box(diffuser,x,3.369,s*lamp,len/n-.074,.022,.096,.01)
      box(oak,x,3.39,s*(i===2?.646:.73),len/n-.012,.034,.093,.012)
      if(i===2)continue
      box(porcelain,x,3.408,s*1.119,len/n-.012,.06,.683,.024)
      box(graphite,x,3.386,s*.862,len/n-.032,.036,.078)
      for(let k=0;k<3;k++)box(alloy,x,3.368,s*(.839+k*.024),len/n-.039,.012,.011)
    }
  }
  for(const s of sides){
    section(s>0?'Near side':'Far side')
    for(const u of [start+.066,end-.066])box(steel,u,3.167,.956*s,.049,.188,.043,.012)
    box(oak,mid,3.059,.957*s,len,.102,.068,.021)
    box(steel,mid,3.115,.957*s,len,.011,.065)
    box(diffuser,mid,3.009,.967*s,len,.012,.027)
    box(porcelain,mid,3.043,1.232*s,len,.046,.489,.02)
    for(let j=0;j<7;j++)rod(alloy,[start,3.075,s*(1.023+j*.066)],[end,3.075,s*(1.023+j*.066)],.011,8)
    rod(steel,[start,3.167,.956*s],[end,3.167,.956*s],.015)
    for(let j=0;j<=rows;j+=2){
      const x=start+.048+(len-.096)*j/rows
      line(alloy,[[x,3.075,1.444*s],[x,3.074,1.026*s],[x,3.12,.952*s],[x,3.31,.952*s],[x,3.406,1.068*s]],.021)
    }
    for(let j=s<0?1:3;j<rows-1;j+=5)baggage(g,first+j*pitch,s,j)
    box(steel,mid,1.389,1.448*s,len,.122,.046)
    box(oak,mid,2.076,s*1.444,len,.034,.11,.013)
    box(brass,mid,2.062,s*1.391,len,.013,.012)
  }
  section('08 Passenger cabin')
  for(const s of sides){
    const z=centre+s*(i===2?.229:.261)
    box(brass,mid,1.305,z,len,.003,.011)
    box(graphite,mid,1.305,z+.018*s,len,.003,.019)
  }
  for(const t of sides){
    const x=t<0?start:end
    const a=[0,pi/2,0]
    box(bolster[i],x,3.285,0,.142,.312,2.968,.035)
    panel(black,x-t*.083,3.276,0,1.664,.241,.04,.038,a)
    label('अगला स्टेशन    /    AGRA CANTT',x-t*.107,3.274,0,1.499,.125,1,'#ffbd59','#101618','Manrope',-t*pi/2)
    box(diffuser,x-t*.067,3.124,0,.034,.019,1.129)
    for(const s of sides){
      const far=s*1.477,near=centre+s*.469,z=(far+near)/2
      const w=Math.abs(far-near)
      box(porcelain,x,2.232,z,.093,1.858,w,.04)
      box(oak,x-t*.056,2.225,z,.026,1.762,w-.113,.012)
      box(bolster[i],x-t*.074,1.529,z,.025,.338,w-.113,.011)
      rod(steel,[x-t*.108,1.38,near+s*.085],[x-t*.108,3.129,near+s*.085],.022)
      for(const h of [1.394,3.086])rod(steel,[x,h,near+s*.085],[x-t*.11,h,near+s*.085],.022)
      const face=x-t*.086
      panel(bolster[i],face,2.756,z,.455,.41,.023,.033,a)
      label(['DTC','CC','2S'][i],face-t*.015,2.783,z,.324,.204,1,'#fff8e3','','Manrope',-t*pi/2)
      label('INDIAN RAILWAYS',face-t*.015,2.614,z,.367,.044,1,'#fff8e3','','Mono',-t*pi/2)
      panel(linen,face,2.267,z,.481,.243,.026,.02,a)
      label('निकास   /   EXIT',face-t*.016,2.302,z,.394,.074,1,'#143f3d','','Manrope',-t*pi/2)
      label(s*t>0?'→':'←',face-t*.016,2.206,z,.199,.097,1,'#143f3d','','Manrope',-t*pi/2)
    }
  }
}
export function windows(g,x,w,s,open){
  const {box,rod,panel,ring}=g,z=d=>d*s
  const h=.924,cy=2.55
  const clear=w-.164
  box(linen,x,1.704,z(1.469),w-.003,.77,.036)
  for(const a of sides){
    box(black,x+a*(w/2-.04),cy,z(1.553),.08,1.048,.146)
    box(black,x,cy+a*.487,z(open?1.601:1.559),w,.08,open?.051:.135)
  }
  ring(black,x,cy,z(open?1.607:1.581),w-.01,1.054,clear,h,open?.069:.121,.114)
  ring(steel,x,cy,z(1.643),clear+.046,h+.046,clear,h,.012,.089)
  ring(porcelain,x,cy,z(1.486),w-.002,1.074,clear-.017,h-.02,.069,.127)
  ring(graphite,x,cy,z(1.447),clear+.013,h+.008,clear-.018,h-.018,.014,.088)
  if(open){
    liftWindow(g,x,clear,s)
  }else{
    panel(windowPane,x,cy,z(1.607),clear+.01,h+.01,.015,.067)
    box(porcelain,x,2.969,z(1.431),clear-.048,.088,.049,.016)
    box(alloy,x,2.927,z(1.431),clear-.048,.012,.052)
  }
}
