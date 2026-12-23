import {chromium} from 'playwright'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
const page=await browser.newPage({viewport:{width:1400,height:865}})
const errors=[]
page.on('pageerror',e=>{errors.push(e);console.log(e)})
page.on('console',msg=>{if(msg.type()==='error'){errors.push(msg.text());console.log(msg.text().slice(0,300))}})
const shot=async name=>{
 await page.mouse.move(25,200)
 await page.waitForTimeout(480)
 await page.screenshot({path:'previews/'+name+'.png'})
}
try{
 await page.goto(pathToFileURL(resolve('Walkthrough.html')).href)
 await page.waitForSelector('#passenger',{state:'visible'})
 if(!process.argv.includes('route')){
 await shot('Vayu')
 await page.click('#seat');await shot('Window')
 await page.click('#seat');await page.click('#reverse');await shot('Reverse')
 await page.selectOption('#coach',{index:1});await shot('Neel')
 await page.selectOption('#coach',{index:0});await shot('Aero')
 await page.selectOption('#coach',{index:2})
 await page.setViewportSize({width:390,height:844})
 await shot('Passenger-mobile')
 await page.click('#exit');await shot('Vayu-mobile')
 await page.setViewportSize({width:1320,height:780});await shot('Pearl')
 await page.click('#paint');await shot('Contrast')
 await page.click('#walk')
 }
 if(!process.argv.includes('pictures')){
 await page.setViewportSize({width:760,height:480})
 await page.keyboard.down('w');await page.keyboard.down('Shift')
 await page.waitForFunction(()=>document.querySelector('#coach').selectedIndex===1,null,{timeout:95000})
 await page.keyboard.up('w');await shot('Gangway');console.log('Reached AC')
 await page.keyboard.down('w')
 await page.waitForFunction(()=>document.querySelector('#coach').selectedIndex===0,null,{timeout:95000})
 await page.keyboard.up('w');await page.keyboard.up('Shift')
 await page.keyboard.press('Escape');await page.waitForSelector('#outside')
 console.log('Passed both gangways and exited at driving trailer')
 }
 if(errors.length)throw Error('Browser errors')
}finally{await browser.close()}
