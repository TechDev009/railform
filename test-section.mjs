import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const p=await browser.newPage({viewport:{width:1260,height:855}})
  p.setDefaultTimeout(120000)
  await p.goto(pathToFileURL(resolve('Conversion.html')).href)
  await p.screenshot({path:'previews/Conversion.png'})
  for(const n of [1,2,3,0]){
    await p.click('[data-mode="'+n+'"]')
    await p.click('#sit')
    assert.match(await p.textContent('#phase'),/81.0°/)
    await p.click('#sleep')
    assert.match(await p.textContent('#phase'),/0.0°/)
  }
  assert.match(await p.textContent('#numbers'),/6 mm/)
  await p.locator('#travel').fill('50')
  await p.setViewportSize({width:390,height:844})
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  await p.screenshot({path:'previews/Section-mobile.png',fullPage:true})
  await p.click('#walk')
  await p.waitForSelector('#sleepView')
  assert.equal(await p.inputValue('#sleepView'),'carriage')
  assert.equal(await p.inputValue('#conversion'),'50')
  assert.equal(await p.locator('#coach').evaluate(el=>el.selectedIndex),3)
  await p.click('#dayMode')
  await p.waitForFunction(()=>document.querySelector('#conversion').value==='0')
  console.log('Cross sections, pose handoff and reverse animation passed')
}finally{await browser.close()}
