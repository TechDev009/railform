import {cp,readFile,writeFile,mkdtemp,rm,rename} from 'node:fs/promises'
import {resolve,join} from 'node:path'
import {execFileSync} from 'node:child_process'
import {vehicles} from '../src/vehicles.js'

const work=await mkdtemp(resolve('.review-'))
const folder=join(work,'Railform')
const include=name=>cp(name,join(folder,name),{recursive:true})
try{
  for(const name of ['Engineering-Review.pdf','Engineering.html','Operating-cases.csv','Verification-register.csv','Outlet-schedule.csv','Railform-Design-Brief.pdf','Conversion.md','Ventilation.md','Cooling.md','Berth-sections.dxf','licenses','Conversion.html','Showroom.html'])await include(name)
  for(const photo of ['Vayu-vents','Tara-vents','Ceiling-fans','vayu-fan','vayu-flow','tara-flow'])await include('previews/'+photo+'.jpg')
  for(const v of vehicles){
    for(const view of ['','-cut','-side'])await include('previews/'+v.name+view+'.webp')
    if(v.code!=='DTC')await include('previews/'+v.code+'.jpg')
    if(v.night)await include('previews/'+v.code+'-Day.jpg')
  }
  const read=name=>readFile(name,'utf8')
  for(const name of ['index.html','Compare.html']){
    await writeFile(join(folder,name),(await read(name)).replace('<body>','<body data-review>'))
  }
  const studio=await read('Studio.html')
  const script=studio.slice(studio.indexOf('<script>')+8,studio.lastIndexOf('</script>'))
  if(script.length<100000)throw Error('Missing viewer script')
  await writeFile(join(folder,'viewer.js'),script)
  for(const name of ['Studio','Neel','Walkthrough','Airflow','Window','Ventilation','Summer','Sleepers','Kesar','Raat','Nila','Tara']){
    const html=await read(name+'.html')
    if(!html.includes(script))throw Error('Viewer script mismatch for '+name)
    await writeFile(join(folder,name+'.html'),html.replace('<script>'+script+'</script>','<script src="viewer.js"></script>'))
  }
  const intro='# Offline review edition\n\nExtract the entire folder and open index.html. Keep viewer.js and previews beside the HTML files. Use a WebGL 2 browser for live 3D. In Full studio select Export GLB to generate a model. This edition omits prebuilt meshes, source and deployment files. The following reference notes also describe the full project.\n\n'
  await writeFile(join(folder,'README.md'),intro+(await read('README.md')))
  execFileSync('zip',['-qr','-6','review.zip','Railform','-x','*/.DS_Store'],{cwd:work})
  execFileSync('unzip',['-tq',join(work,'review.zip')])
  await rename(join(work,'review.zip'),'Railform-Review.zip')
}finally{
  await rm(work,{recursive:true,force:true})
}
