import React from 'react'
import { FileText, FolderOpen, Video, ArrowRight, Activity, Database, Wallet, Terminal } from 'lucide-react'

export const previews:Record<string,{file:string;alt:string}[]> = {
  fieldwork:[{file:'fieldwork.jpg',alt:'Fieldwork homepage and interactive first exercise'},{file:'fieldwork-paths.jpg',alt:'Fieldwork engineering career path explorer'},{file:'fieldwork-curriculum.jpg',alt:'Fieldwork role curriculum'}],
  'studio-akasa':[{file:'akasa.webp',alt:'Studio Akása desktop courtyard house experience'},{file:'akasa-live.jpg',alt:'Live Studio Akása website with 3D courtyard study'}],
  splitpay:[{file:'splitpay.jpg',alt:'SplitPay public phone sign-in screen'}],
  'mission-control':[{file:'mission.jpg',alt:'Mission Control AI engineering sprint dashboard'}],
  'smart-mcb-tester':[{file:'mcb.jpg',alt:'Smart MCB Tester live simulated bench dashboard'}],
  'as-metal-fabricators':[{file:'metals-live.jpg',alt:'A.S. Metal Fabricators live design catalogue homepage'},{file:'metals.png',alt:'A.S. Metal Fabricators desktop design system'}],
  expandr:[{file:'expandr.jpg',alt:'ExpandR public technology studio homepage'}],
  hospital:[{file:'hospital.jpg',alt:'Dr. Surjit Hospital public demo homepage'}],
  'hospital-alt':[{file:'hospital-alt.jpg',alt:'Alternate hospital demo homepage'}],
}

const workflows = {
  'content-engine': { label:'Workflow illustration', nodes:[['Research',FolderOpen],['Review brief',FileText],['Video export',Video]] },
  'f1-analytics': {label:'Telemetry pipeline', nodes:[['FastF1 data',Activity],['FastAPI & Redis',Database],['Compare laps',Activity]]},
  'dynamic-pricing': {label:'Contract experiment',nodes:[['Buy or sell',Wallet],['Update volume',Database],['Recalculate price',Terminal]]},
} as const

export function ProjectVisual({slug}:{slug:string}){
  const photo=previews[slug]?.[0]
  if(photo)return <div className={'visual-photo '+slug}><img src={'./assets/'+photo.file} alt={photo.alt} loading={slug==='fieldwork'||slug==='studio-akasa'?'eager':'lazy'}/></div>
  const flow=workflows[slug as keyof typeof workflows]
  if(!flow)return null
  return <div className="workflow-cover" role="img" aria-label={flow.label+': '+flow.nodes.map(([name])=>name).join(', then ')}>
    <div className="workflow-nodes" aria-hidden="true">
      {flow.nodes.map(([name,Icon],index)=><React.Fragment key={name}>
        {index>0&&<ArrowRight className="workflow-arrow" size={15}/>}
        <div className="workflow-node"><Icon size={24} strokeWidth={1.5}/><span>{name}</span></div>
      </React.Fragment>)}
    </div>
    <span className="workflow-caption">{flow.label}{slug==='content-engine'?' · Live preview unavailable':''}</span>
  </div>
}
