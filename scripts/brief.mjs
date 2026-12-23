import {chromium} from 'playwright'
import {vehicles} from '../src/vehicles.js'
import {journey} from '../src/thermal.js'

const layouts=['Two crew positions and 11 rows of paired seats','16 rows of 2+2 seats','17 rows of 3+2 seats and lift windows','Four two-berth coupés and four four-berth cabins','Eight bays of four main and two side berths','Eight bays of six main and two side berths','Three tiers and 16 opening windows']
const fleet=vehicles.map((v,i)=>[v.name+' / '+v.code,v.role,v.count+(v.night?' berths':' seats'),layouts[i]])
const heat=[[20,85],[60,64],[60,85],[20,200],[60,200]].map(([rh,people])=>{
  const r=journey({outside:45,people,rh,active:true,solar:true,sets:4})
  const temp=v=>v.toFixed(1)+'°C'
  return [people+(people===200?'*':' people'),rh+'%',temp(r.supply),temp(r.inside),Math.round(r.demand).toLocaleString('en-US')+' L',r.runtime.toFixed(1)+' h',temp(r.after)]
})
const browser=await chromium.launch()
try{
  const page=await browser.newPage()
  await page.goto(new URL('../src/review.html',import.meta.url).href)
  await page.evaluate(async({fleet,heat})=>{
    for(const [id,rows] of Object.entries({fleet,heat})){
      for(const data of rows){
        const row=document.getElementById(id).insertRow()
        for(const value of data)row.insertCell().textContent=value
      }
    }
    const pages=document.querySelectorAll('section')
    pages.forEach((sheet,i)=>{
      sheet.insertAdjacentHTML('afterbegin','<header><b><svg width="38" height="29" viewBox="0 0 48 34"><path d="M1 25 13 5Q15 2 19 2H45L40 10H20L11 25Z" fill="#132536"/><path d="M13 31 23 14H38L33 22H28L35 31H24L21 27L19 31Z" fill="#e34b17"/></svg>Railform</b>'+sheet.dataset.name+'</header>')
      sheet.insertAdjacentHTML('beforeend','<footer>Independent design study &nbsp; / &nbsp; For feasibility review only <span>0'+(i+1)+' / 0'+pages.length+'</span></footer>')
    })
    await document.fonts.ready
    for(const sheet of pages){
      const bottom=sheet.querySelector('footer').getBoundingClientRect().top
      const elements=sheet.querySelectorAll(':scope > :not(footer)')
      if([...elements].some(el=>el.getBoundingClientRect().bottom>bottom-4))throw Error('Page overflow - '+sheet.dataset.name)
    }
  },{fleet,heat})
  await page.pdf({path:'Railform-Design-Brief.pdf',preferCSSPageSize:true,printBackground:true,tagged:true})
}finally{await browser.close()}
