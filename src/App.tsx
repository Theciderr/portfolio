import React from 'react'
import {ArrowUpRight, ArrowDown, Github, Linkedin, ArrowUp} from './Icons'
import {Navigation} from './Navigation'
import {Featured} from './Featured'
import {Deployments} from './Deployments'
import {Work} from './Work'
import './base.css'

const github='https://github.com/Theciderr'
const linkedin='https://www.linkedin.com/in/tanish-yadav-27527b201/'
const email='tanishydv4002@gmail.com'

export function App(){
  return <div id="top">
    <a className="skip" href="#work">Skip to projects</a>
    <Navigation/>
    <main>
      <section className="intro shell" aria-labelledby="name">
        <div className="statement">
          <h1 id="name">Tanish Yadav<span>.</span></h1>
          <p>Full-stack developer based in India. Building web applications and practical AI workflows with <span className="tech-badge">React</span> <span className="tech-badge">TypeScript</span> and <span className="tech-badge">Python</span>.</p>
          <div className="hero-links">
            <a href="#featured">View work <ArrowDown size={16}/></a>
            <a className="resume-link" href="./resume.html">Résumé <ArrowUpRight size={16}/></a>
            <a href={github} aria-label="GitHub"><Github/></a>
            <a href={linkedin} aria-label="LinkedIn"><Linkedin/></a>
          </div>
        </div>
      </section>
      <Featured/>
      <Work/>
      <Deployments/>
      <section className="shell profile" id="about">
        <h2>About</h2>
        <div>
          <p>I’m a computer science student at Chandigarh University. I like working on the parts of a product where an interface meets a complicated system.</p>
          <p>For SplitPay, that meant keeping track of a shared bill when someone leaves the app to pay. For F1 Analytics, it meant making it easy to compare two drivers’ laps.</p>
          <dl><dt>Development</dt><dd>TypeScript, React, React Native, Next.js</dd>
          <dt>Backend</dt><dd>Node.js, Python, PostgreSQL, Redis, Docker</dd>
          <dt>Community</dt><dd>Lead member, Google Developer Student Clubs at Chandigarh University</dd>
          <dt>Hackathons</dt><dd>Smart India Hackathon 2025 finalist</dd></dl>
          <a href="./resume.html">View résumé <ArrowUpRight size={18}/></a>
        </div>
      </section>
    </main>
    <footer id="contact"><div className="shell">
      <h2>Get in touch</h2>
      <a className="mail" href={'mailto:'+email}>{email} <ArrowUpRight/></a>
      <div className="foot"><a href={github}>GitHub ↗</a><a href={linkedin}>LinkedIn ↗</a><a href="#top">Back to top <ArrowUp size={16}/></a></div>
    </div></footer>
  </div>
}

