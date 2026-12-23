import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1440,height:900}})
page.setDefaultTimeout(95000)
page.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,360))})
const errors=[]
page.on('pageerror',e=>{errors.push(e);console.error(e)})
const shot=async name=>{
 await page.mouse.move(24,260);await page.waitForTimeout(400)
 console.log(name)
 await page.screenshot({path:'previews/'+name+'.png'})
}
try{
 await page.goto(pathToFileURL(resolve('Window.html')).href)
 await page.waitForSelector('#passenger',{state:'visible'})
 await shot('Window')
 assert.equal(await page.textContent('#liftValue'),'400 mm')
 await page.click('#seat');await shot('Vayu')
 await page.click('#seat')
 assert.equal(await page.inputValue('#bay'),'here')
 await page.click('#shut');await shot('Window-closed')
 assert.equal(await page.textContent('#liftValue'),'Closed')
 await page.selectOption('#bay','all')
 assert.equal(await page.textContent('#liftValue'),'Mixed')
 await page.click('#shut')
 await page.click('#flow')
 await shot('Airflow')
 await page.click('#raise');await shot('Crossflow')
 await page.click('#outside')
 await shot('Open-sashes')
 await page.focus('#lift');await page.keyboard.press('ArrowLeft')
 assert.equal(await page.textContent('#liftValue'),'380 mm')
 await page.click('#raise')
 await shot('Pearl')
 await page.click('#paint');await shot('Contrast')
 await page.click('#paint')
 await page.setViewportSize({width:390,height:844})
 await shot('Vayu-mobile')
 await page.click('#walk')
 await shot('Passenger-mobile')
 await page.click('#seat');await page.click('#shut');await shot('Seat-mobile')
 await page.click('#flow');await shot('Air-mobile')
 assert.equal(errors.length,0)
 console.log('Passed window selection, pane travel, closure, changes of view, airflow mode and mobile checks')
}finally{await browser.close()}
