// Steady, well-mixed cabin at sea level. The heat study uses full installed
// outdoor flow. The airflow study separately models demand-controlled operation.
function saturation(t){
  return .61094*Math.exp(17.625*t/(t+243.04))
}
function humidity(vapour){
  return .62198*vapour/(101.325-vapour)
}
export function heatBalance({outside,rh,people,solar,sets}){
  if(![outside,rh,people].every(Number.isFinite)||outside<32||outside>50||rh<10||rh>90||
    !Number.isInteger(people)||people<1||people>260||![4,3,0].includes(sets)||
    typeof solar!=='boolean')throw new RangeError('invalid_heat_case')
  const vapour=saturation(outside)*rh/100
  const w=humidity(vapour)
  const alpha=Math.log(vapour/.61094)
  const dew=243.04*alpha/(17.625-alpha)
  const flow=sets*.6
  const mass=flow*(101.325-vapour)/(.28705*(outside+273.15))
  const k=mass*(1.006+1.86*w)
  const passengers=.075*people,other=solar?5:10
  const load=passengers+other
  const rise=sets?load/k:null
  return {dew,load,flow,passengers,other,rise,supply:sets?outside:null,inside:sets?outside+rise:null}
}
export function journey(input,hours=15){
  if(!Number.isInteger(hours)||hours<1||hours>24)throw new RangeError('invalid_duration')
  const result=heatBalance(input)
  return {...result,hours,heatEnergy:result.load*hours,volume:result.flow*3600*hours}
}
