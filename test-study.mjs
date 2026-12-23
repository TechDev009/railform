import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
import {airBudget} from './src/air-budget.js'
for(const [people,sets,flow,short] of [[85,4,3060,0],[200,4,7200,0],[220,4,7920,0],[220,3,6480,1440],[260,4,8640,720],[85,0,0,3060]]){
  const result=airBudget(people,sets)
  assert.equal(result.flow,flow)
  assert.equal(result.deficit,short)
}
assert.throws(()=>airBudget(90,5))
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1440,height:900}})
page.setDefaultTimeout(100000)
const errors=[]
page.on('pageerror',error=>{errors.push(error);console.error(error)})
const shot=async name=>{
  await page.mouse.move(8,30)
  await page.screenshot({path:'previews/'+name+'.png'})
  console.log(name)
}
try{
  await page.goto(pathToFileURL(resolve('Ventilation.html')).href)
  await page.waitForSelector('#study[open]')
  await shot('Ventilation')
  assert.equal(await page.textContent('#provided'),'7,920 m³/h')
  await page.selectOption('#plant','3')
  assert.match(await page.textContent('#warning'),/1,440 m³\/h short/)
  await page.uncheck('#wind')
  assert.equal(await page.locator('#windPaths').evaluate(el=>getComputedStyle(el).display!=='none'),false)
  await page.focus('#gaps')
  await page.keyboard.press('Home')
  assert.equal(await page.textContent('#liftValue'),'Closed')
  await shot('Fan-fault')
  await page.selectOption('#plant','0')
  assert.equal(await page.isVisible('.powered'),false)
  assert.equal(await page.textContent('#delta'),'Unknown')
  await page.click('#back3d')
  await page.click('#studyLink')
  await page.selectOption('#plant','4')
  for(const [n,air] of [[85,'3,060'],[200,'7,200'],[220,'7,920'],[260,'8,640']]){
    await page.locator('#study .loads button').filter({hasText:n.toString()}).click()
    assert.equal(await page.textContent('#provided'),air+' m³/h')
  }
  await page.locator('#study .loads button').filter({hasText:'200'}).click()
  await page.check('#wind')
  await page.focus('#gaps');await page.keyboard.press('End')
  assert.equal(await page.locator('#windPaths').evaluate(el=>getComputedStyle(el).display!=='none'),true)
  assert.equal(await page.textContent('#liftValue'),'400 mm')
  await page.click('#flowCaption')
  await page.setViewportSize({width:390,height:844})
  await page.evaluate(()=>document.querySelector('#study').scrollTop=0)
  await shot('Ventilation-mobile')
  assert(await page.locator('#study').evaluate(el=>el.scrollWidth<=el.clientWidth))
  await page.click('#back3d')
  await page.click('#walk');await page.click('#reverse')
  await page.setViewportSize({width:1400,height:865})
  await page.waitForTimeout(480)
  await shot('Reverse')
  assert.equal(errors.length,0)
  console.log('Fan budgets, diagram, failures, 3D sync and responsive controls passed')
}finally{await browser.close()}
