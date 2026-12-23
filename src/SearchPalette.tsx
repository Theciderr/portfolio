import React,{useEffect,useRef,useState} from 'react'
import {Search,ArrowUpRight,X} from 'lucide-react'
import {projects} from './projects'

const options=[{name:'Home',hint:'Page',href:'#top'},{name:'Selected work',hint:'Page',href:'#featured'},{name:'All projects',hint:'Page',href:'#work'},...projects.map(p=>({name:p.name,hint:p.category+' · '+p.stack.join(' '),href:'#project/'+p.slug})),{name:'Live deployments',hint:'Page',href:'#deployments'},{name:'About',hint:'Page',href:'#about'},{name:'Contact',hint:'Page',href:'#contact'},{name:'Résumé',hint:'Document',href:'./resume.html'},{name:'GitHub',hint:'Social',href:'https://github.com/Theciderr'}]
export function SearchPalette(){
  const modal=useRef<HTMLDialogElement>(null)
  const input=useRef<HTMLInputElement>(null)
  const trigger=useRef<HTMLButtonElement>(null)
  const [query,setQuery]=useState('')
  const [index,setIndex]=useState(0)
  const results=options.filter(item=>(item.name+' '+item.hint).toLowerCase().includes(query.toLowerCase()))
  const open=()=>{setQuery('');setIndex(0);modal.current?.showModal();input.current?.focus()}
  useEffect(()=>{const listener=(e:KeyboardEvent)=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(modal.current?.open)modal.current.close();else open()}};window.addEventListener('keydown',listener);return()=>window.removeEventListener('keydown',listener)},[])
  const navigate=(href:string)=>{modal.current?.close();location.href=href}
  return <><button ref={trigger} className="search-trigger" onClick={open} aria-label="Search portfolio"><Search size={17}/><kbd>Ctrl K</kbd></button><dialog className="search-dialog" ref={modal} aria-label="Search portfolio" onClose={()=>trigger.current?.focus()}>
    <div className="search-input"><Search size={19}/><input ref={input} aria-label="Search projects and pages" placeholder="Search projects or technologies…" value={query} onChange={e=>{setQuery(e.target.value);setIndex(0)}} onKeyDown={e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();setIndex(i=>Math.max(0,Math.min(results.length-1,i+(e.key==='ArrowDown'?1:-1))))}if(e.key==='Enter'&&results[index])navigate(results[index].href)}}/><button aria-label="Close search" onClick={()=>modal.current?.close()}><X size={19}/></button></div>
    <ul className="search-results">{results.map((r,i)=><li key={r.href}><a className={i===index?'selected':''} href={r.href} onClick={()=>modal.current?.close()}><span>{r.name}<small>{r.hint}</small></span><ArrowUpRight size={15}/></a></li>)}{!results.length&&<li className="search-empty">No matching projects or pages.</li>}</ul>
    <div className="search-help">↑ ↓ Navigate · Enter Open · Esc Close</div>
  </dialog></>
}
