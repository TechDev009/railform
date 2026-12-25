import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {outletPlan,inspectLink,inspection,jetVector} from './src/outlets.js'

for(const sleep of [false,true]){
  const ports=outletPlan(sleep)
  assert.equal(new Set(ports.map(p=>p.id)).size,sleep?128:85)
  for(const p of ports){
    const deep=inspection(new URL(inspectLink(p),import.meta.url).hash)
    assert.equal(deep.number,p.number)
    assert.equal(deep.day,p.day)
    assert(Math.abs(Math.hypot(...jetVector(p))-1)<1e-7)
  }
}
const browser=await chromium.launch(process.platform==='darwin'?
  {channel:'chromium',args:['--enable-gpu','--use-angle=metal','--enable-unsafe-swiftshader']}:
  {args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1080,height:760},reducedMotion:'reduce'})
page.setDefaultTimeout(240000)
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300))})
const wait=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))))
const click=async id=>{await page.locator('#'+id).click();await wait()}
const read=id=>page.locator('#'+id).inputValue()
const change=async(id,value)=>{await page.locator('#'+id).fill(String(value));await wait()}
const select=async id=>{await page.selectOption('#outlet',id);await wait()}
const image=()=>page.locator('canvas#stage').screenshot()
const address=path=>new URL(path,process.env.ROOT||import.meta.url).href
try{
  for(const [link,id,count] of [['Walkthrough.html#seat-43','2S-S43',85],['Tara.html#sleep-berth-58','SL-B58',64]]){
    await page.goto(address(link))
    await page.waitForSelector('#status[hidden]',{state:'attached'})
    await wait()
    assert.equal(await read('outlet'),id)
    assert.equal(await page.locator('#outlet option').count(),count)
    await click('singlePath')
    const before=await image()
    await change('opening',0)
    assert.notDeepEqual(before,await image())
    assert.equal(await page.getAttribute('#ventStatus','data-active'),String(count-1))
    await click('ventNext')
    assert.equal(await read('opening'),'80')
    await click('ventPrev')
    assert.equal(await read('opening'),'0')
    await change('opening',55)
    await change('angleA',31)
    await change('angleB',-13)
    await click('ventNext')
    await click('ventPrev')
    assert.equal(await read('angleA'),'31')
    assert.equal(await read('angleB'),'-13')
    await click('resetVent')
    assert.equal(await read('opening'),'80')
    await click('fanInspect')
    await click('ventPaths')
    await click('animToggle')
    const first=await image()
    await page.waitForTimeout(450)
    const second=await image()
    assert(!first.equals(second),'rotor must move with trails disabled')
    await click('animToggle')
    assert((await image()).equals(await image()),'paused rotor must remain still')
    await click('fanInspect')
    await click('ventPaths')
    await click('locateVent')
    if(count===64){
      await select('SL-B07')
      await change('opening',25)
      await change('conversion',45)
      assert(await page.locator('#opening').isDisabled())
      await change('conversion',0)
      assert.equal(await read('outlet'),'SL-S07')
      assert.equal(await read('opening'),'80')
      await change('conversion',100)
      assert.equal(await read('opening'),'25')
      await select('SL-B64')
    }
    await page.setViewportSize({width:390,height:844})
    await click('ventNext')
    assert(await page.locator('#ventPanel').evaluate(el=>el.scrollWidth<=el.clientWidth))
    await click('ventClose')
    await click('seat')
    await click('ventToggle')
    await click('ventClose')
    await page.selectOption('#coach',{index:1})
    assert(!await page.isVisible('#ventToggle'))
    await page.setViewportSize({width:1080,height:760})
    console.log(id,'motion, controls, settings, mobile, navigation passed')
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
