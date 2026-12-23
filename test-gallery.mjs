import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:1040,height:650}})
page.setDefaultTimeout(150000)
page.on('pageerror',e=>console.error(e))
async function shot(name){
  await page.waitForTimeout(560)
  const url=await page.locator('#stage').evaluate(canvas=>canvas.toDataURL('image/jpeg',.94))
  if(!url.startsWith('data:image/jpeg;base64,'))throw Error('Missing render')
  const fs=await import('node:fs')
  fs.writeFileSync('previews/'+name+'.jpg',Buffer.from(url.split(',')[1],'base64'))
  console.log(name)
}
try{
  await page.goto(pathToFileURL(resolve('Neel.html')).href)
  await page.waitForSelector('#coach')
  await shot('CC')
  await page.screenshot({path:'previews/Neel.png'})
  await page.selectOption('#coach',{index:2})
  await shot('2S')
  await page.screenshot({path:'previews/Vayu.png'})
  await page.selectOption('#coach',{index:0})
  await page.waitForTimeout(420)
  await page.screenshot({path:'previews/Aero.png'})
  await page.goto(pathToFileURL(resolve('Sleepers.html')).href)
  await page.waitForSelector('#sleepView')
  for(const [j,code] of ['1A','2A','3A','SL'].entries()){
    if(j)await page.selectOption('#coach',{index:j+1})
    await shot(code)
    await page.click('#dayMode');await shot(code+'-Day')
    await page.click('#nightMode')
  }
}finally{await browser.close()}
