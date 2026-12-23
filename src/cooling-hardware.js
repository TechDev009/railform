import {paint,sides,steel,pearl,slate,iron,teal} from './workshop.js'
const feed=paint('Service water',0x159ab6,.36,.31)
const plates=paint('Dry channels',0x519ab0,.38,.38)
const wick=paint('Wet channels',0x40746d,.19,.62)

// The core and wet exhaust are on the outdoor side of the existing dry supply fan.
export function cooler(g,x){
  const {section,box,rod}=g
  section('Indirect heat exchangers')
  for(const s of sides)box(slate,x,4.046,s*.694,1.038,.025,.796,.011)
  // The split base keeps the dry outlet open above the filter.
  for(const s of sides){
    box(steel,x+s*.508,4.173,0,.018,.267,2.166)
    box(teal,x,4.116,s*1.077,1.021,.029,.035)
    for(let j=0;j<5;j++)box(iron,x,4.108+.041*j,s*1.064,.972,.013,.056,0,[s*.52,0,0])
    for(let j=-16;j<=16;j++){
      box(j%2?plates:wick,x+j*.029,4.18,s*.651,.013,.223,.649)
    }
    rod(feed,[x-.49,4.283,s*.424],[x+.49,4.283,s*.424],.012)
    box(steel,x,4.068,s*.639,.975,.024,.749)
  }
  section('Cooler skins')
  box(pearl,x,4.319,0,1.059,.05,2.221,.024)
  box(slate,x,4.35,0,.708,.022,.499,.01)
  for(let j=-6;j<=6;j++)box(iron,x+j*.047,4.368,0,.023,.016,.455)
  section('Working air extractors')
  rod(iron,[x,4.24,0],[x,4.302,0],.065)
  for(let j=0;j<7;j++){
    const a=j*2*Math.PI/7
    box(wick,x+.122*Math.cos(a),4.276,.122*Math.sin(a),.163,.014,.062,0,[.4,-a,0,'YXZ'])
  }
}
export function serviceTanks({section,box,rod}){
  section('Cooling water and pumps')
  for(const s of sides){
    const x=s*.616
    box(slate,x,.777,0,1.13,.478,.581,.059)
    for(const u of sides)box(steel,x+.356*u,.777,0,.042,.49,.59,.018)
    rod(feed,[x,.536,0],[x,.536,.356],.028)
    box(teal,x,.706,.263,.313,.133,.076,.025)
  }
}
