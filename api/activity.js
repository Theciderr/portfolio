import repos from '../repositories.json' with {type:'json'}

export default async function activity(req,res){
  const send=(status,value)=>{
    res.statusCode=status
    res.setHeader('Content-Type','application/json')
    res.end(JSON.stringify(value))
  }
  if(req.method!=='GET')return send(405,{error:'GET required'})
  const slug=new URL(req.url,'http://localhost').searchParams.get('slug')
  if(!Object.hasOwn(repos,slug))return send(404,{error:'Unknown project'})
  try{
    const result=await fetch('https://api.github.com/repos/'+repos[slug],{
      headers:{Accept:'application/vnd.github+json','User-Agent':'Tanish-portfolio'},
      signal:AbortSignal.timeout(3500)
    })
    if(!result.ok)return send(503,{error:'Repository unavailable'})
    const {pushed_at}=await result.json()
    res.setHeader('Cache-Control','public, max-age=300, s-maxage=3600, stale-while-revalidate=86400')
    send(200,{pushedAt:pushed_at})
  }catch{send(503,{error:'Repository unavailable'})}
}
