import {sides,pi,pearl,navy,black,iron,slate,rubber,steel,saffron,light,visor,red,gold,teal} from './workshop.js'
const profile=[
  [.32,-11.31,1.288],[.54,-11.49,1.43],[.86,-11.655,1.512],[1.2,-11.753,1.575],
  [1.45,-11.77,1.617],[1.72,-11.727,1.62],[1.98,-11.611,1.62],
  [2.25,-11.394,1.62],[2.76,-10.917,1.62],[3.35,-10.281,1.62],
  [3.57,-10.009,1.62],[3.79,-9.692,1.556],[3.947,-9.342,1.38],[4.04,-8.83,0]
]
export function halfWidth(y){
  return y<3.5?1.62:1.62*Math.sqrt(Math.max(0,1-((y-3.5)/.54)**2))
}
function value(y,k){
  const i=profile.findIndex(p=>p[0]>=y)
  if(i===0)return profile[0][k]
  if(i<0)return profile.at(-1)[k]
  const a=profile[i-1],b=profile[i],p=profile[Math.max(0,i-2)],q=profile[Math.min(i+1,profile.length-1)]
  const d=b[0]-a[0],t=(y-a[0])/d
  return a[k]+(b[k]-a[k])*t*t*(3-2*t)+d*t*(1-t)*((1-t)*(b[k]-p[k])/(b[0]-p[0])-t*(q[k]-a[k])/(q[0]-a[0]))
}
const join=-7.7
function surface(t,y,offset=0){
  const x=value(y,1),w=y>3.5?halfWidth(y):value(y,2)
  const depth=Math.min(2.37,join-x-.035)
  const a=Math.min(1,Math.abs(t))*pi/2
  const tail=Math.max(0,Math.abs(t)-1)*(join-x-depth)
  return [x+depth*(1-Math.cos(a))+tail-offset*Math.cos(a),y,(w+offset)*Math.sin(a)*Math.sign(t)]
}
export function cabFace(g){
  const {section,grid,box,line,rod,panel,label}=g
  section('04 Formed cab shell')
  for(const s of sides){
    function wrap(m,l,r,b,t,off=0,nu=64,nv=12){
      grid(m,nu,nv,(u,v)=>{
        const a=l+(r-l)*u
        return surface(a*s,b(a)*(1-v)+t(a)*v,off)
      },s<0)
    }
    const c=h=>()=>h
    const lip=t=>.66+.245*Math.sin(Math.min(1,t)*pi*.5)**2+.105*Math.max(0,t-1)
    const belt=t=>1.03+.325*Math.min(1,t)**2*(3-2*Math.min(1,t))
    const sweep=t=>1.171+.323*Math.min(1,t)**2*(3-2*Math.min(1,t))
    wrap(iron,0,2,c(.32),lip)
    wrap(navy,0,2,lip,belt)
    wrap(saffron,0,2,belt,sweep)
    wrap(pearl,0,2,sweep,c(2.085),0,80,16)
    grid(iron,54,3,(u,v)=>{
      const [x,y,z]=surface(s*2*u,.32)
      return [x,y,z*v]
    })
    section(s===1?'Near glazing':'Offside cab')
    wrap(pearl,0,2,c(2.085),c(3.5),0,80,28)
    section('Cab canopy')
    grid(pearl,80,24,(u,v)=>surface(2*s*u,3.5+.54*Math.sin(v*pi/2)),s<0)
    section('04 Formed cab shell')
    wrap(steel,0,2,lip,t=>lip(t)+.027,.004,64,2)
    const sill=t=>2.099+.255*Math.min(1,t)**2
    const brow=t=>3.692-.372*Math.min(1,t)**2
    section(s===1?'Near glazing':'Offside cab')
    wrap(black,0,1.99,sill,brow,.009,80,24)
    wrap(visor,0,.62,t=>sill(t)+.092+.097*(t/.62)**8,t=>brow(t)-.091-.129*(t/.62)**8,.019,54,24)
    wrap(visor,.711,1.85,t=>sill(t)+.068+.071*((t-1.28)/.57)**8,t=>brow(t)-.071-.09*((t-1.28)/.57)**8,.019)
    wrap(saffron,0,2,t=>sill(t)-.067,t=>sill(t)-.002,.014,56,3)
    wrap(navy,0,2,t=>brow(t),t=>brow(t)+.076,.014)
    section('04 Formed cab shell')
    function blade(m,lo,hi,cy,h,off){
      const f=a=>Math.sqrt(Math.max(.001,1-((2*a-lo-hi)/(hi-lo))**6))
      wrap(m,lo,hi,t=>cy(t)-h*f(t),t=>cy(t)+h*f(t),off,48,6)
    }
    const centre=t=>1.569+.47*(t-.245)
    blade(navy,.188,.94,centre,.189,.012)
    blade(black,.206,.919,centre,.161,.022)
    blade(light,.241,.857,t=>centre(t)+.087,.021,.031)
    blade(saffron,.274,.84,t=>centre(t)-.119,.013,.03)
    for(const a of [.298,.41,.514,.641]){
      const y=centre(a)-.025
      rod(steel,surface(s*a,y,.019),surface(s*a,y,.058),.077,24)
      rod(a>.6?red:light,surface(s*a,y,.057),surface(s*a,y,.068),.055,24)
    }
    const arm=(a,y,b,h,r,m)=>line(m,Array.from({length:13},(_,k)=>surface(s*(a+(b-a)*k/12),y+(h-y)*k/12,.048)),r)
    section(s===1?'Near glazing':'Offside cab')
    arm(.45,2.205,.19,2.455,.018,rubber)
    arm(.039,2.345,.445,2.62,.022,rubber)
    arm(.026,2.326,.47,2.62,.007,steel)
    section('04 Formed cab shell')
    wrap(rubber,0,.22,c(.767),c(1.307),.023)
    wrap(navy,0,.207,c(.785),c(1.291),.03)
    wrap(black,0,.433,c(.457),t=>.578+.09*t,.017,44,5)
    for(let j=0;j<3;j++)wrap(slate,0,.42,c(.475+.04*j),c(.487+.04*j),.025,24,1)
    section(s===1?'Near glazing':'Offside cab')
    wrap(black,0,.174,c(3.22),c(3.453),.033)
    for(let j=0;j<2;j++){
      const a=s*(.047+.071*j)
      const p=surface(a,3.337,.036)
      const point=d=>[p[0]-.67*d,p[1]+.74*d,p[2]]
      rod(steel,point(-.014),point(.022),.081,24)
      rod(light,point(.022),point(.03),.061,24)
    }
    section('04 Formed cab shell')
    box(iron,-8.535,.696,1.39*s,1.688,.657,.122,.045)
    box(navy,-7.715,1.181,1.539*s,.055,.34,.087)
  }
  section('05 Cab insignia')
  const badge=[-11.727,1.766,0]
  function coin(m,r,x){rod(m,[x+.062,badge[1],0],[x,badge[1],0],r,48)}
  coin(navy,.194,-11.774);coin(steel,.164,-11.783);coin(navy,.148,-11.79)
  for(let i=0;i<24;i++){
    const a=i*pi/12
    rod(pearl,[-11.795,1.766,0],[-11.795,1.766+.133*Math.cos(a),.133*Math.sin(a)],.004,6)
  }
  coin(pearl,.032,-11.804)
  for(let i=0;i<3;i++)box([saffron,pearl,teal][i],-11.815,1.46-.033*i,0,.013,.033,.324)
  label('RF  01',-11.792,1.076,0,.418,.122,1,'#f9f8ef','','Mono',-pi/2)
  box(iron,-8.97,.345,0,2.515,.047,2.445,.02)
}
