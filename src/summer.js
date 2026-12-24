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
    const sets=[4,3,0][mode],hours=$('hours').valueAsNumber
    const result=journey({outside,rh,people,solar:$('insulate').checked,sets},hours)
    const {flow,load,supply,inside,dew,passengers,other,rise,heatEnergy,volume}=result
    write('tempVal',outside+'°C')
    write('rhVal',rh+'%')
    write('thermalVal',people)
    write('hoursVal',hours+' h')
    write('runTime',hours+' h')
    write('supplyT',temperature(supply))
    write('cabinT',temperature(inside))
    write('dewT',temperature(dew))
    write('load',load.toFixed(1)+' kW')
    write('heatEnergy',integer(heatEnergy)+' kWh')
    write('volume',integer(volume)+' m³')
    write('peopleHeat','People '+passengers.toFixed(1)+' kW')
    write('shellHeat','Other '+other+' kW')
    $('peoplePart').style.width=100*passengers/load+'%'
    for(const btn of dialog.querySelectorAll('.loads button'))btn.setAttribute('aria-pressed',btn.dataset.rh?btn.dataset.rh===humidity.value:btn.textContent===count.value)
    write('conclusion',sets?'Cabin air rises '+temperature(rise)+' above ambient.':'Power lost. No forced airflow.')
    write('heatSummary',sets?'The fans move air at outdoor temperature. Heat from people and equipment raises the cabin temperature. Longer trips increase the total heat added, while the steady estimate stays the same.':'With no powered air exchange, this model cannot predict cabin temperature. Crew action is required.')
    write('operating',integer(flow*3600)+' m³/h of outdoor air. '+(people>(sleeper?64:85)?'Crowding stress test only.':''))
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
