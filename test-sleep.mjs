import {chromium} from 'playwright'
import {validateBytes} from 'gltf-validator'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:1280,height:800}})
page.setDefaultTimeout(135000)
const failures=[]
page.on('pageerror',e=>{failures.push(e);console.error(e)})
page.on('console',e=>{if(e.type()==='error')console.error(e.text().slice(0,260))})
async function shot(name){
  if(process.argv.includes('modelsOnly'))return
  await page.mouse.move(17,200)
  await page.waitForTimeout(300)
  await page.screenshot({path:'previews/'+name+'.png'})
  console.log(name)
}
async function save(){
  if(!process.argv.includes('export'))return
  const pending=page.waitForEvent('download')
  await page.click('#download')
  const file=await pending
  const path='models/'+file.suggestedFilename()
  await file.saveAs(path)
  const info=await validateBytes(new Uint8Array(readFileSync(path)))
  console.log(path,info.info.totalTriangleCount,info.issues.numErrors,info.issues.numWarnings)
  assert.equal(info.issues.numErrors,0)
}
try{
  await page.goto(pathToFileURL(resolve('Sleepers.html')).href)
  await page.waitForSelector('#sleepView')
  const quick=process.argv.includes('quick')
  for(const [j,name] of ['Kesar','Raat','Nila','Tara'].entries()){
    if(process.argv.includes('modelsOnly')){
      if(j===0)continue
      await page.selectOption('#coach',{index:j+1})
      await page.click('#exit')
      await save()
      await page.click('#dayMode');await save()
      await page.click('#nightMode');await page.click('#walk')
      continue
    }
    if(j)await page.selectOption('#coach',{index:j+1})
    await shot(name)
    if(!j){
      await page.click('#privacy');await page.click('#roomType')
      await shot('Kesar-Cabin')
      await page.click('#privacy')
    }
    await page.click('#dayMode');await shot(name+'-Day')
    if(!quick){await page.selectOption('#sleepView','lower');await shot(name+'-Seat')}
    await page.click('#nightMode')
    if(quick)continue
    await shot(name+'-Bed')
    if(j>=2){await page.selectOption('#sleepView','middle');await shot(name+'-Middle')}
    await page.selectOption('#sleepView','upper');await shot(name+'-Upper')
    if(j){await page.selectOption('#sleepView','side');await shot(name+'-Side')}
    if(j===3){
      await page.click('#shut')
      assert.equal(await page.textContent('#liftValue'),'Closed')
      await page.click('#raise')
    }
    await page.selectOption('#sleepView','aisle');await shot(name+'-Aisle')
    await page.click('#exit');await page.click('#outside');await shot(name+'-Exterior')
    await save()
    await page.click('#dayMode');await save()
    await page.click('#nightMode')
    await page.click('#inside');await shot(name+'-Cutaway')
    await page.click('#walk')
  }
  if(!quick){
    await page.setViewportSize({width:390,height:844})
    await shot('Tara-mobile')
    await page.click('#exit');await shot('Sleepers-mobile')
    await page.setViewportSize({width:1440,height:900})
    await page.click('#outside')
    await page.click('#view');await page.click('#trio')
    await shot('Sleeper-formation')
    await save()
  }
  assert.equal(failures.length,0)
}finally{await browser.close()}
