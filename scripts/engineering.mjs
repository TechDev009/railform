import {readFileSync,writeFileSync} from 'node:fs'
import {outletPlan,jetVector,inspectLink} from '../src/outlets.js'
import {airBudget} from '../src/air-budget.js'
import {journey} from '../src/thermal.js'

const tests=[
  ['G01','Vehicle layout','Reconcile coupler, bogie and shell datums with the selected vehicle drawings.','Dimension chain and swept envelope at curves, cant and suspension limits.'],
  ['G02','Mass and integration','Weigh roof packs and furnishings. Check roof reinforcement, attachment fatigue and centre of gravity.','Mass ledger, axle reactions and structural calculations for each class.'],
  ['P01','Passenger space','Place luggage, toilets, accessible routes, crew equipment and emergency exits in the layout.','Revised capacity plan with boarding and assisted evacuation trials.'],
  ['P02','Berth mechanism','Cycle both joints under asymmetric load. Jam a slide and simulate one failed catch.','Force, deflection, restraint, pinch clearances, wear and independent locking evidence.'],
  ['P03','Window assembly','Test full sash travel, guard retention, rain, thrown objects, abrasion, reach and emergency release.','Witnessed tests and railway disposition of the transparent guard proposal.'],
  ['A01','Outside air','Measure intake and exhaust with clean and loaded filters, stopped and moving in both directions.','Calibrated pressure and flow curves, leakage and re-entry measurements.'],
  ['A02','Branch balance','Traverse every terminal in both modes. Close near and far outlets, then an entire branch.','Terminal flow and face velocity map with damper positions and noise spectra.'],
  ['A03','Occupied bay','Use heated manikins, bedding and luggage. Compare jets with and without ceiling circulation.','Local temperature, air speed, humidity, tracer decay and CO₂ by tier and aisle position.'],
  ['A04','Fault response','Trip a matched pair, stall one cartridge and interrupt auxiliary power at a standstill.','Alarm latency, residual supply, backup duration and reviewed crew response.'],
  ['A05','Extreme heat','Repeat the load study in a climatic chamber with solar gain and route weather.','Independent exposure assessment, operating limits and cooled refuge plan.'],
  ['E01','Electrical and fire','Review power protection, bonding, cable routes, fan isolation, smoke transfer and material selection.','Protection coordination, fire strategy, EMC and materials evidence.'],
  ['M01','Maintainability','Remove a rotor, clean the grille and replace a filter from a representative vehicle mock-up.','Access envelope, isolation method, tools, service time and foreign-object inspection.']
]
function csv(file,rows){
  const cell=x=>'"'+String(x??'').replaceAll('"','""')+'"'
  writeFileSync(file,'\uFEFF'+rows.map(row=>row.map(cell).join(',')).join('\n')+'\n')
}
function table(headers,rows){
  const cells=(row,tag)=>'<tr>'+row.map(s=>'<'+tag+'>'+s+'</'+tag+'>').join('')+'</tr>'
  return '<div class="scroll"><table><thead>'+cells(headers,'th')+'</thead><tbody>'+rows.map(row=>cells(row,'td')).join('')+'</tbody></table></div>'
}
export function engineering(fonts){
  const ports=[...outletPlan(false),...outletPlan(true)].sort((a,b)=>a.id.localeCompare(b.id,'en'))
  const mm=v=>Number((v*1000).toFixed(2))
  csv('Outlet-schedule.csv',[
    ['ID','Group','Row or bay','Place number','Position','X mm','Y rail mm','Z mm','Height above floor mm','Normal X','Normal Y','Normal Z','A deg','B deg','Jet X','Jet Y','Jet Z','Viewer path'],
    ...ports.map(p=>[p.id,p.group,p.zone,p.number,p.place,...p.point.map(mm),mm(p.point[1]-1.303),...p.normal,...p.aim,...jetVector(p).map(v=>v.toFixed(5)),inspectLink(p)])
  ])
  const cases=[]
  for(const people of [64,85,150,200,220,240,260])for(const sets of [4,3,0]){
    const budget=airBudget(people,sets)
    for(const [outside,rh] of [[35,75],[45,20],[45,60]])for(const solar of [true,false]){
      const heat=journey({people,sets,outside,rh,solar})
      cases.push([people,sets,budget.target,budget.flow,budget.deficit,budget.perPerson.toFixed(2),budget.delta,
        outside,rh,heat.other,Math.round(heat.flow*3600),heat.load.toFixed(3),heat.inside?.toFixed(2),heat.hours,heat.heatEnergy.toFixed(3)])
    }
  }
  csv('Operating-cases.csv',[['People','Working pairs','Demand target m3/h','Demand supply m3/h','Shortfall m3/h','Demand L/s/person','CO2 rise ppm','Outside C','RH percent','Other heat kW','Heat study supply m3/h','Sensible load kW','Steady cabin C','Hours','Sensible heat kWh'],...cases])
  csv('Verification-register.csv',[['ID','Discipline','Verification activity','Requested evidence','State','Owner','Report','Disposition'],...tests.map(t=>[...t,'Open','','',''])])
  const matrix=table(['People','Pairs','Target m³/h','Supply m³/h','L/s each','Shortfall m³/h','CO₂ rise ppm'],
    [[64,4],[85,4],[200,4],[200,3],[220,3],[260,4],[85,0]].map(([p,s])=>{
      const a=airBudget(p,s)
      return [p,s,a.target,a.flow,a.perPerson.toFixed(1),a.deficit,a.delta??'Unknown']
    }))
  const temperatures=table(['Weather','People','Pairs','Flow m³/h','Load kW','Cabin °C','15 h heat kWh'],
    cases.filter(r=>[64,85,200].includes(r[0])&&r[9]===5&&r[1]!==0&&(r[7]===45&&r[8]===60||r[0]===85&&r[1]===4))
    .map(r=>[r[7]+'°C / '+r[8]+'%',r[0],r[1],r[10],r[11],r[12],r[14]]))
  const checks=i=>table(['ID','Review area','Proposed verification','Evidence required'],tests.slice(i,i+6))
  const page=readFileSync('src/engineering.html','utf8')
    .replace('FONTS',()=>fonts).replace('STYLE',()=>readFileSync('src/engineering.css','utf8'))
    .replace('FLOW_MATRIX',matrix).replace('HEAT_MATRIX',temperatures)
    .replace('CHECKS_A',checks(0)).replace('CHECKS_B',checks(6))
  writeFileSync('Engineering.html',page)
}
