import {chromium} from 'playwright'
import {validateBytes} from 'gltf-validator'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
const page=await browser.newPage({viewport:{width:1512,height:945},deviceScaleFactor:1})
page.on('console',msg=>{if(msg.type()!=='warning'||!msg.text().includes('GPU stall'))console.log(msg.text().slice(0,240))})
page.on('pageerror',err=>console.log(err))
page.setDefaultTimeout(120000)
await page.goto(pathToFileURL(resolve('Studio.html')).href)
await page.waitForSelector('#status',{state:'hidden',timeout:90000})
const snap=async name=>{
  await page.mouse.move(5,5);await page.waitForTimeout(440)
  await page.screenshot({path:'previews/'+name+'.png'})
}
if(!process.argv.includes('vayu'))await snap('Studio')
if(!process.argv.includes('quick')){
for(let i=process.argv.includes('vayu')?2:0;i<3;i++){
  await page.locator('.choice').nth(i).click()
  if(i)await snap('Studio-'+i)
  if(!process.argv.includes('views')){
    const pending=page.waitForEvent('download')
    await page.click('#download')
    const file=await pending
    const path='models/'+file.suggestedFilename()
    await file.saveAs(path)
    const info=await validateBytes(new Uint8Array(readFileSync(path)))
    console.log(path,info.issues.numErrors,'errors',info.issues.numWarnings,'warnings',info.info.totalTriangleCount,'triangles',info.issues.messages.filter(m=>m.severity<2).slice(0,2))
    if(info.issues.numErrors)throw Error('Invalid model')
  }
  await page.click('#inside');await snap('Cabin-'+i);await page.click('#outside')
}
await page.click('#view');await page.click('#trio');await snap('Formation')
await page.setViewportSize({width:2250,height:1320})
const hidden=await page.addStyleTag({content:'header,main,footer{display:none!important}'})
await page.waitForTimeout(400)
await page.screenshot({path:'previews/Railform.png',clip:{x:115,y:225,width:2020,height:870}})
await hidden.evaluate(el=>el.remove())
await page.setViewportSize({width:1512,height:945})
if(!process.argv.includes('views')){
  const pending=page.waitForEvent('download')
  await page.click('#download')
  const file=await pending
  const path='models/'+file.suggestedFilename()
  await file.saveAs(path)
  const info=await validateBytes(new Uint8Array(readFileSync(path)))
  console.log(path,info.issues.numErrors,'errors',info.issues.numWarnings,'warnings',info.info.totalTriangleCount,'triangles')
  if(info.issues.numErrors)throw Error('Invalid set')
}
if(!process.argv.includes('vayu')){
await page.locator('.choice').first().click()
await page.click('#view');await page.click('[data-view="front"]');await snap('Front')
await page.click('#reset')
await page.setViewportSize({width:390,height:844})
await snap('Mobile')
await page.click('#notes')
await page.waitForSelector('dialog[open]')
await page.click('#close')
await page.click('#plus');await page.click('#minus')
await page.click('#view');await page.click('[data-view="side"]')
await page.setViewportSize({width:1280,height:720})
await page.click('#reset');await snap('Laptop')
await page.click('#view');await page.click('[data-view="top"]')
await page.click('#inside');await page.click('#view');await page.click('[data-view="top"]')
await snap('Plan')
}
}
}finally{await browser.close()}
