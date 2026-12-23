import { projects } from './projects'
export const categories=['All','Full-stack','AI','Web','Systems'] as const
export function resolveHash(hash:string){
  if(!hash.startsWith('#project/'))return null
  const slug=hash.slice(9)
  return projects.some(item=>item.slug===slug)?slug:null
}
export function selectProjects(category:string){
  return projects.filter(p=>category==='All'||p.category===category)
}
export function nextProject(open:string|null,slug:string){
  return open===slug?null:slug
}
