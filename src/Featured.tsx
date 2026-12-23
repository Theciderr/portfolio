import React,{useRef,useState} from 'react'
import {ArrowUpRight, ArrowLeft, ArrowRight, Github, Maximize2, X} from 'lucide-react'
import {projects} from './projects'
import {ProjectVisual,previews} from './ProjectVisual'

const featured=['fieldwork','studio-akasa','content-engine','splitpay','smart-mcb-tester','mission-control','as-metal-fabricators']

export function Featured(){
  const dialog=useRef<HTMLDialogElement>(null)
  const [gallery,setGallery]=useState({slug:'fieldwork',index:0})
  const images=previews[gallery.slug]??[]
  const active=images[gallery.index]
  const move=(step:number)=>setGallery(g=>({...g,index:(g.index+step+images.length)%images.length}))
  return <section className="shell featured-section" id="featured" aria-labelledby="featured-title">
    <div className="section-heading">
      <h2 id="featured-title">Selected work</h2>
      <a href="#work">All projects <ArrowUpRight size={15}/></a>
    </div>
    <div className="featured-grid">
      {featured.map(slug=>{
        const project=projects.find(p=>p.slug===slug)!
        return <article className="feature" key={slug}>
          {previews[slug]?<button className="feature-image" aria-label={'View '+project.name+' screenshots'} onClick={()=>{setGallery({slug,index:0});dialog.current?.showModal()}}><ProjectVisual slug={slug}/><span className="zoom-icon"><Maximize2 size={15}/></span></button>:<a className="feature-image" href={'#project/'+slug}><ProjectVisual slug={slug}/></a>}
          <div className="feature-title"><h3><a href={'#project/'+slug}>{project.name}</a></h3><div className="feature-links">
            <a href={project.repo} aria-label={project.name+' GitHub repository'} target="_blank" rel="noreferrer"><Github size={17}/></a>
            {project.live&&<a href={project.live} aria-label={project.name+' live demo'} target="_blank" rel="noreferrer"><ArrowUpRight size={19}/></a>}
          </div></div>
          <p>{project.summary}</p>
          <span className="feature-stack">{project.stack.slice(0,3).join(' · ')}</span>
          {slug==='splitpay'&&<span className="preview-status">OTP sign-in required</span>}
          {slug==='content-engine'&&<span className="preview-status">Deployment returned HTTP 500</span>}
        </article>
      })}
    </div>
    <dialog ref={dialog} className="gallery-dialog" aria-label="Project screenshots" onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}} onKeyDown={e=>{if(images.length>1&&e.key==='ArrowRight')move(1);if(images.length>1&&e.key==='ArrowLeft')move(-1)}}>
      <div className="gallery-head"><strong>{projects.find(p=>p.slug===gallery.slug)?.name}</strong><button aria-label="Close gallery" onClick={()=>dialog.current?.close()}><X size={22}/></button></div>
      {active&&<img src={'./assets/'+active.file} alt={active.alt}/>}
      <div className="gallery-controls">{images.length>1&&<button onClick={()=>move(-1)} aria-label="Previous screenshot"><ArrowLeft size={20}/></button>}<span>{gallery.index+1} / {images.length} · {active?.alt}</span>{images.length>1&&<button onClick={()=>move(1)} aria-label="Next screenshot"><ArrowRight size={20}/></button>}</div>
    </dialog>
  </section>
}
