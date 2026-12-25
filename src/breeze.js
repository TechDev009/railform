import * as T from 'three'
import {outletPlan,jetVector} from './outlets.js'
import {pairedOpening,sill} from './windows.js'
import {furnishing,sleeper,bays,bayCentre} from './service.js'
import {scenario} from './air-budget.js'

export const ports=outletPlan(sleeper).map(p=>({...p,angles:[...p.aim],open:80}))
export const air={speed:2,show:false,selected:null,focus:false,revision:0,
  paused:matchMedia('(prefers-reduced-motion: reduce)').matches}
export const activePorts=()=>ports.filter(p=>!sleeper||p.day===furnishing.day)
const V=(...values)=>new T.Vector3(...values)
const axis=V(0,1,0)
const TAU=2*Math.PI

// Rotate actual blade vertices and normals in the material's vertex stage.
// The export meshes retain their neutral geometry and have no diagram layers.
function drive(mesh,clock){
  const cabin=mesh.material.name==='Cross-flow blades'
  const supply=mesh.parent.name==='Intake rotors'
  if(!cabin&&!supply&&mesh.parent.name!=='Exhaust rotors')return
  const material=mesh.material.clone()
  material.customProgramCacheKey=()=>cabin?'cabin rotor':supply?'supply rotor':'extract rotor'
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,clock)
    const setup=cabin?`
      float signSide=sign(position.z);
      vec2 center=vec2(3.492,signSide*.438);
      float a=signSide*spin;
    `:`
      float station=sign(position.x)*(abs(position.x)>${supply?'7.85':'2.27'}?${supply?'8.4':'2.84'}:${supply?'7.29':'1.7'});
      vec2 center=vec2(station,0.);
      float a=(pairs==3. && station>${supply?'7.85':'2.27'}) ? 0. : roof*${supply?'1.':'-1.'};
    `
    const plane=cabin?'yz':'xz'
    shader.vertexShader='uniform float spin,roof,pairs; varying float stripe;\n'+shader.vertexShader
      .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
        ${setup}
        mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
        objectNormal.${plane}=turn*objectNormal.${plane};
        vec2 localBlade=position.${plane}-center;
        stripe=step(.978,normalize(localBlade).x);`)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        transformed.${plane}=center+turn*localBlade;`)
    shader.fragmentShader='varying float stripe;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.98,.52,.13),stripe);`)
  }
  mesh.material=material
}

function streams(){
  // A single instanced mesh carries all tapered paths. Coordinates along a
  // path represent visual progress only. No velocity or CFD field is implied.
  const g=new T.InstancedBufferGeometry(),vertices=[],indices=[]
  for(let i=0;i<=20;i++)for(let j=0;j<=12;j++){
    vertices.push(Math.cos(TAU*j/12),Math.sin(TAU*j/12),i/20)
    const k=i*13+j
    if(i<20&&j<12)indices.push(k,k+1,k+13,k+1,k+14,k+13)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setIndex(indices)
  for(const name of ['origin','bend','tip','tone','params'])
    g.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(200*3),3))
  const time={value:0}
  const mat=new T.ShaderMaterial({
    uniforms:{time},transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
      attribute vec3 origin,bend,tip,tone,params;
      varying vec3 tint;
      varying vec4 path;
      void main(){
        float t=position.z;
        vec3 start=mix(origin,bend,t),end=mix(bend,tip,t);
        vec3 along=normalize(end-start);
        vec3 right=normalize(cross(along,abs(along.x)>.97?vec3(0,1,0):vec3(1,0,0)));
        float width=params.x*(.33+1.35*t);
        vec3 p=mix(start,end,t)+width*(position.x*right+position.y*cross(along,right));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        path=vec4(t,position.xy,params.y);
        tint=tone;
      }`,
    fragmentShader:`
      uniform float time;
      varying vec3 tint;
      varying vec4 path;
      void main(){
        float angle=atan(path.z,path.y);
        float thread=pow(max(0.,cos(4.*angle+path.x*1.1)),6.);
        float trail=fract(3.3*path.x-time*path.w);
        float streak=smoothstep(.38,.94,trail)*(1.-smoothstep(.94,1.,trail));
        float alpha=(.16+.34*thread+.48*streak)*(1.-smoothstep(.63,1.,path.x));
        gl_FragColor=vec4(mix(tint,vec3(1.),streak*.78),alpha);
      }`
  })
  const mesh=new T.Mesh(g,mat)
  mesh.frustumCulled=false
  mesh.renderOrder=4
  function add(a,b,c,color,width,rate){
    const i=g.instanceCount++
    g.attributes.origin.setXYZ(i,...a)
    g.attributes.bend.setXYZ(i,...b)
    g.attributes.tip.setXYZ(i,...c)
    g.attributes.tone.setXYZ(i,...color)
    g.attributes.params.setXYZ(i,width,rate,0)
  }
  const blue=[.02,.8,1],gold=[1,.65,.12],green=[.1,1,.67],amber=[1,.38,.08]
  function rebuild(selection,diagram){
    g.instanceCount=0
    if(scenario.wind&&!(selection&&air.focus))for(let i=0;i<bays;i++){
      const x=bayCentre(i),gap=pairedOpening(i),y=sill+gap/2
      if(!gap)continue
      const w=Math.min(.035,gap*.24)
      add([x,y,-1.63],[x,y,-1.31],[x,y,-.91],[.62,.95,.44],w,1.35)
      add([x,y,.99],[x,y,1.31],[x,y,1.7],[.62,.95,.44],w,1.35)
    }
    if(scenario.sets){
      if(diagram)for(const s of [-1,1]){
        for(const x of [7.29*s,8.4*s])if(scenario.sets===4||x!==8.4)add([x,5.3,0],[x,4.75,0],[x,4,0],blue,.115,2)
        for(const x of [1.7*s,2.84*s])if(scenario.sets===4||x!==2.84)add([x,4.05,0],[x,4.6,0],[x,5.48,0],amber,.115,2)
      }
      if(!furnishing.moving)for(const p of activePorts()){
        if(!p.open||selection&&air.focus&&selection!==p)continue
        const dir=jetVector(p,p.angles),q=p.open/100
        const at=t=>p.point.map((v,i)=>v+p.normal[i]*.031*p.depth+dir[i]*t)
        const reach=p.reach*(.46+.62*q)
        add(at(0),at(reach*.55),at(reach),p===selection?gold:blue,.018+.023*q,.75+1.6*q)
      }
      if(!(selection&&air.focus)){
        for(const s of [-1,1])for(let j=0;j<6;j++){
          const x=(j-2.5)*17.7/8
          if(air.speed)add([x,3.397,s*.53],[x,2.84,s*.7],[x,3.392,s*.406],green,.034,air.speed*.85)
        }
        for(const s of [-1,1])for(let j=-4;j<=4;j++){
          const x=j*1.85
          add([x,3.39,s*.805],[x,3.29,s*.765],[x,3.11,s*.62],blue,.022,1.6)
        }
        for(let j=-3;j<=3;j++){
          const x=j*1.926
          add([x,3.03,.22],[x,3.13,0],[x,3.38,0],amber,.038,1.85)
        }
      }
    }
    for(const [k,v] of Object.entries(g.attributes))if(k!=='position')v.needsUpdate=true
  }
  return {mesh,rebuild,time}
}

export function airMotion(model,diagram=false){
  const clock={spin:{value:0},roof:{value:0},pairs:{value:4}}
  model.traverse(o=>{if(o.isMesh)drive(o,clock)})
  const paths=streams()
  const group=new T.Group()
  group.add(paths.mesh)
  // The adjustable ball and iris replace the static aperture in the walkthrough.
  const ring=new T.Mesh(new T.TorusGeometry(.055,.0035,8,40),new T.MeshBasicMaterial({color:0xffbe33,toneMapped:false}))
  const iris=new T.InstancedMesh(new T.CylinderGeometry(.024,.024,.004,20),new T.MeshStandardMaterial({color:0x062431}),ports.length)
  const rim=new T.InstancedMesh(new T.CylinderGeometry(.029,.031,.009,24),new T.MeshStandardMaterial({color:0x80cec6,metalness:.35}),ports.length)
  const joint=new T.Object3D()
  rim.frustumCulled=iris.frustumCulled=false
  if(!diagram){
    model.traverse(o=>{if(o.material?.name==='Nozzle opening')o.visible=false})
    group.add(ring,rim,iris)
  }
  function adjust(){
    const p=air.selected
    ring.visible=!!p
    if(p){
      ring.position.set(...p.point).addScaledVector(V(...p.normal),.009)
      ring.quaternion.setFromUnitVectors(V(0,0,1),V(...p.normal))
    }
    ports.forEach((port,i)=>{
      const n=V(...port.normal),aim=V(...jetVector(port,port.angles))
      joint.position.set(...port.point).addScaledVector(n,.029*port.depth+.002)
      joint.quaternion.setFromUnitVectors(axis,aim)
      joint.scale.set(1,1,1)
      joint.updateMatrix()
      rim.setMatrixAt(i,joint.matrix)
      const aperture=Math.max(.0001,Math.sqrt(port.open/100))
      joint.scale.set(aperture,1,aperture)
      joint.position.addScaledVector(aim,.006)
      joint.updateMatrix()
      iris.setMatrixAt(i,joint.matrix)
    })
    rim.instanceMatrix.needsUpdate=iris.instanceMatrix.needsUpdate=true
  }
  let previous='',last=0
  function tick(now){
    const key=[air.revision,scenario.sets,furnishing.day,furnishing.moving,scenario.wind,...Array.from({length:bays},(_,i)=>pairedOpening(i))].join('/')
    const changed=previous!==key
    if(changed){
      previous=key
      clock.pairs.value=scenario.sets
      paths.mesh.visible=diagram||air.show
      paths.rebuild(diagram?null:air.selected,diagram)
      if(!diagram)adjust()
    }
    if(document.hidden||air.paused||(!scenario.sets&&!scenario.wind)||(!diagram&&!air.speed&&!air.show))return changed
    if(!changed&&now-last<33)return false
    const dt=Math.min(.08,(now-last)/1000)
    last=now
    if(scenario.sets){
      clock.spin.value=(clock.spin.value+dt*air.speed*2.17)%TAU
      clock.roof.value=(clock.roof.value+dt*4.12)%TAU
    }
    paths.time.value+=dt
    return true
  }
  return {group,tick}
}
