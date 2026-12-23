import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Minus, Plus } from 'lucide-react';
import { projects } from './projects';
import { Activity } from './Activity';
import './work.css';

import {categories, resolveHash, selectProjects, nextProject} from './selection'
export function Work() {
  const [category, setCategory] = useState<string>('All');
  const [expanded, setExpanded] = useState<string | null>(null);
  useEffect(() => {
    const sync = () => {
      const slug = resolveHash(window.location.hash);
      setExpanded(slug);
      if (slug) {
        setCategory('All');
        window.requestAnimationFrame(() => document.getElementById(`project-${slug}`)?.scrollIntoView({ block: 'start' }));
      }
    };
    window.addEventListener('hashchange', sync);
    if (resolveHash(window.location.hash)) sync();
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  function toggle(slug: string) {
    const next = nextProject(expanded,slug);
    setExpanded(next);
    try {history.replaceState(null,'',next ? '#project/'+next : '#work')} catch {}
  }
  const visible = selectProjects(category);
  return <section id="work" className="shell work-section" aria-labelledby="work-title">
    <div className="work-heading">
      <h2 id="work-title">All projects</h2>
      <div className="work-filters" role="group" aria-label="Filter projects">
        {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => {setCategory(item); if(expanded) toggle(expanded)}}>{item}</button>)}
      </div>
    </div>
    <div className="project-list">
      {visible.map(project => {
        const open = expanded === project.slug;
        return <article className={`project-row${open ? ' is-open' : ''}`} id={`project-${project.slug}`} key={project.slug}>
          <div className="project-line">
            <button type="button" className="project-trigger" aria-expanded={open} aria-controls={`details-${project.slug}`} onClick={() => toggle(project.slug)}><span className="project-name">{project.name}</span><span className="row-summary">{project.summary}</span><span className="project-mobile-category">{project.category}</span></button>
            <p className="project-tech">{project.stack.slice(0, 3).join(' / ')}</p>
            <div className="project-actions">
              <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.name} source on GitHub`} title="View source"><Github size={17}/></a>
              {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live demo`} title="Open live demo"><ArrowUpRight size={19}/></a>}
              <button type="button" className="project-expand" aria-expanded={open} aria-controls={`details-${project.slug}`} aria-label={`${open ? 'Collapse' : 'Expand'} ${project.name}`} onClick={() => toggle(project.slug)}>{open ? <Minus size={22}/> : <Plus size={22}/>}</button>
            </div>
          </div>
          <div id={`details-${project.slug}`} hidden={!open} className="project-details">
            <div className="project-overview"><div><span className="project-eyebrow">{project.category} / {project.status}</span><p>{project.detail}</p><div className="project-stack">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div><div className="project-links"><a href={project.repo} target="_blank" rel="noreferrer">View source <Github size={15}/></a>{project.live && <a href={project.live} target="_blank" rel="noreferrer">Launch demo <ArrowUpRight size={16}/></a>}</div></div>{open && <Activity project={project}/>}</div>
          </div>
        </article>;
      })}
    </div>
    <div className="work-footer"><span aria-live="polite">{visible.length} {visible.length===1?"project":"projects"} / {category === 'All' ? 'all disciplines' : category.toLowerCase()}</span><a href="https://github.com/Theciderr?tab=repositories">All repositories &nearr;</a></div>
  </section>;
}
