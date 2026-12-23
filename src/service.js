import {positionPart} from './mechanism.js'
export const sleeper=location.hash.startsWith('#sleep')||(!location.hash&&document.body.hasAttribute('data-sleep'))
export const lastCar=sleeper?4:2
export const centreCar=lastCar/2
export const offset=i=>24*(i-centreCar)
export const bays=sleeper?8:11
export const bayPitch=17.7/bays
export const bayCentre=i=>(i-(bays-1)*.5)*bayPitch
export const triple=i=>sleeper&&i>=3
export const firstClass=i=>sleeper&&i===1
export const furnishing={day:false,privacy:false,progress:1,moving:false}
export const doorTravel=.79
export function arrange(root){
  root.traverse(part=>{
    if(part.userData.joint)positionPart(part,furnishing.progress)
    if(part.isGroup&&part.name==='Suite doors')part.position.x=furnishing.privacy?0:doorTravel
  })
}
