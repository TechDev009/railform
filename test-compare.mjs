import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1280,height:980}})
page.setDefaultTimeout(180000)
const errors=[]
page.on('pageerror',e=>{errors.push(e);console.error(e)})
try{
  await page.goto(pathToFileURL(resolve('Compare.html')).href)
  const check=async()=>{
    await page.evaluate(()=>Promise.all(Array.from(document.images,img=>img.decode())))
    assert.equal(await page.locator('article img').count(),6)
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
  }
  await check()
  await page.screenshot({path:'previews/Compare.png'})
  await page.click('#chair');await check()
  await page.screenshot({path:'previews/Compare-Day.png'})
  await page.setViewportSize({width:390,height:844});await check()
  await page.locator('#coaches .photo').nth(2).click()
  await page.waitForSelector('#sleepView')
  assert.equal(await page.locator('#coach').evaluate(select=>select.selectedIndex),3)
  assert.equal(await page.getAttribute('#dayMode','aria-pressed'),'true')
  await page.selectOption('#coach',{index:1});await page.click('#privacy')
  await page.screenshot({path:'previews/Kesar-mobile.png'})
  assert.equal(errors.length,0)
  console.log('Six pages linked, desktop and mobile gallery, 3A day entry and first-class controls passed')
}finally{await browser.close()}
