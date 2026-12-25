import {chromium} from 'playwright'
const browser=await chromium.launch()
try{
  const page=await browser.newPage()
  await page.emulateMedia({media:'print'})
  await page.goto(new URL('../Engineering.html',import.meta.url).href)
  const sheets=await page.evaluate(async()=>{
    await document.fonts.ready
    await Promise.all([...document.images].map(image=>image.decode()))
    return [...document.querySelectorAll('section')].map(el=>{
      const bottom=el.querySelector('footer').getBoundingClientRect().top
      const margin=Math.floor(bottom-Math.max(...[...el.children].filter(x=>x.tagName!=='FOOTER').map(x=>x.getBoundingClientRect().bottom)))
      return {id:el.id,margin}
    })
  })
  console.log(sheets)
  if(sheets.some(s=>s.margin<5))throw Error('Sheet overflow')
  await page.pdf({path:'Engineering-Review.pdf',preferCSSPageSize:true,printBackground:true,tagged:true})
}finally{await browser.close()}
