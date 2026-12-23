import {sides,pi,rubber,iron,slate,steel,alloy,navy,black,gold,pearl,red} from './workshop.js'

export function runningGear({section,box,rod,line,panel},cab){
  const radius=cab?.476:.4575
  for(const pivot of [-7.45,7.45]){
    section(pivot<0?'01 Forward bogie':'02 Rear bogie')
    box(iron,pivot,.78,0,1.32,.32,2.57,.05)
    for(const sign of sides){
      const x=pivot+sign*1.28
      rod(iron,[x,radius,-1.28],[x,radius,1.28],.092,20)
      for(const s of sides){
        function disc(m,r,z,d,n=36){
          rod(m,[x,radius,s*(z-d/2)],[x,radius,s*(z+d/2)],r,n)
        }
        disc(slate,radius+.028,.822,.027)
        disc(steel,radius,.889,.133)
        disc(iron,radius-.04,.954,.025)
        disc(slate,.28,.964,.02)
        disc(iron,.17,1,.15)
        disc(steel,.265,.47,.064);disc(slate,.19,.47,.09)
        box(rubber,x,radius,s*1.16,.43,.35,.31,.048)
        disc(slate,.158,1.33,.075,24)
        disc(iron,.119,1.38,.04,24)
        disc(steel,.072,1.41,.024,18)
        for(let k=0;k<6;k++){
          const a=x+.129*Math.cos(k*pi/3),b=radius+.129*Math.sin(k*pi/3)
          rod(alloy,[a,b,1.36*s],[a,b,s*1.4],.017,6)
        }
        for(const t of sides){
          const spring=x+t*.265
          rod(iron,[spring,.53,1.2*s],[spring,.91,1.2*s],.093)
          line(slate,Array.from({length:51},(_,i)=>[spring+.104*Math.cos(i*.628),.54+i*.007,1.2*s+.104*Math.sin(i*.628)]),.022,6)
        }
        box(slate,x,.9,1.21*s,.92,.14,.31,.035)
        rod(slate,[x-.22*sign,.5,s*1.32],[pivot+.38*sign,.62,s*1.32],.079)
        rod(steel,[x-.22*sign,.53,s*1.356],[pivot+.62*sign,.93,s*1.356],.039)
        rod(iron,[x-.22*sign,.53,s*1.356],[pivot+.82*sign,.794,s*1.356],.064)
        box(slate,x+.53*sign,.44,s*.976,.1,.27,.085)
      }
    }
    for(const s of sides){
      box(iron,pivot,.693,1.21*s,1.62,.29,.31,.05)
      box(slate,pivot,.67,1.366*s,.82,.21,.032,.014)
      for(let k=0;k<3;k++)rod(rubber,[pivot,.865+.083*k,1.12*s],[pivot,.945+.083*k,1.12*s],.327,24)
      rod(steel,[pivot-.53,.53,s*1.409],[pivot+.53,.53,s*1.409],.04)
      rod(iron,[pivot-.51,.53,s*1.409],[pivot+.16,.53,s*1.409],.069)
      for(const t of sides)box(gold,pivot+t*.546,.53,1.41*s,.057,.106,.116)
    }
  }
  section('03 Underframe and cabinets')
  box(iron,cab?1.1:0,1.134,0,cab?21.26:23.48,.204,2.965,.035)
  for(const s of sides){
    rod(iron,[-5.24,.846,s*.64],[5.24,.846,s*.64],.28,20)
    for(let i=0;i<7;i++){
      const x=(i-3)*1.49
      box(iron,x,.776,s*1.232,1.48,.723,.52,.033)
      panel(slate,x,.77,s*1.505,1.454,.663,.036,.045)
      for(const j of sides)box(steel,x+.612*j,.995,s*1.531,.104,.035,.02)
      if(i%3===1){
        panel(black,x,.71,s*1.526,1.205,.386,.02,.03)
        for(let j=0;j<7;j++)box(iron,x,.557+j*.052,s*1.54,1.195,.02,.025)
      }else {
        box(iron,x,.64,s*1.53,.147,.06,.02)
        box(alloy,x-.45,.56,s*1.528,.14,.069,.01)
      }
    }
  }
}
export function gangway({box,panel,section,rod},sign){
  section(sign>0?'Rear gangway':'Forward gangway')
  const rot=[0,pi/2,0]
  panel(navy,11.741*sign,2.363,0,3.19,2.688,.068,.21,rot)
  panel(iron,11.794*sign,2.359,0,1.79,2.52,.062,.15,rot)
  for(let i=0;i<4;i++)panel(i===3?iron:rubber,(11.826+i*.044)*sign,2.375,0,1.664,2.383,.044,.172,rot)
  panel(black,11.976*sign,2.375,0,1.41,2.196,.012,.115,rot)
  panel(slate,11.985*sign,2.375,0,1.185,2.06,.01,.078,rot)
  for(const s of sides){
    panel(black,11.994*sign,2.598,s*.277,.433,.834,.01,.062,rot)
    for(let j=0;j<2;j++)rod(j?red:pearl,[11.77*sign,2.9+j*.164,1.242*s],[11.8*sign,2.9+j*.164,1.242*s],.064,16)
    box(iron,11.295*sign,.8,s*1.07,.81,.573,.696,.053)
  }
  box(rubber,11.65*sign,.828,0,.685,.362,.65,.042)
}
export function track(g){
  // Rail heads are 72 mm wide. Gauge is measured between their inner faces.
  const {box,section}=g
  section('Broad gauge display track')
  for(let j=-19;j<=19;j++){
    box(alloy,j*.66,-.26,0,.246,.173,2.762,.035)
    for(const s of sides){
      box(iron,j*.66,-.174,s*.874,.227,.033,.361)
      for(const a of sides)box(slate,j*.66,-.143,s*.874+a*.119,.101,.065,.054,.015)
    }
  }
  for(const s of sides){
    box(slate,0,-.151,s*.874,25.93,.031,.149)
    box(iron,0,-.093,s*.874,25.93,.117,.023)
    box(steel,0,-.023,s*.874,25.93,.046,.072,.009)
  }
  return g.finish()
}
