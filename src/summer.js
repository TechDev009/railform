import {journey} from './thermal.js'
import {sleeper} from './service.js'
const $=id=>document.getElementById(id)
const temperature=t=>t===null?'Unknown':t.toFixed(1)+'°C'
const integer=n=>Math.round(n).toLocaleString('en-US')
const write=(id,value)=>{$(id).textContent=value}
export function summerStudy(){
  const dialog=$('heatStudy')
  const count=$('thermalCount'),humidity=$('humidity'),temp=$('temp')
  if(sleeper)count.value='64'
  function calculate(){
    const mode=$('coolingMode').selectedIndex
    const outside=temp.valueAsNumber,rh=humidity.valueAsNumber,people=count.valueAsNumber
    const sets=[4,3,4,0][mode],hours=$('hours').valueAsNumber
    const active=mode<2
    const result=journey({outside,rh,people,active,solar:$('insulate').checked,sets},hours)
    const {flow,load,supply,inside,water,dew,final,usedHours,demand,ice,energy,condensate}=result
    write('hotIn',outside+'°C')
    write('tempVal',outside+'°C')
    write('rhVal',rh+'%')
    write('thermalVal',people)
    write('hoursVal',hours+' h')
    write('coolOut',temperature(supply))
    write('supplyT','Estimated supply air at the selected setting is '+temperature(supply)+'.')
    write('cabinT',active?temperature(inside):'Off')
    write('endT',temperature(final))
    write('dewT',temperature(dew))
    write('litres',integer(water)+' L/h')
    write('demand',integer(demand)+' L')
    write('short',integer(Math.max(0,demand-480))+' L')
    write('cutoff',active?usedHours<hours?'Tank empty at '+usedHours.toFixed(1)+' h':'Tank lasts the trip':'Wet stage off')
    write('endHour',hours+' h')
    $('wetPart').style.width=100*usedHours/hours+'%'
    write('bypassKey',sets?'Ventilation only':'Power lost')
    for(const btn of dialog.querySelectorAll('.loads button'))btn.setAttribute('aria-pressed',btn.dataset.rh?btn.dataset.rh===humidity.value:btn.textContent===count.value)
    $('wetPlates').style.display=$('wetFlow').style.display=active?'':'none'
    $('dryFlow').style.display=sets?'':'none'
    const title=!sets?'Power lost. No forced air.':!active?'Ventilation alone adds no cooling.':inside>=outside?'The coach runs hotter than outside.':usedHours<hours?'The tanks run dry before arrival.':'Water lasts. Comfort still needs testing.'
    write('conclusion',title)
    const tank=usedHours<hours?' With no refill, fans alone run for the last '+(hours-usedHours).toFixed(1)+' hours.':''
    write('heatSummary',!sets?'No steady temperature can be estimated without airflow. Crew action is required.':!active?'Passengers and the shell add heat to the incoming outdoor air.':(dew>=30?'The dew point alone rules out 30°C by evaporation. ':'The plates cannot remove moisture from the supply air. ')+tank+' These are steady-state estimates.')
    write('iceResult',sets?'For a 30°C, 60% RH reference, the model needs '+integer(energy)+' kWh of cooling over '+hours+' h and removes '+integer(condensate)+' kg of water per hour. That energy is equivalent to melting '+ice.toFixed(1)+' tonnes of ice. A chilled coil would still condition the air.':'Restoring airflow comes first. No powered cooling comparison is available.')
    write('operating',integer(flow*3600)+' m³/h of fresh air. '+load.toFixed(1)+' kW sensible heat load. '+(people>(sleeper?64:85)?'Crowding stress test only.':''))
  }
  for(const el of dialog.querySelectorAll('input,select'))el.oninput=calculate
  for(const btn of dialog.querySelectorAll('.loads button'))btn.onclick=()=>{
    if(btn.dataset.rh)humidity.value=btn.dataset.rh
    else count.value=btn.textContent
    calculate()
  }
  function open(){calculate();dialog.showModal();dialog.scrollTop=0}
  $('summer').onclick=open
  $('heatClose').onclick=()=>dialog.close()
  $('heatLink').onclick=()=>{count.value=$('people').value;open()}
  if(!location.hash&&document.body.hasAttribute('data-summer'))open()
}
