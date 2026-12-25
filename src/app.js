import {inspection} from './outlets.js'
import {conversion} from './conversion.js'
import {motionClips} from './mechanism.js'
import {summerStudy} from './summer.js'
import {sleeper,furnishing,offset,lastCar} from './service.js'
import {setupStudy} from './flow-study.js'
import {Group} from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {buildCoach,fleet} from './train.js'
import {doorPaint} from './finish.js'
import {pearl} from './workshop.js'
import {setupWindows,registerWindows,showControls} from './windows.js'
import {passenger} from './walk.js'
import {studio} from './studio.js'
const $=sel=>document.querySelector(sel)
const icons={
  walk:'M13 4a1.6 1.6 0 1 0 0-3.2A1.6 1.6 0 1 0 13 4ZM5 12l2-4 5-2 3 5 4 1M12 6l-2 8 4 2 2 6M10 14l-2 5-4 3',
  down:'m5 9 7 7 7-7',turn:'M4 10a8 8 0 1 1 8 10M4 4v7h7',
  seat:'M5 3h4l1 11h10v4H7L5 3ZM9 18v3m9-3v3M3 7l1 11',
  paint:'M5 4h14v6H5zM19 7h3v6H12v3M10 16h4v6h-4z',
  download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
  book:'M12 6c-2-2-6-2.5-10-1v15c4-1.5 8-1 10 1 2-2 6-2.5 10-1V5c-4-1.5-8-1-10 1v15',
  box:'M12 2 2.8 7.2v10L12 22l9.2-4.8v-10L12 2Zm0 20V12L3 7.3M12 12l9-4.7M7.4 4.6l9.2 5',
  layers:'m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  plus:'M12 4v16M4 12h16',minus:'M4 12h16',close:'m5 5 14 14M19 5 5 19',
  reset:'M3 5v6h6M3.5 10A8.5 8.5 0 1 1 5 17',expand:'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6',
  mouse:'M12 2a7 7 0 0 0-7 7v6a7 7 0 0 0 14 0V9a7 7 0 0 0-7-7Zm0 4v4',
  camera:'M4 7h3l2-3h6l2 3h3q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V9q0-2 2-2ZM16 13a4 4 0 1 0-8 0 4 4 0 1 0 8 0',up:'m5 15 7-7 7 7'
}
for(const el of document.querySelectorAll('[data-i]')){
  el.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[el.dataset.i]+'"/></svg>'
}
const manuals=['https://rdso.indianrailways.gov.in/uploads/VBE_Trainset%28V2%29_Maintenance_Manual_Volume_II_Chapter1_Introduction_Draft%283%29.pdf#page=14','https://secr.indianrailways.gov.in/uploads/files/1622203445123-MMLHB.pdf#page=30']
window.addEventListener('hashchange',()=>location.reload())
async function launch(){
  summerStudy()
  await Promise.all(['bold 18px Manrope','16px Mono','bold 18px Devanagari'].map(font=>document.fonts.load(font)))
  document.body.classList.toggle('sleepers',sleeper)
  $('#service').textContent=sleeper?'Chair cars':'Sleepers'
  $('#service').onclick=()=>{
    location.hash=sleeper?'day':'sleep'
  }
  const full=fleet.length
  if(sleeper)$('#coach').replaceChildren(...fleet.map((v,i)=>new Option(v.code+' / '+v.name,i)))
  if(sleeper)$('#trio').textContent='Five-car set'
  const room=studio($('#stage'),passenger)
  const models=[],thumbs=[]
  setupWindows()
  setupStudy(room.redraw)
  let index=0,cut=false,air=false
  const trio=new Group()
  trio.name='Railform trio'
  const entries=[...fleet,{name:'Railform trio',ref:'Mixed class',role:'Three-car study',seats:193,features:[
    ['A modular train study','The driving trailer, AC chair car and non-AC coach share a 24 m pitch. The orange, blue and teal entry surrounds mark their different roles.'],
    ['Traction and coupling','This is a layout study. A working train would need motor cars, power collection, compatible braking and tested gangways.']
  ]}]
  if(sleeper){
    entries[full].name='Sleeper formation'
    entries[full].role='Five-car study'
    entries[full].seats=244
    entries[full].features[0][1]='Aero carries 44 seats. The 1A, 2A, 3A and SL coaches have 24, 48, 64 and 64 berths.'
  }
  function load(i){
    if(i!==lastCar)air=false
    index=i
    showControls(i===lastCar)
    $('#sleepbar').hidden=!sleeper||!i||air
    $('#roomType').hidden=true
    $('#privacy').hidden=!sleeper||i!==1
    $('#flow').setAttribute('aria-pressed',air)
    $('#flow').textContent=air?'Hide flow':'Airflow'
    $('#legend').hidden=!air
    document.body.classList.toggle('air',air)
    $('#inside').setAttribute('aria-pressed',cut&&!air)
    $('#outside').setAttribute('aria-pressed',!cut&&!air)
    const item=entries[i]
    $('#reference').textContent=i===full?'Mixed class   /   All coaches':item.ref+' concept   /   0'+(i+1)
    $('h1').textContent=item.name
    $('#trio').textContent=i===full?'Single coach':sleeper?'Five-car set':'Three-car set'
    $('#specs').innerHTML='<strong>'+item.role+'</strong><em></em>'+(i===full?full*24:24)+' m<em></em>'+item.seats+(sleeper&&i?i===full?' places':' berths':' seats')
    document.querySelectorAll('.choice').forEach((btn,j)=>btn.setAttribute('aria-pressed',j===i))
    room.select(models[i],air||cut,air?'air':'perspective')
  }
  for(const [i,item] of fleet.entries()){
    const model=buildCoach(i)
    models.push(model)
    thumbs.push(room.capture(model,360,226))
    const b=document.createElement('button');b.className='choice'
    b.innerHTML='<img alt="" src="'+thumbs[i]+'"><span><span class="micro">0'+(i+1)+' / '+item.code+'</span><strong>'+item.type+'</strong></span>'
    b.querySelector('.micro').dataset.code=item.code
    b.onclick=()=>load(i);$('#models').append(b)
  }
  for(const [i,model] of models.entries()){
    const car=model.clone();car.position.x=offset(i)
    trio.add(car)
  }
  models.push(trio)
  registerWindows(trio,room.redraw)
  const updateConversion=conversion(models,room)
  $('#flow').onclick=()=>{
    if(document.body.classList.contains('onboard')){
      room.leave()
      document.body.classList.remove('onboard')
      $('#passenger').hidden=true
      air=true
    }else air=!air
    cut=false
    load(lastCar)
  }
  $('#trio').onclick=()=>{load(index===full?0:full);$('#camera').hidden=true}
  let contrast=false
  $('#paint').onclick=()=>{
    contrast=!contrast
    $('#paint').setAttribute('aria-pressed',contrast)
    doorPaint.slice(0,full).forEach((m,i)=>{
      m.color.copy(contrast?fleet[i].accent.color:pearl.color)
      document.querySelectorAll('.choice img')[i].src=room.capture(models[i],360,226)
    })
    load(index)
  }
  $('#walk').onclick=()=>{
    air=false
    $('#flow').setAttribute('aria-pressed','false')
    $('#flow').textContent='Airflow'
    document.body.classList.remove('air')
    $('#legend').hidden=true
    document.body.classList.add('onboard')
    $('#passenger').hidden=false
    room.enter(trio,index===full?lastCar:index)
  }
  $('#exit').onclick=()=>{
    document.body.classList.remove('onboard')
    $('#passenger').hidden=true
    const i=room.leave()
    load(i)
  }
  const dayEntry=location.hash==='#sleep-seats'
  const poseLink=/^#sleep-(bay|side)-(100|[1-9]?[0-9])$/.exec(location.hash)
  const inspectAir=inspection(location.hash)
  const aboard=inspectAir||location.hash==='#cab'||poseLink||dayEntry||location.hash==='#walk'||location.hash==='#sleep'||(!location.hash&&document.body.hasAttribute('data-passenger'))
  air=location.hash==='#air'||(!location.hash&&document.body.hasAttribute('data-air'))
  const start=document.body.dataset.class
  const chosen=['DTC','1A','2A','3A','SL'].indexOf(start)
  const modelLink=/^#(?:sleep([1-4])|car([0-2]))$/.exec(location.hash)
  const carIndex=()=>{
    if(inspectAir)return lastCar
    if(modelLink)return Number(modelLink[1]??modelLink[2])
    if(['#day-set','#sleep-set'].includes(location.hash))return full
    if(location.hash==='#cab')return 0
    if(sleeper)return chosen>0&&(!location.hash||dayEntry||poseLink)?chosen:1
    if(!location.hash&&start==='CC')return 1
    return aboard||air?2:0
  }
  load(carIndex())
  if(dayEntry||sleeper&&inspectAir?.day)updateConversion(0,true)
  if(poseLink)updateConversion(parseInt(poseLink[2],10)/100,true)
  if(aboard)$('#walk').click()
  if(poseLink?.[1]==='side'&&chosen>1){
    $('#sleepView').value='carriage'
    $('#sleepView').dispatchEvent(new Event('change'))
  }
  if(!location.hash&&document.body.hasAttribute('data-seat'))$('#seat').click()
  if(!location.hash&&document.body.hasAttribute('data-study'))$('#studyLink').click()
  $('#status').hidden=true
  window.addEventListener('resize',()=>room.fit())
  for(const [id,inside] of [['outside',false],['inside',true]]){
    $('#'+id).onclick=()=>{
      air=false;cut=inside;$('#inside').setAttribute('aria-pressed',cut);$('#outside').setAttribute('aria-pressed',!cut)
      load(index)
    }
  }
  $('#plus').onclick=()=>room.zoom(.8)
  $('#minus').onclick=()=>room.zoom(1.25)
  $('#reset').onclick=()=>room.fit('perspective')
  $('#expand').onclick=async()=>{
    if(document.fullscreenElement)await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  }
  if(!document.fullscreenEnabled)$('#expand').hidden=true
  $('#view').onclick=()=>{$('#camera').hidden=!$('#camera').hidden}
  document.addEventListener('click',e=>{if(!e.target.closest('.views'))$('#camera').hidden=true})
  document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#camera').hidden=true})
  document.querySelectorAll('[data-view]').forEach(btn=>btn.onclick=()=>{
    room.fit(btn.dataset.view);$('#camera').hidden=true
  })
  $('#notes').onclick=()=>{
    const {role,name,ref,features}=entries[index]
    $('#copy').innerHTML='<div class="micro">'+role+'</div><h2>'+name+'</h2>'+
      '<dl><dt>Coach pitch</dt><dd>24,000 mm</dd><dt>Body width</dt><dd>3,240 mm</dd><dt>Track gauge</dt><dd>1,676 mm</dd><dt>Bogie centres</dt><dd>14,900 mm</dd><dt>Wheel diameter</dt><dd>'+(index===full?'952 / 915':index?915:952)+' mm</dd></dl>'+
      features.map(([title,desc])=>'<h3>'+title+'</h3><p>'+desc+'</p>').join('')+
      '<small>Concept model based on the <a target="_blank" rel="noopener" href="'+manuals[index?1:0]+'">'+(index===full?'LHB':ref)+' manual</a>. Layout, finishes and proposed features are illustrative. Clearances, ventilation and safety require engineering review.</small>'
    $('#details').showModal()
  }
  $('#close').onclick=()=>$('#details').close()
  $('#details').onclick=e=>{if(e.target===$('#details'))$('#details').close()}
  $('#download').onclick=async()=>{
    const btn=$('#download'),label=btn.querySelector('span')
    const i=index
    btn.disabled=true;label.textContent='Exporting...'
    try{
      const source=sleeper?models[i].clone():models[i]
      const suffix=sleeper&&i?(furnishing.day?'-Day':furnishing.moving?'-Partial':''):''
      const animations=sleeper?motionClips(source):[]
      const result=await new GLTFExporter().parseAsync(source,{binary:true,onlyVisible:false,animations})
      const url=URL.createObjectURL(new Blob([result],{type:'model/gltf-binary'}))
      const a=document.createElement('a')
      a.href=url;a.download=entries[i].name.replace(' ','-')+suffix+'.glb';a.click()
      setTimeout(()=>URL.revokeObjectURL(url),30000)
    }catch(err){
      console.error(err);$('#status').hidden=false;$('#status').textContent='Export failed. Please reload to try again.'
    }finally{btn.disabled=false;label.textContent='Export GLB'}
  }
}
launch().catch(err=>{console.error(err);$('#status').textContent='Unable to load the models. Open in a WebGL 2 browser.'})
