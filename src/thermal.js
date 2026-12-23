// Approximate steady-state balances at sea level, expressed per kg of dry air.
function saturation(t){
  return .61094*Math.exp(17.625*t/(t+243.04))
}
function humidity(vapour){
  return .62198*vapour/(101.325-vapour)
}
function enthalpy(t,w){
  return 1.006*t+w*(2501+1.86*t)
}
function saturatedExhaust(h){
  let lo=-5,hi=84
  for(let i=0;i<38;i++){
    const mid=(lo+hi)/2
    if(enthalpy(mid,humidity(saturation(mid)))<h)lo=mid
    else hi=mid
  }
  return humidity(saturation(hi))
}
export function heatBalance({outside,rh,people,active,solar,sets}){
  if(![outside,rh,people].every(Number.isFinite)||outside<32||outside>50||rh<10||rh>90||
    !Number.isInteger(people)||people<1||people>260||![4,3,0].includes(sets)||
    typeof active!=='boolean'||typeof solar!=='boolean')throw new RangeError('invalid_heat_case')
  const vapour=saturation(outside)*rh/100
  const w=humidity(vapour)
  const alpha=Math.log(vapour/.61094)
  const dew=243.04*alpha/(17.625-alpha)
  const flow=sets*.6
  const mass=flow*(101.325-vapour)/(.28705*(outside+273.15))
  const k=mass*(1.006+1.86*w)
  const load=.075*people+(solar?5:10)
  if(!sets)return {dew,load,flow,supply:null,inside:null,water:0,runtime:null,cooling:0}
  const supply=outside-(active?.65:0)*(outside-dew)
  const cooling=k*(outside-supply)
  const inside=supply+load/k
  const working=.7*mass
  const wetExit=saturatedExhaust(enthalpy(outside,w)+cooling/working)
  const water=active?3600*working*(wetExit-w)*1.15:0
  return {dew,load,flow,supply,inside,water,runtime:water?480/water:null,cooling}
}

// A constant-weather duty case. The reference room condition is a comparison point.
export function journey(input,hours=15){
  if(!Number.isInteger(hours)||hours<1||hours>24)throw new RangeError('invalid_duration')
  const wet=heatBalance(input)
  const dry=heatBalance({...input,active:false})
  const {outside,rh,people}=input
  const usedHours=wet.runtime?Math.min(hours,wet.runtime):0
  const demand=wet.water*hours
  const vapour=saturation(outside)*rh/100
  const mass=wet.flow*(101.325-vapour)/(.28705*(outside+273.15))
  const w=humidity(vapour),target=humidity(saturation(30)*.6)
  const moisture=Math.max(0,mass*(w-target)+people*.055/2450)
  const sensible=wet.load+mass*(1.006+1.86*w)*(outside-30)
  const duty=sensible+2450*moisture
  return {...wet,hours,usedHours,demand,after:dry.inside,final:usedHours>=hours?wet.inside:dry.inside,
    sensible,latent:2450*moisture,condensate:3600*moisture,energy:duty*hours,ice:duty*hours*3.6/334}
}
