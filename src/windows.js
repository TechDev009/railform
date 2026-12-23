import {scenario} from './air-budget.js'
import {sides,steel,alloy,rubber,teal,paint} from './workshop.js'
import {windowPane,graphite,brass} from './finish.js'

import {bays,bayPitch as pitch,sleeper,lastCar} from './service.js'
const travel=.40
export const sill=2.098
const edgeTint=paint('Polished glass edge',0xa2c9cc,.035,.28,{transparent:true,opacity:.28,depthWrite:false})
const opening=new Float32Array(bays*2).fill(1)
const copies=new Set()
export function pairedOpening(bay){
  return Math.min(opening[bay],opening[bay+bays])*travel
}
const listeners=new Set()
let myBay=-1
const $=s=>document.querySelector(s)

export function liftWindow(g,x,clear,s){
  const {section,box,panel}=g
  const bay=Math.round(x/pitch+(bays-1)/2)
  const id=bay+(s>0?bays:0)
  const z=d=>d*s
  const width=clear-.042
  // Two planes let the lower sash rise inside the fixed upper glazing.
  panel(windowPane,x,2.755,z(1.61),clear+.006,.526,.012,.012)
  for(const t of sides){
    const edge=x+t*(width/2+.003)
    for(const u of sides)box(graphite,edge,2.55,z(1.54+u*.019),.035,.91,.018,.005)
    box(rubber,edge+t*.016,2.55,z(1.54),.008,.91,.03)
    box(teal,edge,2.298,z(1.613),.041,.416,.021,.005)
    box(graphite,edge,2.374,z(1.433),.042,.147,.03,.013)
    box(brass,edge,2.374,z(1.416),.016,.079,.009,.004)
    box(alloy,edge,2.37,z(1.479),.034,.111,.068,.007)
    box(graphite,edge,2.952,z(1.545),.041,.093,.064,.009)
  }
  box(rubber,x,2.091,z(1.54),width,.014,.052,.004)
  box(graphite,x,2.09,z(1.604),clear,.016,.045,.005)
  box(edgeTint,x,2.498,z(1.602),width,.012,.036,.003)
  box(steel,x,3.069,z(1.663),clear+.123,.021,.12,.009,[s*.19,0,0])
  box(teal,x,3.056,z(1.716),clear+.115,.018,.02,.007)
  section('Lift pane '+id)
  panel(windowPane,x,sill+.209,z(1.54),width,.418,.012,.006)
  box(edgeTint,x,sill+.004,z(1.54),width-.024,.008,.016,.003)
  for(const t of sides){
    box(graphite,x+t*(width/2-.066),sill+.034,z(1.518),.095,.046,.035,.008)
    box(brass,x+t*(width/2-.066),sill+.032,z(1.493),.073,.012,.04,.005)
  }
  section(s>0?'Near side':'Far side')
}
export function registerWindows(model,refresh){
  const parts=[]
  model.traverse(part=>{
    if(part.isGroup&&part.name.startsWith('Lift pane ')){
      const id=parseInt(part.name.slice(10),10)
      part.position.y=opening[id]*travel
      parts.push([part,id])
    }
  })
  if(parts.length)copies.add(parts)
  if(refresh)listeners.add(refresh)
}
function selection(){
  const code=$('#bay').value
  if(code==='all')return -1
  if(code==='here')return myBay
  return parseInt(code,10)
}
export function windowSummary(){
  const pair=Math.max(...Array.from({length:bays},(_,i)=>pairedOpening(i)))
  return {pair,mixed:opening.some(n=>n!==opening[0]),any:opening.some(n=>n>0)}
}
export function setAllWindows(value){
  $('#bay').value='all'
  $('#lift').value=Math.round(value*100)
  $('#lift').dispatchEvent(new Event('input'))
}
export function display(){
  const index=selection()
  const value=opening[Math.max(0,index)]
  const mixed=index===-1&&opening.some(n=>Math.abs(n-value)>.001)
  $('#lift').value=Math.round(value*100)
  $('#liftValue').textContent=mixed?'Mixed':value===0?'Closed':Math.round(value*travel*1000)+' mm'
  const pairs=opening.slice(0,bays).filter((v,i)=>v&&pairedOpening(i)>0).length
  $('#airState').textContent=!opening.some(n=>n)?'Windows closed.':!scenario.wind?'Still air. No crosswind assumed.':pairs?'Possible breeze across '+pairs+' open '+(pairs===1?'pair.':'pairs.'):'No opposing pair open.'
}
export function passengerBay(car,x,seated,side=false){
  const onboard=$('#passenger').hasAttribute('hidden')===false
  if(!onboard)return
  $('#windowBar').hidden=car!==lastCar
  if(car!==lastCar)return
  myBay=seated?Math.max(0,Math.min(bays-1,Math.floor((x-(sleeper?0:.397)+8.85)/pitch))):-1
  if(side&&seated)myBay+=bays
  $('#here').hidden=!seated
  $('#here').disabled=!seated
  $('#here').textContent='My window · '+(myBay%bays+1)
  $('#bay').value=seated?'here':'all'
  display()
}
export function showControls(active){
  $('#windowBar').hidden=!active
  $('#here').hidden=true
  $('#here').disabled=true
  $('#bay').value='all'
  display()
}
export function setupWindows(){
  const bay=$('#bay')
  opening.forEach((_,id)=>bay.add(new Option((id<bays?'Right ':'Left ')+(id%bays+1),id)))
  bay.onchange=display
  function change(value){
    const index=selection()
    if(index<0)opening.fill(value)
    else opening[index]=value
    for(const parts of copies)for(const [part,id] of parts)part.position.y=travel*opening[id]
    display()
    for(const refresh of listeners)refresh()
  }
  $('#lift').oninput=e=>change(e.target.valueAsNumber/100)
  $('#shut').onclick=()=>change(0)
  $('#raise').onclick=()=>change(1)
}
