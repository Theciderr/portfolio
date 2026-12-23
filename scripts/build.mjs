import {build} from 'esbuild'
import {mkdir,copyFile,readFile,writeFile,readdir} from 'node:fs/promises'
import {createElement} from 'react'
import {renderToString} from 'react-dom/server'
await mkdir('dist/assets',{recursive:true})
await mkdir('.generated',{recursive:true})
const options={bundle:true,define:{'process.env.NODE_ENV':'"production"'},loader:{'.woff2':'dataurl'},target:'es2020',logLevel:'warning'}
await build({...options,entryPoints:['src/App.tsx'],outfile:'.generated/server.mjs',format:'esm',platform:'node',packages:'external'})
await build({...options,entryPoints:['src/projects.ts'],outfile:'.generated/projects.mjs',format:'esm',platform:'node'})
const {App}=await import('../.generated/server.mjs')
const {projects}=await import('../.generated/projects.mjs')
await writeFile('repositories.json',JSON.stringify(Object.fromEntries(projects.map(p=>[p.slug,new URL(p.repo).pathname.slice(1)])),null,2))
const licenses=await Promise.all(['react','react-dom','scheduler','lucide-react'].map(async name=>name+'\n'+await readFile('node_modules/'+name+'/LICENSE','utf8')))
await writeFile('dist/THIRD-PARTY.txt',licenses.join('\n\n'))
const page=renderToString(createElement(App))
await build({...options,entryPoints:['src/main.tsx'],outfile:'dist/assets/app.js',format:'iife',minify:true,legalComments:'inline'})
const template=await readFile('src/shell.html','utf8')
const html=template.replace('<!--app-->',()=>page)
await writeFile('dist/index.html',html)
for(const file of ['resume.html','resume.css',...(await readdir('assets')).filter(name=>/\.(jpg|webp|png)$/i.test(name)).map(name=>'assets/'+name),'assets/manrope-OFL.txt','assets/manrope.woff2']){
  await copyFile(file,'dist/'+file)
}
// An offline preview also works by double-clicking the original entry point.
for(const file of ['assets/app.js','assets/app.css','index.html'])await copyFile('dist/'+file,file)
console.log('Built dist and offline preview')

