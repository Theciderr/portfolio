import React from 'react'
import { ArrowUpRight } from 'lucide-react'

// Production aliases checked against the connected Vercel account on 2026-12-23.
// READY describes build status, not anonymous visitor access.
export const deployments = [
  ['Fieldwork', 'get-a-tech-job.vercel.app'],
  ['Studio Akása', 'akasa-demo-wheat.vercel.app'],
  ['Content Engine', 'content-engine-three-drab.vercel.app'],
  ['SplitPay', 'splitpay-mobile-app-eight.vercel.app'],
  ['Mission Control', 'ai-engineer-roadmap-gilt-six.vercel.app'],
  ['Smart MCB Tester', 'mcb-tester-sih.vercel.app'],
  ['A.S. Metal Fabricators', 'as-metals-demo-ry78.vercel.app'],
  ['Expandr', 'www.expandr.in'],
  ['Dr. Surjit Hospital demo', 'drsurjithospdemo.vercel.app'],
  ['Dr. Surjit Hospital (alternate)', 'surjit-hospital-demo-site.vercel.app'],
] as const

export function Deployments(){
  return <section id="deployments" className="shell deployment-section" aria-labelledby="deployment-title">
    <div className="section-heading"><h2 id="deployment-title">Live projects</h2><span>Hosted on Vercel</span></div>
    <ul className="deployment-list">
      {deployments.map(([name,host])=><li key={host}>
        <a href={'https://'+host} target="_blank" rel="noreferrer">
          <span className="deployment-name">{name}{host==="content-engine-three-drab.vercel.app"&&<small> · Temporarily unavailable</small>}{host==="splitpay-mobile-app-eight.vercel.app"&&<small> · Sign-in required</small>}</span><span className="deployment-host">{host}</span><ArrowUpRight size={17} aria-hidden="true"/>
        </a>
      </li>)}
    </ul>
    <div className="deployment-visuals">{[["Expandr","expandr.jpg","www.expandr.in"],["Dr. Surjit Hospital demo","hospital.jpg","drsurjithospdemo.vercel.app"]].map(([name,file,host])=><a key={host} href={"https://"+host} target="_blank" rel="noreferrer"><img src={"./assets/"+file} alt={name+" live website screenshot"} loading="lazy"/><span>{name} <ArrowUpRight size={14}/></span></a>)}</div>
    <p className="deployment-note">Checked 23 Dec 2026: Content Engine returned HTTP 500; SplitPay requires OTP sign-in.</p>
  </section>
}


