import assert from 'node:assert/strict'
import { readFile,access } from 'node:fs/promises'
import {build} from 'esbuild'
import activity from '../api/activity.js'
await build({entryPoints:['src/selection.ts'],bundle:true,format:'esm',outfile:'.generated/selection.mjs'})
const {categories,resolveHash,selectProjects,nextProject}=await import('../.generated/selection.mjs')
const html=await readFile('dist/index.html','utf8')
const list=selectProjects('All')
assert.equal(list.length,9)
assert.equal(new Set(list.map(p=>p.slug)).size,list.length)
assert.equal(list.filter(p=>p.live).length,7)
assert(html.includes('id="deployments"'))
assert(html.includes('id="featured"'))
assert.deepEqual(list.slice(0,4).map(p=>p.slug),['fieldwork','studio-akasa','content-engine','splitpay'])
for(const filename of ['fieldwork.jpg','akasa.webp','splitpay.jpg','mission.jpg','mcb.jpg','metals-live.jpg'])assert(html.includes('assets/'+filename))
for(const category of categories.slice(1)){
  const filtered=selectProjects(category)
  assert(filtered.length && filtered.every(p=>p.category===category))
}
for(const p of list){
  assert.equal(resolveHash('#project/'+p.slug),p.slug)
  assert.equal(nextProject(null,p.slug),p.slug)
  assert.equal(nextProject(p.slug,p.slug),null)
  assert.equal(new URL(p.repo).hostname,'github.com')
  assert(html.includes('id="project-'+p.slug+'"'))
  assert(html.includes(p.repo))
  if(p.live)assert(html.includes(p.live))
}
assert.equal(resolveHash('#project/invalid'),null)
for(const file of ['index.html','resume.html']){
  const contents=await readFile('dist/'+file,'utf8')
  for(const [,link] of contents.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(link.startsWith('#project/'))assert(resolveHash(link),link)
    else if(link.startsWith('#'))assert(contents.includes('id="'+link.slice(1)+'"'),link)
    else if(!link.includes(':'))await access('dist/'+link)
  }
}
const api=async(slug,method='GET')=>{
  const res={setHeader(){},end(body){this.body=JSON.parse(body)}}
  await activity({method,url:'/api/activity?slug='+slug},res)
  return res
}
const original=global.fetch
try{
  global.fetch=async()=>{throw Error('offline')}
  assert.equal((await api('constructor')).statusCode,404)
  assert.equal((await api('splitpay','POST')).statusCode,405)
  assert.equal((await api('splitpay')).statusCode,503)
  global.fetch=async url=>({ok:true,json:async()=>{
    assert.equal(url,'https://api.github.com/repos/Theciderr/splitpay')
    return {pushed_at:'2026-01-01T00:00:00Z',secret:'omit'}
  }})
  assert.deepEqual((await api('splitpay')).body,{pushedAt:'2026-01-01T00:00:00Z'})
}finally{global.fetch=original}
console.log('Passed: project selection, filters, hashes, SSR, local links and activity API fixtures.')


