import {airMotion,air} from './breeze.js'
import {bays,arrange,centreCar} from './service.js'
import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {workshop} from './workshop.js'
import {airDiagram} from './ventilation.js'
import {track} from './gear.js'

export function studio(canvas,passenger){
  const showcase=!passenger
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true})
  renderer.setPixelRatio(Math.max(1.5,Math.min(2,devicePixelRatio)))
  renderer.toneMapping=T.NeutralToneMapping
  renderer.toneMappingExposure=.88
  renderer.shadowMap.enabled=true
  renderer.shadowMap.autoUpdate=false
  renderer.shadowMap.type=T.PCFShadowMap
  const arrows=airDiagram()
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(28,1,.09,380)
  const controls=new OrbitControls(camera,canvas)
  controls.minDistance=2.1;controls.maxDistance=130
  controls.enableDamping=true;controls.dampingFactor=.16;controls.zoomToCursor=true
  controls.maxPolarAngle=1.565;controls.minPolarAngle=.018
  const room=new RoomEnvironment()
  const pmrem=new T.PMREMGenerator(renderer)
  scene.environment=pmrem.fromScene(room,.04).texture
  room.dispose();pmrem.dispose()
  scene.environmentIntensity=.53
  const sun=new T.DirectionalLight(0xfff6ea,2.13)
  sun.position.set(-5,16,10)
  sun.castShadow=true
  sun.shadow.mapSize.set(showcase?2048:4096,2048)
  Object.assign(sun.shadow.camera,{left:-14,right:14,bottom:-8,top:8,near:1,far:42})
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.bias=-.00014
  sun.shadow.normalBias=.012
  sun.shadow.radius=4
  scene.add(sun,new T.HemisphereLight(0xf7faff,0xbfc6d0,.58))
  const rim=new T.DirectionalLight(0xdee9ff,.89)
  rim.position.set(6,8,-7);scene.add(rim)
  const ground=new T.Group()
  const rails=track(workshop('Rails'))
  ground.add(rails)
  rails.traverse(o=>{if(o.isMesh)o.receiveShadow=true})
  const c=document.createElement('canvas');c.width=1024;c.height=256
  const ctx=c.getContext('2d')
  ctx.filter='blur(24px)';ctx.fillStyle='black';ctx.fillRect(56,54,912,148)
  const map=new T.CanvasTexture(c)
  function shade(x,z,w,d,opacity,y=-.35){
    const m=new T.MeshBasicMaterial({map,color:0x152031,transparent:true,depthWrite:false,opacity})
    const o=new T.Mesh(new T.PlaneGeometry(w,d),m)
    o.rotation.x=-Math.PI/2;o.position.set(x,y,z);ground.add(o)
  }
  shade(.2,-.09,27.7,6.36,.25)
  shade(.42,-.42,28.6,8.2,.105)
  shade(0,0,27.7,4.65,.34,-.349)
  shade(0,0,26.8,4.1,.49,-.055)
  for(const x of [-7.45,7.45])shade(x,0,5.18,4.3,.57,-.021)
  for(let k=-19;k<=19;k++)shade(k*.66,0,.36,4.55,.15)
  scene.add(ground,arrows)
  const extension=new T.Group()
  for(let sign=-centreCar;sign<=centreCar;sign++){
    if(!sign)continue
    const other=ground.clone()
    other.position.x=sign*24
    extension.add(other)
  }
  scene.add(extension);extension.visible=false
  let airRig,object,cut=false,mode='perspective',dirty=true
  const pause=document.getElementById('airPause')
  if(pause)pause.onclick=()=>{
    air.paused=!air.paused
    pause.textContent=air.paused?'Play':'Pause'
  }
  const walker=passenger?.(canvas,renderer,scene.environment) ?? {active:false}
  if(showcase){controls.enableZoom=false;controls.enablePan=false;controls.rotateSpeed=.65}
  const render=()=>{
    if(arrows.visible)arrows.updatePairs()
    if(showcase&&object)frameBounds(canvas.clientWidth,canvas.clientHeight,false,false)
    renderer.render(scene,camera)
  }
  function enter(trio,i){
    controls.enabled=false
    walker.enter(trio,i)
  }
  function leave(){
    walker.leave()
    controls.enabled=true
    return walker.index
  }
  controls.addEventListener('change',()=>{dirty=true})
  function fit(which=mode){
    if(walker.active)return walker.resize()
    mode=which
    const w=canvas.clientWidth,h=canvas.clientHeight
    renderer.setSize(w,h,false)
    const aspect=w/h
    const mobile=w<=740
    camera.aspect=aspect
    const full=object?.name==="Railform trio"
    const angle=mode==='side'?[0,.034,1]:mode==='top'?[0,1,.026]:mode==='front'?[-1,.036,0]:
      arrows.visible?[-.235,.789,1]:full?[-2.4,.35,1]:cut?[-.355,1.185,1]:showcase?[-1.72,.39,1]:mobile?[-1.86,.58,1]:[-1.035,.245,1]
    const target=mode==='front'?[full?-24*centreCar-10.5:-10.5,1.99,0]:[showcase&&mode==="perspective"?(cut?-1.2:-4.4):0,1.925,0]
    const dir=new T.Vector3(...angle).normalize()
    const at=new T.Vector3(...target)
    const dist=mode==='front'?9:mode==='side'||mode==='top'?(full?99*centreCar:46):full?57*centreCar:showcase?20:23.9
    camera.position.copy(at).addScaledVector(dir,dist)
    controls.target.copy(at);controls.update()
    camera.zoom=1
    if(!showcase)frameBounds(w,h,full,mobile)
    dirty=true
    render()
  }
  function frameBounds(w,h,full,mobile){
    const zoom=camera.zoom
    camera.zoom=1
    camera.clearViewOffset()
    camera.fov=32;camera.updateProjectionMatrix();camera.updateMatrixWorld()
    const bounds=new T.Box2()
    for(const x of (full?[-24*centreCar-11.95,24*centreCar+11.95]:[-11.95,11.95]))for(const y of [-.25,4.16])for(const z of [-1.615,1.615]){
      const p=new T.Vector3(x,y,z).project(camera)
      bounds.expandByPoint(new T.Vector2(p.x,p.y))
    }
    const span=bounds.getSize(new T.Vector2()),centre=bounds.getCenter(new T.Vector2())
    const scale=showcase?Math.min(1.92/span.x,1.72/span.y):Math.min((mobile?1.87:1.688)/span.x,(mobile?1.0:1.015)/span.y)
    camera.fov=T.MathUtils.radToDeg(2*Math.atan(Math.tan(T.MathUtils.degToRad(16))/scale))
    camera.setViewOffset(w,h,centre.x*w*scale*.5+(mobile?0:.009*w),-centre.y*h*scale*.5-h*(mobile?-.005:.002),w,h)
    camera.zoom=zoom
    camera.updateProjectionMatrix()
  }
  function select(obj,inside=false,view='perspective'){
    if(object)scene.remove(object)
    object=obj;scene.add(obj);cut=inside
    arrows.visible=view==='air'
    if(pause)pause.textContent=air.paused?'Play':'Pause'
    if(arrows.visible&&!airRig){
      airRig=airMotion(obj,true)
      scene.add(airRig.group)
    }
    if(airRig){
      airRig.group.visible=arrows.visible
      if(arrows.visible)airRig.tick(performance.now())
    }
  const full=obj.name==='Railform trio'
    extension.visible=full
    ground.scale.x=full?24/25.93:1
    extension.children.forEach(t=>t.scale.x=24/25.93)
    const size=full?24*centreCar+16:14
    sun.position.set(-5,16,10).multiplyScalar(full?2.8*centreCar:1)
    Object.assign(sun.shadow.camera,{left:-size,right:size,bottom:-size*.56,top:size*.56,far:size*3.5})
    sun.shadow.camera.updateProjectionMatrix()
    object.traverse(o=>{
      if(o.isMesh){o.castShadow=!o.material.transparent&&!o.material.map;o.receiveShadow=true}
    })
    renderer.shadowMap.needsUpdate=true
    for(const part of (full?obj.children.flatMap(car=>car.children):obj.children)){
      const sliding=part.name.startsWith('Lift pane ')&&parseInt(part.name.slice(10),10)>=bays
      const removeWall=sliding||['Near side','Roof','11 Roof equipment','Near graphics','Cab canopy','Near glazing','Ceiling diffusers','Fan covers','Inlet filter cartridges'].includes(part.name)
      const removePlant=['Fan safety grilles','Recessed cross-flow fans','Intake rotors','Exhaust rotors','Supply fans','Extraction fans','Supply trunk','Exhaust trunk'].includes(part.name)
      part.visible=!(cut&&(removeWall||(!arrows.visible&&removePlant)))
    }
    arrange(obj)
    fit(view)
  }
  function zoom(factor){
    if(showcase){camera.zoom=T.MathUtils.clamp(camera.zoom/factor,.6,3);dirty=true;return}
    const delta=camera.position.clone().sub(controls.target)
    camera.position.copy(controls.target).add(delta.multiplyScalar(factor));controls.update()
  }
  function loop(){
    if(walker.active){
      walker.frame()
      requestAnimationFrame(loop)
      return
    }
    controls.update()
    if(arrows.visible&&airRig?.tick(performance.now()))dirty=true
  if(dirty){render();dirty=false}
    requestAnimationFrame(loop)
  }
  loop()
  function capture(obj,w,h){
    const old=object
    if(old)scene.remove(old)
    scene.add(obj)
    ground.visible=false
    const cam=new T.PerspectiveCamera(21,w/h,.05,140)
    cam.position.set(-16.95,3.5,8.47)
    cam.lookAt(-8.81,1.97,0)
    renderer.setPixelRatio(1);renderer.setSize(w,h,false)
    renderer.render(scene,cam)
    const url=canvas.toDataURL('image/png')
    scene.remove(obj);if(old)scene.add(old)
    ground.visible=true;renderer.setPixelRatio(Math.max(1.5,Math.min(2,devicePixelRatio)))
    return url
  }
  return {refurnish:jump=>{walker.refurnish?.(jump);renderer.shadowMap.needsUpdate=true;dirty=true},fit,select,zoom,capture,controls,ground,enter,leave,redraw:()=>{dirty=true}}
}
