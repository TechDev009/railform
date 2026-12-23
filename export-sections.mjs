import {writeFileSync} from 'node:fs'
import {pose,dimensions,sideBack,sideGuide,sideTop,panLength,runnerLength} from './src/mechanism.js'
const data=[]
const emit=(...v)=>data.push(...v)
const layers={FRAME:8,SIT:4,SWING:2,SLEEP:3,AXES:1,TEXT:7}
emit(0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1015',9,'$INSUNITS',70,4,0,'ENDSEC')
emit(0,'SECTION',2,'TABLES',0,'TABLE',2,'LAYER',70,Object.keys(layers).length)
for(const [layer,color] of Object.entries(layers))emit(0,'LAYER',2,layer,70,0,62,color,6,'CONTINUOUS')
emit(0,'ENDTAB',0,'ENDSEC',0,'SECTION',2,'ENTITIES')
let origin=0
const X=x=>Math.round(x*1e6)/1000+origin
const Y=y=>Math.round((y-1.303)*1e6)/1000
function segment(layer,[x,y],[u,v]){
  emit(0,'LINE',8,layer,10,X(x),20,Y(y),30,0,11,X(u),21,Y(v),31,0)
}
function pivot(x,y){
  emit(0,'CIRCLE',8,'AXES',10,X(x),20,Y(y),30,0,40,12)
}
function rect(layer,x,y,w,h,a=0){
  const c=Math.cos(a),s=Math.sin(a)
  const corners=[[0,0],[w,0],[w,h],[0,h]].map(([u,v])=>[x+u*c-v*s,y+u*s+v*c])
  for(let i=0;i<4;i++)segment(layer,corners[i],corners[(i+1)%4])
}
const names=['1A CABIN','2A','3A AND SL','SIDE PAIR']
for(const [i,name] of names.entries()){
  origin=2700*i
  emit(0,'TEXT',8,'TEXT',10,X(-1.08),20,1930,30,0,40,64,1,name)
  emit(0,'TEXT',8,'TEXT',10,X(-1.08),20,-145,30,0,40,41,1,'KINEMATIC STUDY / MILLIMETRES / NO FABRICATION')
  const side=i===3,three=i===2,top=three?2.912:2.814,w=[.773,.74,.665][i]
  const {pivot:u,height,radius,seat}=dimensions(three)
  segment('FRAME',[-1.112,1.303],[1.112,1.303])
  for(const t of [-1,1]){
    rect('FRAME',t*1.08,1.303,t*.041,1.86)
    rect('FRAME',side?0:t*1.034,top-.116,side?t*.991:-t*w,.168)
    if(side){
      rect('FRAME',t*.487,1.303,t*.532,.327)
      segment('AXES',[t*sideGuide,sideTop],[t*sideGuide,sideTop+sideBack])
    }else{
      rect('FRAME',t*1.034,seat-.08,-t*w,.08)
      rect('FRAME',t*.997,1.303,-t*(w-.074),seat-.08-1.303)
      pivot(t*u,height)
    }
    for(const [layer,p] of [['SIT',0],['SWING',.42],['SLEEP',1]]){
      const get=kind=>pose({kind,t,x:0,y:0,z:0},p)
      if(side){
        const [x,y,,a]=get('side')
        rect(layer,x,y,-t*panLength,-.084)
        rect(layer,x,y,t*sideBack,-.084,a)
        rect(layer,get('runner')[0]-runnerLength/2,y-.12,runnerLength,.035)
        pivot(x,y)
      }else{
        const a=get('back')[3]
        rect(layer,t*u+.029*Math.sin(a),height-.029*Math.cos(a),-t*radius,.095,a)
      }
    }
  }
}
emit(0,'ENDSEC',0,'EOF')
writeFileSync('Berth-sections.dxf',data.join('\r\n')+'\r\n')
