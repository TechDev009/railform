import {engineering} from './scripts/engineering.mjs'
import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
const font=path=>'data:font/woff2;base64,'+readFileSync('node_modules/@fontsource'+path+'.woff2').toString('base64')
const css=(readFileSync('src/style.css','utf8')+readFileSync('src/study.css','utf8'))
.replace('MANROPE',font('-variable/manrope/files/manrope-latin-wght-normal'))
.replace('MONOFONT',font('/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal'))
.replace('DEVFONT',font('/noto-sans-devanagari/files/noto-sans-devanagari-devanagari-700-normal'))
const app=await build({entryPoints:['src/app.js'],bundle:true,loader:{'.png':'dataurl'},minify:true,write:false,format:'iife'})
const output=readFileSync('src/layout.html','utf8').replace('SUMMERSTUDY',()=>readFileSync('src/summer.html','utf8')).replace('FLOWSTUDY',()=>readFileSync('src/flow-study.html','utf8')).replace('STYLE',()=>css).replace('APP',()=>app.outputFiles[0].text)
writeFileSync('Studio.html',output)
const homeFonts='@font-face{font-family:Manrope;src:url(data:font/woff2;base64,'+readFileSync('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2').toString('base64')+') format(woff2);font-weight:400 800;font-display:swap}@font-face{font-family:DM Mono;src:url(data:font/woff2;base64,'+readFileSync('node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2').toString('base64')+') format(woff2);font-weight:400 500;font-display:swap}'
for(const [page,source,styles] of [
  ['Showroom','showroom',css.split('*{box-sizing')[0]],
  ['index','home',homeFonts+readFileSync('src/home.css','utf8')]
]){
  const script=await build({entryPoints:['src/'+source+'.js'],bundle:true,minify:true,write:false,format:'iife'})
  const template=readFileSync('src/'+source+'.html','utf8')
  writeFileSync(page+'.html',template.replace('PAGE_STYLE',()=>styles).replace('PAGE_SCRIPT',()=>script.outputFiles[0].text))
}
writeFileSync('Walkthrough.html',output.replace('<body>','<body data-passenger>'))
writeFileSync('Airflow.html',output.replace('<body>','<body data-air>'))
writeFileSync('Window.html',output.replace('<body>','<body data-passenger data-seat>'))
writeFileSync('Ventilation.html',output.replace('<body>','<body data-air data-study>'))
writeFileSync('Sleepers.html',output.replace('<body>','<body data-sleep data-passenger>'))
writeFileSync('Tara.html',output.replace('<body>','<body data-sleep data-class="SL" data-passenger>'))
writeFileSync('Summer.html',output.replace('<body>','<body data-air data-summer>'))
for(const [code,name] of [['1A','Kesar'],['2A','Raat'],['3A','Nila']]){
  writeFileSync(name+'.html',output.replace('<body>','<body data-sleep data-class="'+code+'" data-passenger>'))
}
writeFileSync('Neel.html',output.replace('<body>','<body data-passenger data-class="CC">'))
const section=await build({entryPoints:['src/section.js'],bundle:true,minify:true,write:false,format:'iife'})
writeFileSync('Conversion.html',readFileSync('src/section.html','utf8').replace('SECTION_SCRIPT',()=>section.outputFiles[0].text))

engineering(homeFonts)
