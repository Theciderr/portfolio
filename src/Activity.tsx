import React,{useState,useEffect} from 'react'
import type {Project} from './projects'
import {ProjectVisual} from './ProjectVisual'

export function Activity({project}:{project:Project}){
  const [updated,setUpdated]=useState('')
  useEffect(()=>{
    if(location.protocol==='file:')return
    const controller=new AbortController()
    fetch('/api/activity?slug='+encodeURIComponent(project.slug),{signal:controller.signal})
      .then(r=>r.ok?r.json():null).then(data=>{
        if(data?.pushedAt)setUpdated(new Intl.DateTimeFormat('en-GB',{dateStyle:'medium'}).format(new Date(data.pushedAt)))
      }).catch(()=>{}) // The static project information stays available offline.
    return ()=>controller.abort()
  },[project.slug])
  return <aside className="evidence">
    <div className="detail-visual"><ProjectVisual slug={project.slug}/></div>
    <span>Repository</span><a href={project.repo}>{project.repo.replace('https://github.com/','')} ↗</a>
    {updated&&<span>Last push · {updated}</span>}
    <a href={project.repo+'/commits'} target="_blank" rel="noreferrer">Commit history ↗</a>
  </aside>
}
