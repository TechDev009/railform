import {AnimationClip,QuaternionKeyframeTrack,VectorKeyframeTrack} from 'three'

// All coordinates are metres in the car frame. The two side rollers follow
// perpendicular guides. Their separation is fixed by the length of the back.
export const sideGuide=.978, sideBack=.464, sideTop=1.742, panLength=.511
export const runnerLength=.474
export const swing=81*Math.PI/180
export function dimensions(three){
  return three?{pivot:.938,height:2.292,radius:.572,seat:1.702}
              :{pivot:.929,height:2.556,radius:.708,seat:1.755}
}
function ramp(p,a,b){
  const q=Math.max(0,Math.min(1,(p-a)/(b-a)))
  return q*q*(3-2*q)
}
export function pose(j,p){
  const {kind,t,x,y,z}=j
  if(kind==='head')return [x+t*.121*ramp(p,0,.28),y,z,0]
  if(kind==='pin')return [x,y,z+t*.023*ramp(p,.86,1),0]
  if(kind==='back')return [x,y,z,t*swing*(1-ramp(p,0,.86))]
  const angle=swing*(1-ramp(p,.04,.92))
  const guideX=sideGuide-sideBack*Math.cos(angle)
  if(kind==='runner')return [x+t*(guideX+.484)/2,sideTop,z,0]
  return [x+t*guideX,sideTop,z,kind==='pan'?0:t*angle]
}
export function positionPart(part,p){
  const [x,y,z,angle]=pose(part.userData.joint,p)
  part.position.set(x,y,z)
  part.rotation.z=angle
}
export function motionClips(model){
  const times=Array.from({length:61},(_,i)=>i/15)
  const tracks=[]
  model.traverse(node=>{
    const j=node.userData.joint
    if(!j)return
    const values=times.map(time=>pose(j,time/4))
    if(j.kind!=='back')tracks.push(new VectorKeyframeTrack(node.uuid+'.position',times,values.flatMap(v=>v.slice(0,3))))
    if(j.kind==='back'||j.kind==='side')tracks.push(new QuaternionKeyframeTrack(node.uuid+'.quaternion',times,values.flatMap(v=>[0,0,Math.sin(v[3]/2),Math.cos(v[3]/2)])))
  })
  return tracks.length?[new AnimationClip('Seat to berth',4,tracks)]:[]
}
