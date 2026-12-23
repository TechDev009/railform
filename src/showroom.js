import {buildCoach} from './train.js'
import {studio} from './studio.js'
import {sleeper,lastCar} from './service.js'

const notify=state=>parent.postMessage({viewer:state},'*')

async function mount(){
  await Promise.all(['bold 18px Manrope','16px Mono','bold 18px Devanagari'].map(font=>document.fonts.load(font)))
  const index=Number(location.hash.slice(sleeper?6:1))
  const coach=buildCoach(Number.isInteger(index)&&index>=0&&index<=lastCar?index:0)
  const canvas=document.querySelector('canvas')
  const scene=studio(canvas)
  const show=mode=>scene.select(coach,mode==='cut',mode==='cut'?'perspective':mode)
  show('perspective')
  window.addEventListener('resize',()=>scene.fit())
  window.addEventListener('message',event=>{
    if(event.source!==parent)return
    const action=event.data?.action
    if(['side','top','perspective','cut','front'].includes(action))show(action)
    if(action==='in'||action==='out')scene.zoom(action==='in'?.82:1/.82)
    if(action==='left'||action==='right')scene.controls.rotateLeft(action==='left'?.18:-.18)
  })
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape')notify('escape')
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')scene.controls.rotateLeft(e.key==='ArrowLeft'?.18:-.18)
  })
  canvas.addEventListener('webglcontextlost',()=>notify('offline'))
  notify('ready')
}
mount().catch(error=>{console.error(error);notify('offline')})
