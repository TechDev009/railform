import {cp,mkdir,rm,stat} from 'node:fs/promises'
import {join} from 'node:path'

const output='site'
await rm(output,{recursive:true,force:true})
await mkdir(output,{recursive:true})
for(const item of await (await import('node:fs/promises')).readdir('.')){
  if(['Engineering-Review.pdf','Engineering.html','Operating-cases.csv','Verification-register.csv','Outlet-schedule.csv','Railform-Design-Brief.pdf','Berth-sections.dxf','licenses'].includes(item)||item.endsWith('.html')||item==='README.md'||item==='DEPLOY.md'||item==='Cooling.md'||item==='Ventilation.md'||item==='Conversion.md'){
    await cp(item,join(output,item),{recursive:true})
  }
}
for(const dir of ['previews','models'])await cp(dir,join(output,dir),{
  recursive:true,
  filter:async path=>{
    const relative=path.replace(/^.*?(?=models\/|previews\/)/,'')
    return !new Set([
      'models/Railform-trio.glb','models/Sleeper-formation.glb','models/Sleeper-trio.glb',
      'previews/Sleeper-trio.png','previews/Gangway.png'
    ]).has(relative)
  }
})
await (await import('node:fs/promises')).writeFile(join(output,'.nojekyll'),'')
const bytes=await (await import('node:fs/promises')).readdir(output,{recursive:true})
let total=0,files=0
for(const path of bytes){
 const full=join(output,path)
 try{const info=await stat(full);if(info.isFile()){total+=info.size;files++}}catch{}
}
if(total>=1000*1024*1024)throw Error('GitHub Pages artifact is over 1 GB')
for(const path of bytes){
 if(path.endsWith('.glb')){
   const info=await stat(join(output,path))
   if(info.size>=100*1024*1024)throw Error('A GitHub source file exceeds the 100 MiB push limit: '+path)
 }
}
console.log('Prepared '+files+' static files ('+(total/1024/1024).toFixed(1)+' MiB)')
