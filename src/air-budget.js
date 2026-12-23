// Mechanical outdoor air only. Extract handles that same stream.
export function airBudget(people,sets){
  if(!Number.isInteger(people)||people<48||people>260||![0,3,4].includes(sets))throw new RangeError('invalid_air_case')
  const target=people*36
  const flow=Math.min(target,sets*2160)
  const perPerson=flow/(3.6*people)
  return {target,flow,perPerson,delta:flow?Math.round(5000/perPerson):null,
    deficit:target-flow,each:sets?Math.round(flow/sets):0}
}
export const scenario={wind:true,sets:4}
