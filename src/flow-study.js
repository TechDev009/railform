import {sleeper} from './service.js'
import {airBudget,scenario} from './air-budget.js'
import {windowSummary,setAllWindows,display} from './windows.js'

const $=selector=>document.querySelector(selector)
const fmt=value=>value.toLocaleString('en-US')
const rate=value=>fmt(value)+' m³/h'
const write=(id,value)=>{$('#'+id).textContent=value}
export function setupStudy(redraw){
  const dialog=$('#study')
  const people=$('#people'),plant=$('#plant'),wind=$('#wind'),gaps=$('#gaps')
  const places=sleeper?64:85
  if(sleeper){
    people.min='64'
    people.step='1'
    people.value='64'
    $('#study .loads button').textContent='64'
    $('#study .eyebrow').textContent='VANDE TARA  /  NON-AC  /  64 BERTHS'
    $('#slice').setAttribute('aria-label','Three-tier sleeping bay with a side berth and aisle')
    $('#slice .luggage').style.display='none'
    for(const id of ['chairSection','seatLabels','seatFlow'])$('#'+id).style.display='none'
    for(const id of ['bedSection','bedFlow'])$('#'+id).style.display=''
    $('#study .studyfoot div:nth-child(2) b').textContent='02   Distribute air'
    $('#basis p').firstChild.textContent=$('#basis p').firstChild.textContent.replace('85 seats.','64 berths.')
  }
  function update(){
    const count=people.valueAsNumber
    const sets=[4,3,0][plant.selectedIndex]
    scenario.sets=sets
    scenario.wind=wind.checked
    const {target,flow,perPerson,delta,each,deficit}=airBudget(count,sets)
    const {pair,mixed,any}=windowSummary()
    const mm=Math.round(pair*1000)
    write('headCount',count)
    for(const b of dialog.querySelectorAll('.loads button'))b.setAttribute('aria-pressed',b.textContent===people.value)
    write('required',rate(target))
    write('provided',rate(flow))
    write('perCapita',perPerson.toFixed(1)+' L/s')
    write('delta',delta===null?'Unknown':'+'+fmt(delta)+' ppm')
    write('heat',(count*.075).toFixed(1)+' kW')
    write('warning',deficit?rate(deficit)+' short of target. '+(sets?'Crew alert and load review needed.':'No guaranteed outdoor air. Crew action required.'):
      count>places?'Crowding test only. '+(count-places)+' above capacity. Ventilation mode.':'Full occupancy. Fan performance needs testing.')
    $('#balance').classList.toggle('shortfall',deficit>0)
    $('.meter span').style.width=100*flow/target+'%'
    write('freshNote',sets?sets+' filtered roof fans at '+rate(each)+' each feed ducts along both seat banks.':'No powered supply. Wind through an open window can stop or reverse.')
    const vents=sleeper?'64 seat and 64 berth vents':'85 seat vents'
    write('seatNote',sets?'The '+vents+' share supply with 18 ceiling outlets. Twelve recessed fans recirculate cabin air.':'With power lost, the personal vents and recessed fans stop.')
    write('returnNote',sets?'7 aisle grilles lead to '+sets+' roof fans. They discharge '+rate(flow)+' in total, matching the supply.':'Extraction has stopped. There is no controlled route for removing stale air.')
    write('allGap',mixed?'Mixed':mm+' mm')
    gaps.value=Math.round(pair*250)
    write('gapLabel',mm+' mm')
    for(const pane of dialog.querySelectorAll('.diagramPane'))pane.setAttribute('transform','translate(0 '+(-76*pair/.4)+')')
    $('#windPaths').style.display=pair&&wind.checked?'':'none'
    $('#windPaths').setAttribute('transform','translate(0 '+(28-95*pair)+')')
    $('#standing').style.display=count>places?'':'none'
    $('#study .powered').style.display=sets?'':'none'
    $('#slice').style.setProperty('--duration',(1.65-.96*flow/8640)+'s')
    const breeze=!any?'Windows closed.':!pair?'No opposing pair is open.':!wind.checked?'Still air. Open windows alone cannot guarantee a breeze.':sleeper?'Crosswind can reach the lower berths. Upper beds depend on roof air.':'A crosswind can pass through the clear lower guards at seated chest height.'
    write('flowCaption',(mixed?'Mixed positions. Showing the widest paired opening. ':'')+breeze+' Window flow is excluded from the calculation.')
    write('studyLink','Airflow study  ·  '+count+' people  ↗')
    write('supplyLabel',sets?sets+' filtered fans feed both banks.':'Supply fans off.')
    write('extractLabel',sets?'Seven grilles feed '+sets+' roof fans.':'Exhaust fans off.')
    display()
    redraw()
  }
  for(const button of dialog.querySelectorAll('.loads button'))button.onclick=()=>{
    people.value=button.textContent
    update()
  }
  people.oninput=plant.onchange=wind.onchange=update
  gaps.oninput=()=>{setAllWindows(gaps.valueAsNumber/100);update()}
  $('#studyLink').onclick=()=>{update();dialog.showModal();dialog.scrollTop=0}
  $('#back3d').onclick=()=>dialog.close()
  update()
}
