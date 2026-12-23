import React, {useEffect, useRef, useState} from 'react'
import { RotateCcw, MoveHorizontal } from 'lucide-react'
import {mesh} from './geometry'

export function Sculpture() {
  const surface=useRef<HTMLCanvasElement>(null)
  const drag=useRef<{x:number,y:number,start:number,tilt:number}|null>(null)
  const [angle,setAngle]=useState(0)
  const [pitch,setPitch]=useState(0)
  useEffect(()=>{
    const node=surface.current, ctx=node?.getContext('2d')
    if(!node || !ctx)return
    const id=requestAnimationFrame(()=>{
      const size=Math.min(1200,Math.ceil(node.clientWidth*Math.max(2,devicePixelRatio)))
      node.width=node.height=size
      ctx.scale(size/800,size/800)
      ctx.strokeStyle='#24150d'
      ctx.lineWidth=1.5
      ctx.lineJoin='round'
      for(const {pts,color} of mesh(.21+angle*Math.PI/180,-.24+pitch)){
        ctx.beginPath()
        for(const p of pts)ctx.lineTo(p.x,p.y)
        ctx.closePath()
        ctx.fillStyle=color
        ctx.fill()
        ctx.stroke()
      }
      node.style.opacity='1'
    })
    return ()=>cancelAnimationFrame(id)
  },[angle,pitch])
  return <div className="sculpture">
    <div className="model">
      <img src="./assets/knot.png" width="440" height="440" alt="" />
      <canvas ref={surface} width="800" height="800" aria-hidden="true"
        onPointerDown={event=>{
          event.currentTarget.setPointerCapture(event.pointerId)
          drag.current={x:event.clientX,y:event.clientY,start:angle,tilt:pitch}
        }}
        onLostPointerCapture={()=>{drag.current=null}}
        onPointerMove={event=>{
          const from=drag.current
          if(!from)return
          setAngle((Math.round(from.start+(event.clientX-from.x)*.8)%360+360)%360)
          setPitch(Math.max(-1.3,Math.min(1.3,from.tilt+(event.clientY-from.y)*.007)))
        }}/>
    </div>
    <div className="rotation">
      <label><MoveHorizontal size={16} aria-hidden="true"/> Rotate
      <input aria-label="Rotate 3D knot" type="range" min="0" max="359" value={angle} aria-valuetext={angle+' degrees'} onChange={e=>setAngle(Number(e.target.value))} /></label>
      <button aria-label="Reset rotation" onClick={()=>{setAngle(0);setPitch(0)}}><RotateCcw size={15}/></button>
    </div>
  </div>
}
