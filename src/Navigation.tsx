import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Clock3, Moon, Sun } from 'lucide-react';
import './nav.css';
import {SearchPalette} from './SearchPalette';

export function Navigation() {
  const [time, setTime] = useState('INDIA · IST');
  const [dark, setDark] = useState(false);

  useEffect(() => {
    let stored = null; try { stored=localStorage.getItem('theme') } catch {}
    const initialDark = stored === 'dark';
    setDark(initialDark);
    document.documentElement.dataset.theme = initialDark ? 'dark' : 'light';
    const updateTime = () => setTime(`${new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())} IST`);
    updateTime();
    const timer = window.setInterval(updateTime, 1000 * 30);
    return () => window.clearInterval(timer);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try { localStorage.setItem('theme', next ? 'dark' : 'light') } catch {}
  };

  return (
    <header className="site-nav">
      <div className="shell site-nav__inner">
        <div className="site-nav__identity">
          <a className="site-nav__logo" href="#top" aria-label="Tanish Yadav, back to top">TY<span aria-hidden="true" /></a>
          <span className="site-nav__clock"><Clock3 size={12} strokeWidth={1.5} aria-hidden="true" />{time}</span>
        </div>
        <nav className="site-nav__links" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#deployments">Live</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a className="site-nav__resume" href="./resume.html">Resume <ArrowUpRight size={15} aria-hidden="true" /></a>
          <SearchPalette/>
          <button className="site-nav__theme" onClick={toggleTheme} type="button" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}>
            {dark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
          </button>
        </nav>
      </div>
    </header>
  );
}


