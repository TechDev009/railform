import {pose,dimensions,sideBack,sideGuide,sideTop,panLength,runnerLength,swing} from './mechanism.js'
const el=id=>document.getElementById(id)
let mode=3
const fixed='#7296b1',moving='#72e4c6',rail='#c7d7e1',axis='#ffd290'
const rect=(x,y,w,h,fill,r=.012)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'"/>'
const pin=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r=".022" fill="'+axis+'" stroke="#102c3d" stroke-width=".008"/>'
const mm=n=>Math.round(n*1000)+' mm'
function draw(){
  const p=el('travel').valueAsNumber/100
  const three=mode===3,side=mode===0
  const d=dimensions(three),w=three?.665:mode===1?.773:.74
  const motion=kind=>pose({kind,t:1,x:0,y:0,z:0},p)
  const angle=motion(side?'side':'back')[3]*180/Math.PI
  const turn=(x,y,body)=>'<g transform="translate('+x+' '+y+') rotate('+angle+')">'+body+'</g>'
  const top=three?2.912:2.814
  let half=rect(1.08,1.303,.041,1.77,fixed)
  half+=rect(side?.025:1.034-w,top-.116,side?1.049:w,.065,fixed)+rect(side?0:1.034-w,top-.051,side?1.067:w,.103,rail,.025)
  let stats
  if(side){
    const [x]=motion('side'),[u]=motion('runner')
    half+=rect(.487,1.303,.532,.327,fixed)+rect(.961,1.694,.034,.59,rail)
    half+=rect(u-runnerLength/2,sideTop-.12,runnerLength,.035,rail)
    half+=rect(x-panLength,sideTop-.084,panLength,.084,moving,.023)
    half+=turn(x,sideTop,rect(0,-.084,sideBack,.084,moving,.02)+pin(sideBack,0)+pin(0,0))
    stats=[['Open gap between pans',mm(2*(x-panLength))],['Pan travel per end',mm(sideGuide-sideBack*Math.cos(swing)-x)],['Back length',mm(sideBack)],['Flat berth span','1,956 mm']]
  }else{
    const {pivot,height,radius,seat}=d
    half+=rect(1.064-w,1.303,w-.06,seat-1.385,fixed)+rect(1.034-w,seat-.08,w,.08,rail,.026)
    half+=rect(pivot,height-.03,1.066-pivot,.064,fixed)
    if(three)half+=rect(.818+motion('head')[0],2.389,.13,.204,rail,.038)
    half+='<path d="M '+(pivot-radius)+' '+height+' A '+radius+' '+radius+' 0 0 1 '+(pivot-radius*Math.cos(swing))+' '+(height-radius*Math.sin(swing))+'" stroke="#c9dce6" fill="none" stroke-width=".005" stroke-dasharray=".017 .015"/>'
    half+=turn(pivot,height,rect(-radius,-.029,radius,.095,moving,.017)+pin(0,0))
    stats=[['Seat height above floor',mm(seat-1.303)],['Pivot above floor',mm(height-1.303)],['Moving panel depth',mm(radius)],['Lower sleeping surface','1,860 × '+Math.round(w*1000)+' mm']]
  }
  el('parts').innerHTML=rect(-1.14,1.295,2.28,.014,rail)+half+'<g transform="scale(-1 1)">'+half+'</g>'
  const code=['Side berth','1A','2A','3A'][mode]
  el('walk').href=['Nila','Kesar','Raat','Nila'][mode]+'.html#sleep-'+(side?'side':'bay')+'-'+el('travel').value
  el('walk').textContent='Open '+(side?'side berth':code)+' in 3D ↗'
  el('view').textContent=(side?'Longitudinal':code+'  /  Transverse')+' section  ·  100 mm grid'
  el('name').textContent=side?'Two seats share one bed':three?'The backrest is the middle bed':'The backrest parks overhead'
  el('phase').textContent=(p===0?'Seated':p===1?'Flat':Math.round(p*100)+'% travel')+'  /  '+angle.toFixed(1)+'° from horizontal'
  el('explain').textContent=side?'The pans run towards each other on telescoping slides. Each back follows a vertical guide until all four cushions are level.':three?'The head pads retract. Each padded back swings up on a long hinge. Once level, pins slide into the panel at both ends. The lower cushion stays put.':'The padded backs rotate up and latch under the upper berths. The same seat cushion gives a full-length bed. A First AC coupé uses just one side and a fixed desk.'
  el('limits').textContent=side?'A 6 mm centre seam remains. The prototype needs a positive centre latch and a comfort test across the joints. Choose Side mechanism in the 3D viewer.':three?'The nominal gap above the middle mattress is about 435 mm before bedding. Headroom, restraint and access need a full-size trial.':'The lift panel reduces clear space over the lower bed to about 765 mm. Both ends need secure latches and controlled lowering.'
  el('numbers').innerHTML=stats.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')
  for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',b.dataset.mode===String(mode))
}
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>{mode=parseInt(b.dataset.mode,10);draw()}
el('travel').oninput=draw
el('sit').onclick=()=>{el('travel').value=0;draw()}
el('sleep').onclick=()=>{el('travel').value=100;draw()}
draw()
