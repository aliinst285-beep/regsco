'use client';
import {useState} from 'react';
import {projects} from '../../lib/data';
const groups=['All',...new Set(projects.map(p=>p[1]))];
export default function P(){const [g,setG]=useState('All');return(<main><section className="phead"><p className="crumb">Home / Projects</p><h1>Projects</h1><p className="sub">Selected substations, power plants, transmission lines and infrastructure we have supplied.</p><div className="chips">{groups.map(x=><button key={x} className={'chip'+(x===g?' on':'')} onClick={()=>setG(x)}>{x}</button>)}</div></section><section className="sec"><div className="grid3">{projects.filter(p=>g==='All'||p[1]===g).map(([t,c])=><div className="proj" key={t}><small>{c}</small><h3>{t}</h3></div>)}</div></section></main>)}
