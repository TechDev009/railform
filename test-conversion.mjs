import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
import {pose,sideGuide,sideBack,sideTop,panLength,runnerLength,dimensions} from './src/mechanism.js'

const near=(a,b)=>assert(Math.abs(a-b)<1e-9)
for(const t of [-1,1]){
  for(let n=0;n<=1000;n++){
    const p=n/1000
    const get=kind=>pose({kind,t,x:0,y:0,z:0},p)
    const [x,y,,angle]=get('side')
    near(x+t*sideBack*Math.cos(angle),t*sideGuide)
    near(x,get('pan')[0])
    near(y,sideTop)
    const runner=t*get('runner')[0]
    const nearEnd=runner-runnerLength/2,farEnd=runner+runnerLength/2
    assert(nearEnd>t*x-panLength)
    assert(Math.min(t*x,farEnd)-nearEnd>.21)
    assert(farEnd-.488>.21)
    assert(t*x-panLength>.002)
    for(const three of [true,false]){
      const {height,radius,seat,pivot}=dimensions(three)
      const a=get('back')[3]*t
      assert(height-radius*Math.sin(a)-.037*Math.cos(a)>seat)
      assert(pivot-Math.hypot(radius+.005,.067)>.202)
      if(get('pin')[2])near(a,0)
    }
  }
}
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1160,height:760}})
page.setDefaultTimeout(130000)
const errors=[]
page.on('pageerror',e=>{errors.push(e);console.error(e)})
async function shot(value,name){
  await page.locator('#conversion').fill(String(value))
  await page.mouse.move(6,8)
  await page.waitForTimeout(650)
  await page.screenshot({path:'previews/'+name+'.png'})
  console.log(name)
}
try{
  await page.goto(pathToFileURL(resolve('Nila.html')).href+'#sleep-seats')
  await page.waitForSelector('#sleepView')
  assert.equal(await page.inputValue('#conversion'),'0')
  await page.click('#nightMode')
  await page.waitForFunction(()=>document.getElementById('conversion').value==='100')
  await shot(42,'Swing')
  await page.selectOption('#sleepView','carriage')
  for(const [v,n] of [[0,'Side-seats'],[48,'Side-slide'],[100,'Side-flat']])await shot(v,n)
  await page.setViewportSize({width:390,height:844})
  await page.selectOption('#coach',{index:4})
  await shot(45,'Tara-fold-mobile')
  const bounds=await page.locator('#sleepbar').boundingBox()
  assert(bounds.x>=0&&bounds.x+bounds.width<=391)
  assert.equal(errors.length,0)
  console.log('Both mirrors and all 1001 positions passed. Browser conversion and scrub passed.')
}finally{await browser.close()}
