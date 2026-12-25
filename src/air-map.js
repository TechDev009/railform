import {outletPlan,inspectLink} from './outlets.js'

export function airMap(){
  const find=id=>document.getElementById(id)
  const map=find('outletMap')
  const number=n=>String(n).padStart(2,'0')
  let place=43
  function draw(mode){
    const sleep=mode!=='2S',day=mode!=='SL'
    const options=outletPlan(sleep).filter(p=>p.day===day).sort((a,b)=>a.number-b.number)
    const buttons=[]
    place=Math.min(place,options.length)
    map.replaceChildren()
    map.classList.toggle('nightMap',sleep)
    function select(p){
      place=p.number
      for(const b of buttons)b.setAttribute('aria-pressed',b.value===String(place))
      find('mapSlot').textContent=p.id
      find('mapPlace').textContent=(sleep?'Bay ':'Row ')+number(p.zone)+' / '+p.place
      find('mapHeight').textContent=Math.round(p.point[1]*1000-1303)+' mm above floor'
      find('mapGo').href=inspectLink(p)
      find('mapGo').textContent='Adjust '+(p.day?'seat ':'berth ')+number(p.number)+' in 3D ↗'
    }
    for(const p of options){
      const b=document.createElement('button')
      b.type='button'
      b.value=p.number
      b.textContent=number(p.number)
      b.title=p.id+' / '+p.place
      b.setAttribute('aria-label',b.title)
      const lane=(p.number-1)%(sleep?8:5)
      b.style.gridColumn=sleep?(p.zone-1)*2+(lane>=6?lane-5:1+Math.floor(lane/3)):p.zone
      b.style.gridRow=sleep?lane>=6?6:lane%3+2:[3,2,5,6,7][lane]
      if(lane>=6)b.className='sideBerth'
      b.onclick=()=>select(p)
      b.onfocus=()=>select(p)
      buttons.push(b)
      map.append(b)
    }
    const guide=document.createElement('span')
    guide.textContent='Aisle'
    map.append(guide)
    for(const b of document.querySelectorAll('[data-layout]'))b.setAttribute('aria-pressed',b.dataset.layout===mode)
    find('mapCaption').textContent=sleep?day?'Each pair of columns represents one bay. The last row shows the sliding side seats.':'Each bay has two stacks of three berths. The rows show lower, middle and upper, then the side pair across the aisle.':'Seventeen rows of five. The central gap marks the aisle between the two seat banks.'
    select(options[place-1])
    const scroll=map.parentElement
    const active=buttons[place-1].getBoundingClientRect()
    scroll.scrollLeft+=active.left+active.width/2-scroll.getBoundingClientRect().left-scroll.clientWidth/2
  }
  for(const b of document.querySelectorAll('[data-layout]'))b.onclick=()=>draw(b.dataset.layout)
  draw('2S')
}
