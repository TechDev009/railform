import {airMap} from './air-map.js'
import './section.js'
import {journey} from './thermal.js'
import {vehicles} from './vehicles.js'

if(/^#(sleep|sleep-seats|sleep-(bay|side)-\d{1,3}|walk|air|day)$/.test(location.hash))location.replace('Studio.html'+location.hash)

const compact=document.body.hasAttribute('data-review')
const studioLink=v=>'Studio.html#'+(v.night?v.key:'car'+v.key)
const $=selector=>document.querySelector(selector)
const all=selector=>document.querySelectorAll(selector)
const put=(id,text)=>{$('#'+id).textContent=text}
const paths={
  document:'M14 2H5v20h14V7z M14 2v6h5M9 12h6m-6 4h4',
  walk:'M13 5a1.7 1.7 0 1 0 0-3.4A1.7 1.7 0 1 0 13 5ZM5 12l2-4 5-1 3 5 4 1M12 7l-2 7 4 2 2 6M10 14l-2 5-4 3',
  open:'M5 19 19 5M6 5h13v13',down:'M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5',
  box:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10',
  cut:'m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  side:'M2 7h18l2 10H2ZM6 17v2m11-2v2M6 11h2m3 0h2m3 0h1',
  reset:'M3 5v6h6M3 11a9 9 0 1 1 2 7',
  expand:'M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6',
  orbit:'M8 18c-3-1-6-2-6-5s5-6 10-6 10 2 10 6-5 6-10 6m4-3-4 3 4 3M12 2v10',
  close:'m5 5 14 14M19 5 5 19'
}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
for(const i of all('[data-icon]'))i.innerHTML=icon(i.dataset.icon)
const pressed=(button,on)=>button.setAttribute('aria-pressed',on)
let car,frame,ready=false,mode='perspective',inside=vehicles[5],day=false
function send(action){frame.contentWindow.postMessage({action},'*')}
function view(value){
  mode=value
  $('#poster').src='previews/'+car.name+(mode==='perspective'?'':'-'+mode)+'.webp'
  for(const b of all('[data-camera]'))pressed(b,b.dataset.camera===mode)
  if(ready)send(mode)
}
function preview(state){
  ready=state==='ready'
  $('#stage').classList.toggle('ready',ready)
  $('#hint').innerHTML=ready?icon('orbit')+' Drag to rotate':state==='offline'?'Static preview · WebGL 2 unavailable':'Loading 3D model…'
  for(const b of all('[data-action]:not([data-action="expand"])'))b.disabled=!ready
  if(ready&&mode!=='perspective')send(mode)
}
window.addEventListener('message',event=>{
  if(event.source!==frame?.contentWindow)return
  if(event.data?.viewer==='escape'&&$('.large'))expand()
  if(['ready','offline'].includes(event.data?.viewer))preview(event.data.viewer)
})
function loadModel(){
  frame?.remove()
  frame=document.createElement('iframe')
  frame.title='Rotate Vande '+car.name
  frame.src='Showroom.html#'+car.key
  frame.onerror=()=>preview('offline')
  preview('loading')
  $('#stage').append(frame)
}
function expand(){
  const active=$('.viewport').classList.toggle('large')
  document.body.classList.toggle('locked',active)
  const button=$('[data-action="expand"]')
  button.innerHTML=icon(active?'close':'expand')
  button.setAttribute('aria-label',active?'Close expanded viewer':'Expand 3D viewer')
  $('.identity').inert=active
  for(const el of all('header,.rail,main>section:not(#fleet),footer'))el.inert=active
}
for(const b of all('[data-camera]'))b.onclick=()=>view(b.dataset.camera)
for(const b of all('[data-action]'))b.onclick=()=>{
  const action=b.dataset.action
  if(action==='expand')expand()
  else if(action==='reset')view(mode)
  else send(action)
}
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&$('.large'))expand()
  if(!ready||!$('.viewport').contains(event.target))return
  if(event.key==='ArrowLeft'||event.key==='ArrowRight')send(event.key==='ArrowLeft'?'left':'right')
})
function choose(v,index){
  car=v
  put('serial','0'+(index+1)+' / 07')
  for(const id of ['role','intro','detail'])put(id,v[id])
  put('class',v.code)
  put('model',v.name)
  put('specTitle',v.role)
  put('drawingTitle','Vande '+v.name+' / '+v.code)
  $('#board').href=v.walk
  $('#studio').href=studioLink(v)
  $('#poster').alt='Vande '+v.name+' '+v.role
  $('#profile').src='previews/'+v.name+'-side.webp'
  const file=$('#downloadModel')
  file.href=compact?studioLink(v):v.model
  if(compact){
    file.removeAttribute('download')
    file.innerHTML='Export in studio '+icon('open')
  }
  $('#facts').innerHTML=[[v.count,v.night?'Berths':'Seats'],['23,540','Body length'],['3,240','Body width'],['1,676','Track gauge'],['1,303','Floor above rail']].map(([val,label],i)=>'<div><span>'+label+'</span><strong>'+val+(i?' <small>mm</small>':'')+'</strong></div>').join('')
  for(const [j,b] of [...all('#choices button')].entries())pressed(b,index===j)
  ready=false
  view(mode)
  loadModel()
  if(index)room(v)
}
function room(v){
  inside=v
  $('#times').hidden=!v.night
  for(const b of all('#cabins button'))pressed(b,b.dataset.code===v.code)
  for(const b of all('[data-time]'))pressed(b,day===(b.dataset.time==='day'))
  const seated=v.night&&day
  $('#saloon').src='previews/'+v.code+(seated?'-Day':'')+'.jpg'
  $('#saloon').alt=v.role+(v.night&& !day?' berths':' seating')+' in Vande '+v.name
  $('#enter').href=v.walk+(seated?'#sleep-seats':'')
  put('interiorName','Vande '+v.name)
  put('interiorClass',v.role+' / '+v.count+(v.night?' berths':' seats'))
  put('interiorCopy',v.detail)
}
for(const [i,v] of vehicles.entries()){
  const choice=document.createElement('button')
  choice.innerHTML='<img alt="" src="previews/'+v.name+'.webp"><strong>'+v.name+'</strong><small>'+v.code+'</small>'
  choice.onclick=()=>choose(v,i)
  $('#choices').append(choice)
  if(i){
    const b=document.createElement('button')
    b.dataset.code=v.code
    b.textContent=v.code
    b.setAttribute('aria-label',v.role)
    b.onclick=()=>room(v)
    $('#cabins').append(b)
  }
  const item=document.createElement('div')
  item.className='resource'
  item.innerHTML='<strong>'+v.name+' · '+v.code+'</strong>'+(v.night?'<a href="'+v.model.replace('.glb','-Day.glb')+'" download>Day GLB '+icon('down')+'</a>':'')+'<a href="'+v.model+'" download>'+(v.night?'Night ':'')+'GLB '+icon('down')+'</a>'
  if(compact)item.innerHTML='<strong>'+v.name+' · '+v.code+'</strong><a href="'+studioLink(v)+'">Open in studio '+icon('open')+'</a>'
  $('#filesList').append(item)
}
for(const b of all('[data-time]'))b.onclick=()=>{day=b.dataset.time==='day';room(inside)}
if(compact)$('#files .section-head p').textContent='This compact edition generates 3D files on demand. Open a vehicle in the studio and select Export GLB. The DXF contains 1:1 berth sections in millimetres.'
airMap()
choose(vehicles[0],0)
room(inside)

function climate(){
  const people=$('#people').valueAsNumber,rh=$('#humidity').valueAsNumber
  const result=journey({outside:45,people,rh,sets:4,solar:true})
  put('peopleValue',people)
  put('humidityValue',rh+'%')
  for(const button of all('[data-load]'))pressed(button,Number(button.dataset.load)===people)
  $('#peopleShare').style.width=100*result.passengers/result.load+'%'
  put('heatSplit','People '+result.passengers.toFixed(1)+' kW / Other '+result.other+' kW')
  const rows=[['Outdoor air per person',(result.flow*1000/people).toFixed(1)+' L/s'],['Outside dew point',result.dew.toFixed(1)+'°C'],['Steady cabin estimate',result.inside.toFixed(1)+'°C'],['Heat added over 15 h',Math.round(result.heatEnergy)+' kWh']]
  $('#temps').innerHTML=rows.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')
  put('risk',(people>64?'Above '+(people>85?'both proposed capacities':'Tara’s berth count')+'. Stress case only. ':'')+'Assumes 75 W per person and 5 kW of other heat. Ventilation cannot cool below ambient or remove humidity. Fans alone cannot make extreme heat safe.')
}
for(const button of all('[data-load]'))button.onclick=()=>{
  $('#people').value=button.dataset.load
  climate()
}
$('#people').oninput=$('#humidity').oninput=climate
climate()
