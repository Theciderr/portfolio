type Point = [number, number, number]
const {sin,cos,hypot, PI}=Math
const steps=144, sides=32
const path=(t:number):Point=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)]
function unit([a,b,c]:Point):Point {
  const length=hypot(a,b,c)
  return [a/length,b/length,c/length]
}
function cross([a,b,c]:Point,[x,y,z]:Point):Point {
  return [b*z-c*y,c*x-a*z,a*y-b*x]
}
// An orthonormal frame around the trefoil centerline keeps each section circular.
const rings=Array.from({length:steps},(_,i)=>{
  const t=2*PI*i/steps,p=path(t)
  const tangent=unit([cos(t)+4*cos(2*t),-sin(t)+4*sin(2*t),-3*cos(3*t)])
  const u=unit(cross(tangent,[0,0,1])),v=cross(tangent,u)
  return Array.from({length:sides},(_,j)=>{
    const a=2*PI*j/sides
    const n=u.map((k,d)=>k*cos(a)+v[d]*sin(a)) as Point
    return {p:p.map((k,d)=>k+.72*n[d]) as Point,n}
  })
})
export function mesh(yaw:number,pitch:number){
  const a=cos(yaw),b=sin(yaw),c=cos(pitch),d=sin(pitch)
  const spin= -.38, e=cos(spin), f=sin(spin)
  function project([x,y,z]:Point):Point{
    const X=a*x+b*z,Z=a*z-b*x,Y=c*y-d*Z
    return [X*e-Y*f,X*f+Y*e,d*y+c*Z]
  }
  const grid=rings.map(row=>row.map(({p,n})=>{
    const [x,y,z]=project(p)
    return {x:400+103*x,y:390+103*y,z,n:project(n)}
  }))
  const faces=[]
  for(let i=0;i<steps;i++)for(let j=0;j<sides;j++){
    const k=(i+1)%steps,l=(j+1)%sides
    const pts=[grid[i][j],grid[k][j],grid[k][l],grid[i][l]]
    if(pts.every(p=>p.n[2]<0))continue
    const z=pts.reduce((s,p)=>s+p.z,0)/4
    const light=pts.reduce((s,p)=>s+(-p.n[0]*.35-p.n[1]*.6+p.n[2]*.62),0)/4
    const shade=Math.round(Math.max(0,Math.min(1,light*.84+.24))*100)
    faces.push({pts,z,color:'rgb('+Math.min(255,151+shade*1.6)+','+(31+shade*.67)+','+(3+shade*.19)+')'})
  }
  return faces.sort((a,b)=>a.z-b.z)
}
