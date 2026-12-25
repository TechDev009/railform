import * as T from 'three'
import {activePorts,air,airMotion} from './breeze.js'
import {furnishing,sleeper} from './service.js'
import {scenario} from './air-budget.js'
const get=id=>document.getElementById(id)
const pad=n=>String(n).padStart(2,'0')
const number=p=>pad(p.number)+' / '+p.place
const pressed=(id,on)=>get(id).setAttribute('aria-pressed',String(on))

export function ventPanel(canvas,cam,model,focus,refresh){
  const motion=airMotion(model)
  model.add(motion.group)
  const guards=model.getObjectByName('Fan safety grilles')
  const panel=get('ventPanel'),trigger=get('ventToggle'),list=get('outlet')
  const inputs=['opening','angleA','angleB']
  let active=false,day,selected,down,reveal=false,positions=[],mode=''
  function invalidate(){
    air.revision++
    refresh()
  }
  function nearest(){
    const eye=cam.position.clone().sub(model.position)
    const forward=cam.getWorldDirection(new T.Vector3())
    let best=Infinity,result=positions[0]
    for(const p of positions){
      const d=new T.Vector3(...p.point).sub(eye)
      const score=d.length()-.55*d.normalize().dot(forward)
      if(score<best){best=score;result=p}
    }
    return result
  }
  function readout(){
    const off=!scenario.sets,fold=sleeper&&furnishing.moving
    const count=positions.filter(p=>p.open>0).length
    get('ventStatus').textContent=off?'Power lost. Restore supply in Airflow.':fold?'Personal jets pause during folding.':(sleeper?'Bay ':'Row ')+pad(selected.zone)+' · '+count+'/'+positions.length+' '+(selected.day?'seat':'berth')+' vents open'
    get('ventStatus').dataset.active=off||fold?'0':String(count)
    for(const id of inputs)get(id+'Val').textContent=get(id).value+(id==='opening'?'%':'°')
    pressed('ventPaths',air.show)
    pressed('singlePath',air.focus)
    pressed('fanInspect',reveal)
    get('animToggle').textContent=air.paused?'Play':'Pause'
    get('fanSpeed').value=air.speed
    get('ventToggle').setAttribute('aria-expanded',String(!panel.hidden))
    get('ventToggle').classList.toggle('live',air.show)
    get('flowHelp').textContent=reveal?'Grilles hidden for inspection. Rotation shown in slow motion.':air.show?'Gold · selected / Blue · supply / Mint · fan / Lime · wind / Orange · extract':'Tap a nozzle or choose a place. Aim follows the coach axes.'
    invalidate()
  }
  function choose(p,move){
    selected=p
    air.selected=panel.hidden?null:p
    list.value=p.id
    get('opening').value=p.open
    get('angleA').value=p.angles[0]
    get('angleB').value=p.angles[1]
    get('aLabel').textContent=p.normal[0]?'Across':'Along'
    get('bLabel').textContent=p.normal[1]?'Across':'Vertical'
    if(move)focus(p)
    readout()
  }
  function sync(force=false){
    const state=[furnishing.day,furnishing.moving,scenario.sets].join()
    if(state===mode&&!force)return
    const wasMoving=get('ventFields').disabled
    const switched=day!==furnishing.day
    mode=state
    if(day!==furnishing.day||!selected){
      day=furnishing.day
      positions=activePorts().sort((a,b)=>a.number-b.number)
      list.replaceChildren(...positions.map(p=>new Option((p.day?'Seat ':'Berth ')+number(p),p.id)))
      choose(positions.find(p=>p.number===selected?.number)||nearest(),false)
    }else readout()
    get('ventFields').disabled=furnishing.moving
    if(active&&!panel.hidden&&!reveal&&!furnishing.moving&&(switched||wasMoving))focus(selected)
  }
  function cover(){
    guards.visible=true
    reveal=false
  }
  function close(){
    panel.hidden=true
    cover()
    air.selected=null
    air.focus=false
    readout()
  }
  function show(p,move=false){
    cover()
    panel.hidden=false
    air.show=true
    choose(p||nearest(),move)
  }
  function inspect(){
    reveal=!reveal
    guards.visible=!reveal
    if(reveal)focus(null)
    readout()
  }
  function setActive(value){
    active=value
    trigger.hidden=!value
    sync(true)
    if(!value)close()
  }
  function step(dir){
    cover()
    choose(positions[(list.selectedIndex+dir+positions.length)%positions.length],true)
  }
  get('ventPrev').onclick=()=>step(-1)
  get('ventNext').onclick=()=>step(1)
  list.onchange=()=>step(0)
  get('locateVent').onclick=()=>{cover();focus(selected);readout()}
  get('resetVent').onclick=()=>{
    selected.open=80
    selected.angles=[...selected.aim]
    choose(selected,false)
  }
  trigger.onclick=()=>panel.hidden?show():close()
  get('ventClose').onclick=close
  get('ventPaths').onclick=()=>{air.show=!air.show;readout()}
  get('singlePath').onclick=()=>{air.focus=!air.focus;air.show=true;readout()}
  get('animToggle').onclick=()=>{air.paused=!air.paused;readout()}
  get('fanInspect').onclick=inspect
  get('fanSpeed').onchange=e=>{air.speed=Number(e.target.value);readout()}
  for(const id of inputs)get(id).oninput=()=>{
    selected.open=get('opening').valueAsNumber
    selected.angles=[get('angleA').valueAsNumber,get('angleB').valueAsNumber]
    readout()
  }
  // A short tap selects an outlet. Orbit/drag gestures never change the selection.
  canvas.addEventListener('pointerdown',e=>{if(active)down=e})
  canvas.addEventListener('pointerup',e=>{
    if(!active||!down||furnishing.moving||e.pointerId!==down.pointerId||
      Math.hypot(e.clientX-down.clientX,e.clientY-down.clientY)>6)return
    const rect=canvas.getBoundingClientRect()
    const ray=new T.Raycaster()
    ray.setFromCamera({x:2*(e.clientX-rect.left)/rect.width-1,y:1-2*(e.clientY-rect.top)/rect.height},cam)
    let candidate,score=Infinity
    for(const p of positions){
      const pos=new T.Vector3(...p.point).add(model.position)
      const d=pos.distanceTo(cam.position)
      if(d>2.65||ray.ray.direction.dot(new T.Vector3(...p.normal))>-.06)continue
      const distance=ray.ray.distanceToPoint(pos)
      if(distance<.063+d*.02&&distance+.026*d<score){
        candidate=p
        score=distance+.026*d
      }
    }
    if(candidate){
      // Test the short list of solid furniture and bulkheads so a tap
      // cannot select another tier through a mattress or bay divider.
      ray.far=cam.position.distanceTo(new T.Vector3(...candidate.point).add(model.position))-.09
      const stops=model.children.filter(o=>o.visible&&(
        ['Fixed upper bunks','Side berth frames','Bay dividers','12 Passenger seats','Continuous lower sofa'].includes(o.name)||o.userData.joint?.kind==='back'))
      if(!ray.intersectObjects(stops,true).length)show(candidate)
    }
  })
  return {setActive,show,inspect,close,isOpen:()=>!panel.hidden,
    tick(now){sync();return motion.tick(now)}}
}
