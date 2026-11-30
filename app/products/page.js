'use client';
import {useState} from 'react';
import Link from 'next/link';
import {products,categories} from '../../lib/data';
export default function Products(){const [q,setQ]=useState('');const list=products.filter(p=>(p[0]+p[1]+p[2]).toLowerCase().includes(q.toLowerCase()));
return(<main><section className="phead"><p className="crumb">Home / Products</p><h1>Products</h1><p className="sub">Every product carries a REGSCO code. Quote it in your inquiry and we will reply with price, stock and technical data.</p><label className="search"><input placeholder="Search by product or code" value={q} onChange={e=>setQ(e.target.value)}/><button>Search</button></label></section>
<section className="plist"><aside><h4>CATEGORIES</h4>{categories.map((c,i)=><a key={c} className={i===0?'on':''}>{c}</a>)}<div className="side"><b>Need a custom clamp?</b><p>Send your BOQ and drawings - we design for 66, 220 and 500 kV.</p><Link href="/contact" className="btn dark">Send BOQ</Link></div></aside>
<div><h2>HV/MV fittings &amp; clamps</h2><p className="sub">82 designs · 66 - 500 kV · EETC approved</p><div className="grid3">{list.map(([c,n,d])=><div className="pcard" key={c}><div className="ph"/><small>{c}</small><h3>{n}</h3><p>{d}</p><div className="row"><Link href="/contact" className="btn dark sm">Request quote</Link><Link href="/downloads" className="btn ghost sm">Data sheet</Link></div></div>)}{!list.length&&<p>No products match.</p>}</div>
<div className="note"><div><b>Full technical tables in our catalogs</b><br/>Dimensions, codes and standards for every size.</div><Link href="/downloads" className="btn dark">Download catalogs</Link></div></div></section></main>)}
