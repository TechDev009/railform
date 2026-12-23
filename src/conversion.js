import {arrange,furnishing} from './service.js'

export function conversion(models,room){
  const byId=id=>document.getElementById(id)
  const slider=byId('conversion')
  let frame
  function update(p,jump=false){
    furnishing.progress=p
    furnishing.day=p===0
    const end=p===1||p===0
    furnishing.moving=!end
    slider.value=Math.round(p*100)
    byId('nightMode').setAttribute('aria-pressed',p===1)
    byId('dayMode').setAttribute('aria-pressed',p===0)
    byId('sleepView').options[2].text=p===0?'Window seat':'Lower berth'
    byId('sleepView').options[5].text=p===0?'Side seat':'Side berth'
    const caption=p===0?'Seated':p===1?'Berths':p>=.86?'Lock pins':'Folding'
    byId('phase').textContent=caption
    slider.setAttribute('aria-valuetext',caption+' '+slider.value+'%')
    models.forEach(arrange)
    room.refurnish(jump)
  }
  function play(target){
    cancelAnimationFrame(frame)
    const start=furnishing.progress,distance=Math.abs(start-target)
    if(!distance||matchMedia('(prefers-reduced-motion: reduce)').matches)return update(target,true)
    const time=performance.now()
    let first=true
    function tick(now){
      const u=Math.min(1,(now-time)/(3500*distance))
      update(u===1?target:start+(target-start)*u,first||u===1)
      first=false
      if(u<1)frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
  }
  byId('dayMode').onclick=()=>play(0)
  byId('nightMode').onclick=()=>play(1)
  slider.oninput=()=>{
    cancelAnimationFrame(frame)
    update(slider.valueAsNumber/100,!furnishing.moving||slider.valueAsNumber%100===0)
  }
  byId('privacy').onclick=()=>{
    furnishing.privacy=!furnishing.privacy
    byId('privacy').textContent=furnishing.privacy?'Open doors':'Close doors'
    update(furnishing.progress,true)
  }
  return update
}
