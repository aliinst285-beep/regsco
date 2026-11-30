'use client';
import {useState} from 'react';
import Link from 'next/link';
import {products,categories} from '../../lib/data';
import Art,{kinds} from '../../components/Art';
const B=process.env.NEXT_PUBLIC_BASE||'';
const slug=c=>c.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const cat=[0,0,0,1,2,3];
export default function Products(){const [q,setQ]=useState('');const [ci,setCi]=useState(0);
const list=products.map((p,i)=>({p,i})).filter(({p,i})=>cat[i]===ci&&(p[0]+p[1]+p[2]).toLowerCase().includes(q.toLowerCase()));
return(<main><section className="phead"><p className="crumb">Home / Products</p><h1>Products</h1><p className="sub">Every product carries a REGSCO code. Quote it in your inquiry and we will reply with price, stock and technical data.</p><label className="search" onSubmit={e=>e.preventDefault()}><input placeholder="Search by product or code" value={q} onChange={e=>setQ(e.target.value)}/><button type="button">Search</button></label></section>
<section className="plist"><aside><h4>CATEGORIES</h4>{categories.map((c,i)=><a key={c} role="button" tabIndex={0} className={i===ci?'on':''} onClick={()=>setCi(i)} onKeyDown={e=>{if(e.key==='Enter')setCi(i)}}>{c}</a>)}<div className="side"><b>Need a custom clamp?</b><p>Send your BOQ and drawings - we design for 66, 220 and 500 kV.</p><Link href="/contact" className="btn dark">Send BOQ</Link></div></aside>
<div><h2>{categories[ci]}</h2><p className="sub">{ci===0?'82 designs · 66 - 500 kV · EETC approved':'Selected items shown. Ask us for the full range.'}</p><div className="grid3">{list.map(({p:[c,n,d],i})=><div className="pcard" key={c}><Art kind={kinds[i]}/><small>{c}</small><h3>{n}</h3><p>{d}</p><div className="row"><Link href={'/contact?code='+encodeURIComponent(c)} className="btn dark sm">Request quote</Link><a href={B+'/downloads/'+slug(c)+'.pdf'} target="_blank" rel="noopener" className="btn ghost sm">Data sheet (PDF)</a></div></div>)}{!list.length&&<p>No products match. <Link href="/contact" className="link">Ask us directly</Link>.</p>}</div>
<div className="note"><div><b>Full technical tables in our catalogs</b><br/>Dimensions, codes and standards for every size.</div><Link href="/downloads" className="btn dark">Download catalogs</Link></div></div></section></main>)}
