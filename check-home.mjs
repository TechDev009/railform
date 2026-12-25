import {chromium} from 'playwright'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {stat} from 'node:fs/promises'
const b=await chromium.launch(process.platform==='darwin'?{channel:'chromium',args:['--enable-gpu','--use-angle=metal']}:{args:['--enable-unsafe-swiftshader']})
try{
 const p=await b.newPage({viewport:{width:1440,height:1050}})
 p.setDefaultTimeout(180000)
 await p.emulateMedia({reducedMotion:'reduce'})
 const errs=[];p.on('pageerror',e=>errs.push(String(e)))
 await p.goto(pathToFileURL(resolve('index.html')).href)
 await p.waitForSelector('#stage.ready',{state:'attached'})
 const links=await p.locator('a').evaluateAll(as=>as.map(a=>a.getAttribute('href')).filter(Boolean))
 const missing=[]
 for(const h of links){
  if(/^(https?:|#|mailto:)/.test(h))continue
  try{await stat(resolve(decodeURIComponent(h.split('#')[0])))}catch{missing.push(h)}
 }
 for(let y=0;y<9300;y+=650){
  await p.evaluate(y=>scrollTo(0,y),y)
  await p.waitForTimeout(120)
 }
 await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(1000)
 await p.screenshot({path:'previews/Website.png',fullPage:true})
 await p.setViewportSize({width:390,height:844})
 await p.goto(pathToFileURL(resolve('index.html')).href)
 for(let y=0;y<11500;y+=650){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(85)}
 await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(400)
 await p.screenshot({path:'previews/Website-mobile.png',fullPage:true})
 const overflow=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,inner:innerWidth}))
 console.log({title:await p.title(),vehicles:await p.locator('#choices button').count(),linksChecked:links.length,missing,overflow,errors:errs})
 if(errs.length||missing.length||overflow.scroll>overflow.inner)throw Error('Overview validation failed')
}finally{await b.close()}
