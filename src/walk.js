import {inspection} from './outlets.js'
import {activePorts} from './breeze.js'
import {ventPanel} from './vent-panel.js'
import {sleeper,arrange,furnishing,bayCentre,bayPitch,offset,lastCar,centreCar,triple,firstClass} from './service.js'
import * as T from 'three'
import {distanceSeats} from './distance.js'
import {registerWindows,passengerBay} from './windows.js'
import panorama from './countryside.png'
import {layout} from './seating.js'
import {workshop,steel,sides,iron,rubber,trim} from './workshop.js'
import {diffuser,porcelain,windowPane} from './finish.js'

const $=s=>document.querySelector(s)
const clamp=T.MathUtils.clamp
const carAt=x=>clamp(Math.floor((x+12)/24)+centreCar,0,lastCar)
function connection(){
  const g=workshop('Open gangway')
  const {section,box,rod}=g
  section('Bellow')
  box(iron,0,1.266,0,.951,.07,1.28)
  box(porcelain,0,3.306,0,.951,.084,1.28)
  box(diffuser,0,3.255,0,.16,.028,.79)
  for(let j=-7;j<=7;j++)box(steel,j*.058,1.304,0,.053,.008,1.22)
  for(const s of sides){
    box(rubber,0,2.304,s*.604,.932,2.04,.094)
    for(let j=-7;j<=7;j++)box(iron,j*.058,2.29,s*.556,.029,2.007,.033,.013)
    rod(steel,[-.43,2.31,s*.498],[.43,2.31,s*.498],.021)
    for(const a of sides){
      box(trim,a*.345,2.365,s*1.036,.058,2.19,.968)
      box(iron,a*.346,2.322,s*.565,.087,2.105,.069,.019)
      box(trim,a*.345,3.36,0,.054,.225,1.176)
    }
  }
  return g.finish()
}
function daylight(scene,refresh){
  const image=new T.TextureLoader().load(panorama,refresh)
  image.colorSpace=T.SRGBColorSpace;image.wrapS=T.MirroredRepeatWrapping
  image.repeat.set(4,3);image.offset.y=-1
  const field=new T.MeshBasicMaterial({map:image,side:T.DoubleSide,toneMapped:false})
  for(const s of sides){
    const land=new T.Mesh(new T.PlaneGeometry(316,79.05),field)
    land.position.set(0,2.28,16*s)
    land.rotation.y=s>0?Math.PI:0;scene.add(land)
  }
  scene.background=new T.Color(0xbcd4e3)
  const sky=new T.HemisphereLight(0xfff9eb,0xd3d5d1,1.09)
  const sun=new T.DirectionalLight(0xfff0d8,3.16)
  sun.castShadow=true
  sun.shadow.mapSize.set(4096,2048)
  Object.assign(sun.shadow.camera,{left:-14,right:14,bottom:-6,top:6,near:.1,far:37})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias=-.000087;sun.shadow.normalBias=.004;sun.shadow.radius=4
  scene.add(sky,sun,sun.target)
  const lights=Array.from({length:5},()=>new T.PointLight(0xffefd8,2.06,5.1,1.65))
  scene.add(...lights)
  return x=>{
    sun.target.position.set(x,2,0)
    sun.position.set(x+9,6.3,-12)
    lights.forEach((lamp,k)=>lamp.position.set(x+4*(k-2),3.216,0))
  }
}

export function passenger(canvas,renderer,env){
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(71,1,.027,140)
  scene.environment=env;scene.environmentIntensity=.32
  const keys=new Set(),positions=[],levels=[]
  let x=0,z=0,yaw=0,pitch=0,chair=false,active=false,dirty=true,car=-1,drag,down,clock=0,previous=0,step=0
  let eye=1.204,vents
  function inspectOutlet(port){
    // Move the inspection camera into the selected row without changing any hardware.
    const base=offset(lastCar)
    let target
    if(!port){
      sit(false)
      x=base+3.32
      z=sleeper?.65:-.205
      target=[base+3.18,3.475,sleeper?.44:-.44]
    }else{
      const [a,b,c]=port.point
      const side=port.place.startsWith('Side')
      const mid=base+bayCentre(port.zone-1)
      if(sleeper){
        x=mid
        berthView('bay')
        x=side?mid:mid+Math.sign(a-(mid-base))*(port.day?.15:.713)
        z=side?1.12:port.day?c+.16:-.588
        eye=port.day?1.029:b-1.303-(side?.16:.045)
      }else{
        sit(true)
        x=base+a-.286
        z=c-Math.sign(c)*.23
        eye=1.116
      }
      target=[base+a,b-(port.day?.164:0),c+(port.day?0:.086)]
      passengerBay(car,x-base,true,side)
    }
    const dx=target[0]-x,dy=target[1]-1.303-(chair?eye:1.565),dz=target[2]-z
    yaw=Math.atan2(-dx,-dz)
    pitch=Math.atan2(dy,Math.hypot(dx,dz))
    refresh()
  }
  const refresh=()=>{dirty=true}
  function berthView(mode){
    const k=clamp(Math.floor((x-offset(car)+8.85)/bayPitch),0,7)
    const mid=offset(car)+bayCentre(k)
    const day=furnishing.day,first=firstClass(car)
    const middle=$('#sleepView option[value="middle"]')
    middle.hidden=middle.disabled=!triple(car)||day||furnishing.moving
    const side=$('#sleepView option[value="side"]')
    side.hidden=side.disabled=first
    const mechanism=$('#sleepView option[value="carriage"]')
    mechanism.hidden=mechanism.disabled=first
    if(first&&mode==='carriage'||furnishing.moving&&['lower','middle','side'].includes(mode))mode='bay'
    if(mode==='middle'&&middle.disabled||mode==='side'&&first)mode='bay'
    $('#roomType').hidden=$('#privacy').hidden=!first
    $('#roomType').textContent=k%2?'Cabin':'Coupé'
    $('#sleepView').value=mode
    chair=mode!=='aisle'
    if(mode==='bay'){
      x=mid+(first?-.017:.048);z=first?(furnishing.privacy?.524:1.074):.88
      eye=1.042
      yaw=first?-.041:.057;pitch=-.109
    }else if(mode==='carriage'){
      x=mid;z=-.448;eye=.994;yaw=Math.PI;pitch=-.242
    }else if(mode==='aisle'){
      z=first?1.055:.65;eye=1.565;yaw=Math.PI/2;pitch=-.128
    }else if(mode==='side'){
      x=mid-(day?.593:.766);z=1.171;eye=day?1.192:.65
      yaw=-Math.PI/2+.33;pitch=-.12
    }else{
      const upper=mode==='upper',midBed=mode==='middle'
      x=mid+(day&&!upper?.604:.682);z=day&&!upper?-.914:-1.12
      eye=upper?(triple(car)?1.831:1.762):midBed?1.203:day?1.192:triple(car)?.598:.65
      yaw=day&&!upper?1.82:2.895;pitch=day&&!upper?-.147:-.115
    }
    $('#seat span').textContent=chair?'Stand up':'Inside bay'
    $('#seat').setAttribute('aria-pressed',chair)
    $('#passenger').classList.toggle('seated',chair)
    $('#walkHint').textContent=chair?'Drag to look around  ·  Stand up to move':'WASD to walk  ·  Drag to look around'
    passengerBay(car,x-offset(car),chair,mode==='side')
    refresh()
  }
  $('#roomType').onclick=()=>{
    const k=clamp(Math.floor((x-offset(car)+8.85)/bayPitch),0,7)
    x=offset(car)+bayCentre(k%2?k-1:k+1)
    berthView('bay')
  }
  $('#sleepView').onchange=e=>berthView(e.target.value)
  function refurnish(jump=true){
    if(!sleeper)return
    positions.forEach(arrange)
    if(jump&&active&&car>0)berthView($('#sleepView').value)
    if(!furnishing.moving)renderer.shadowMap.needsUpdate=true
    refresh()
  }
  const placeLights=daylight(scene,refresh)
  const paneOpacity=windowPane.opacity
  function prepare(trio){
    if(positions.length)return
    for(const [i,source] of trio.children.entries()){
      const clone=source.clone()
      if(i===lastCar){registerWindows(clone,refresh);vents=ventPanel(canvas,cam,clone,inspectOutlet,refresh)}
      for(const group of clone.children){
        group.visible=!['01 Forward bogie','02 Rear bogie','03 Underframe and cabinets','11 Roof equipment','Near graphics','Far graphics'].includes(group.name)
        if(i<lastCar&&group.name==='Rear gangway'||i>0&&group.name==='Forward gangway')group.visible=false
      }
      arrange(clone)
      if(i>0){
        const joint=connection()
        joint.position.x=offset(i)-12;scene.add(joint)
      }
      levels.push(sleeper&&i>0?()=>{}:distanceSeats(clone,i))
      positions.push(clone);scene.add(clone)
    }
    scene.traverse(o=>{
      if(o.isMesh&&o.material!==windowPane&&!o.material.map?.image?.src){
        o.castShadow=!o.material.transparent&&!o.material.alphaTest
        o.receiveShadow=true
      }
    })
  }
  function updateCar(){
    const next=carAt(x)
    if(next===car)return
    car=next
    vents.setActive(car===lastCar)
    if(sleeper){
      const inspection=$('#sleepView option[value="carriage"]')
      inspection.hidden=inspection.disabled=firstClass(car)
      $('#sleepbar').hidden=car===0
      $('#seat span').textContent=car===0?'Window seat':'Inside bay'
      $('#sleepView').value='aisle'
      $('#roomType').hidden=$('#privacy').hidden=!firstClass(car)
      $('#sleepView option[value="side"]').hidden=$('#sleepView option[value="side"]').disabled=firstClass(car)
      $('#sleepView option[value="middle"]').hidden=$('#sleepView option[value="middle"]').disabled=!triple(car)||furnishing.day
    }
    $('#coach').selectedIndex=car
    passengerBay(car,x-offset(car),chair)
    placeLights(offset(car))
    renderer.shadowMap.needsUpdate=true
    positions.forEach((model,i)=>model.visible=Math.abs(i-car)<=1)
  }
  function resize(){
    const w=canvas.clientWidth,h=canvas.clientHeight
    renderer.setSize(w,h,false)
    cam.aspect=w/h
    cam.fov=cam.aspect<1?83:68
    cam.updateProjectionMatrix();refresh()
  }
  function sit(value){
    if(sleeper&&car>0)return berthView(value?'bay':'aisle')
    eye=1.204
    chair=value
    const {first,pitch:gap,rows,centre}=layout(car)
    const row=clamp(Math.round((x-offset(car)-first)/gap),0,rows-1)
    if(value){
      const {start,end}=layout(car)
      const bay=(end-start)/[9,12,11][car]
      let choice=row,score=Infinity
      for(let r=0;r<rows;r++){
        const position=first+r*gap
        const pillar=Math.abs((position-.397-start)/bay-Math.round((position-.397-start)/bay))*bay
        const cost=Math.max(0,.57-pillar)*5+Math.abs(r-row)*.38
        if(cost<score){choice=r;score=cost}
      }
      x=offset(car)+first+choice*gap-.016
    }
    z=value?(car===2?-1.134:-1.118):centre
    yaw=Math.PI/2-(value?.84:0);pitch=value?-.096:-.15
    passengerBay(car,x-offset(car),chair)
    $('#seat').setAttribute('aria-pressed',value)
    $('#seat span').textContent=value?'Stand up':'Window seat'
    $('#walkHint').textContent=value?'Drag to look around  ·  Stand up to move':'WASD to walk  ·  Drag to look around'
    $('#passenger').classList.toggle('seated',value)
    refresh()
  }
  function jump(i){
    x=offset(i)+(firstClass(i)?7.64:6.18)
    updateCar();sit(false);step=0
    if(sleeper&&i>0)berthView('bay')
    keys.clear();down=null
  }
  function enter(trio,i){
    prepare(trio)
    positions.forEach(arrange)
    active=true;previous=0;car=-1
    windowPane.opacity=.195
    renderer.setPixelRatio(Math.min(1.5,Math.max(1,devicePixelRatio)))
    renderer.toneMappingExposure=1.01
    jump(i);resize()
      const link=inspection(location.hash)
    if(i===lastCar&&link){
      frame()
      vents.show(activePorts().find(p=>p.number===link.number),!link.fan)
      if(link.fan)vents.inspect()
    }
  }
  function leave(){
    vents.setActive(false)
    active=false;keys.clear();down=null;drag=null
    windowPane.opacity=paneOpacity
    renderer.setPixelRatio(Math.max(1.5,Math.min(2,devicePixelRatio)))
    renderer.toneMappingExposure=.88
  }
  function move(dx,dz){
    const nx=clamp(x+dx,offset(0)-7.24,offset(lastCar)+11.29)
    const i=carAt(nx),local=nx-offset(i)
    const {start,end,centre}=layout(i)
    const distance=Math.max(0,start-local,local-end)
    const axis=centre*(1-clamp(distance/(sleeper&&i>0?1.65:1.19),0,1))
    const limit=sleeper&&i>0&&distance<1.95?.102:distance<.23?.092:distance<.58?.23:distance<1.94?.928:.284
    const lane=z+dz
    if(!(sleeper&&i>0)&&Math.abs(lane-axis)>limit+.245&&dx!==0){
      z+=dz;z=clamp(z,-.93,.93);refresh()
      return
    }
    z=clamp(lane,axis-limit,axis+limit);x=nx
    updateCar();refresh()
  }
  function frame(){
    const now=performance.now(),dt=previous?Math.min(.48,(now-previous)/1000):0
    previous=now
    const hit=(...k)=>k.some(v=>keys.has(v))
    const turn=hit('ArrowLeft')-hit('ArrowRight')
    if(turn){yaw+=turn*1.64*dt;refresh()}
    let forward=hit('KeyW','ArrowUp')-hit('KeyS','ArrowDown')
    const side=hit('KeyD')-hit('KeyA')
    if(down)forward=down.direction
    if(!chair&&(forward||side)){
      const speed=dt*(hit('ShiftLeft','ShiftRight')?2.45:1.48)
      const steps=Math.ceil(speed/.085)
      for(let i=0;i<steps;i++)move(speed*(-Math.sin(yaw)*forward+Math.cos(yaw)*side)/steps,speed*(-Math.cos(yaw)*forward-Math.sin(yaw)*side)/steps)
      clock+=dt*9
      step=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.sin(clock)*.013
    }else if(step){step=0;refresh()}
    if(car===lastCar&&vents.tick(now))dirty=true
    if(!dirty)return
    cam.position.set(x,1.303+(chair?eye:1.565)+step,z)
    cam.rotation.set(pitch,yaw,0,'YXZ')
    const walking=!!(forward||side||turn||drag||furnishing.moving)
    levels.forEach((level,i)=>level(x-offset(i),walking||i!==car))
    const desired=walking?Math.min(1,880/canvas.clientWidth):Math.min(1.5,Math.max(1,devicePixelRatio))
    if(renderer.getPixelRatio()!==desired)renderer.setPixelRatio(desired)
    renderer.render(scene,cam)
    dirty=false
  }
  $('#coach').onchange=e=>jump(e.target.selectedIndex)
  $('#seat').onclick=()=>sit(!chair)
  $('#reverse').onclick=()=>{yaw+=Math.PI;pitch=-.128;refresh()}
  $('#recenter').onclick=()=>jump(car)
  document.addEventListener('keydown',e=>{
    if(!active||e.altKey||e.metaKey||e.ctrlKey)return
    if(e.code==='Escape'){if(vents.isOpen())vents.close();else $('#exit').click();return}
    if(e.target.matches('select,input')&&e.code.startsWith('Arrow'))return
    if(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'].includes(e.code)){
      e.preventDefault();keys.add(e.code)
    }
  })
  document.addEventListener('keyup',e=>{keys.delete(e.code);refresh()})
  window.addEventListener('blur',()=>{keys.clear();down=null;drag=null})
  canvas.addEventListener('pointerdown',e=>{
    if(!active)return
    canvas.setPointerCapture(e.pointerId);drag=e
  })
  canvas.addEventListener('pointermove',e=>{
    if(!active||!drag||drag.pointerId!==e.pointerId)return
    yaw+=(e.clientX-drag.clientX)*.004
    pitch=clamp(pitch+(e.clientY-drag.clientY)*.004,-1.42,1.42)
    drag=e;refresh()
  })
  canvas.addEventListener('lostpointercapture',()=>{drag=null;refresh()})
  canvas.addEventListener('wheel',e=>{
    if(!active||chair)return
    e.preventDefault()
    const d=clamp(e.deltaY*.004,-.34,.34)
    move(-Math.sin(yaw)*d,-Math.cos(yaw)*d)
  },{passive:false})
  for(const b of document.querySelectorAll('[data-move]')){
    const direction=b.id==='ahead'?1:-1
    b.onpointerdown=e=>{
      b.setPointerCapture(e.pointerId)
      down={direction}
      move(-Math.sin(yaw)*direction*.11,-Math.cos(yaw)*direction*.11)
    }
    b.onlostpointercapture=()=>{down=null}
    b.onclick=e=>{if(!e.detail)move(-Math.sin(yaw)*direction*.32,-Math.cos(yaw)*direction*.32)}
  }
  return {enter,leave,frame,resize,refurnish,get active(){return active},get index(){return car}}
}
