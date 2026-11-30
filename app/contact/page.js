'use client';
import {useState,useEffect} from 'react';
const TO='info@regsco.com';
export default function C(){const [f,setF]=useState({name:'',email:'',company:'',codes:'',msg:''});const [copied,setCopied]=useState(false);
useEffect(()=>{const c=new URLSearchParams(window.location.search).get('code');if(c)setF(x=>({...x,codes:c}))},[]);
const set=k=>e=>setF({...f,[k]:e.target.value});
const text=()=>`Hello REGSCO,\n\nPlease send a quotation.\n\nName: ${f.name}\nEmail: ${f.email}\nCompany: ${f.company}\nProduct codes: ${f.codes}\n\n${f.msg}\n`;
const mail=e=>{e.preventDefault();window.location.href='mailto:'+TO+'?subject='+encodeURIComponent('Quotation request'+(f.codes?' - '+f.codes:''))+'&body='+encodeURIComponent(text())};
const copy=async()=>{try{await navigator.clipboard.writeText(text());setCopied(true);setTimeout(()=>setCopied(false),2500)}catch{}};
return(<main><section className="phead"><p className="crumb">Home / Contact</p><h1>Request a quote</h1><p className="sub">Send your product codes or BOQ and we will reply with price, stock and technical data.</p></section>
<section className="sec cgrid"><form className="form" onSubmit={mail}><input required placeholder="Name" value={f.name} onChange={set('name')}/><input required type="email" placeholder="Email" value={f.email} onChange={set('email')}/><input placeholder="Company" value={f.company} onChange={set('company')}/><input placeholder="Product codes" value={f.codes} onChange={set('codes')}/><textarea placeholder="Message / BOQ" rows={5} value={f.msg} onChange={set('msg')}/><button className="btn dark">Open in my email app</button><button type="button" className="btn ghost" onClick={copy}>{copied?'Copied ✓':'Copy request text'}</button><p className="hint">This site has no server. The button opens your own email app with the request written for {TO}. Nothing is sent until you press Send there.</p></form>
<div className="card cinfo"><h3>Contact us directly</h3><p><b>Email</b><br/><a className="link" href={'mailto:'+TO}>{TO}</a></p><p><b>Phone</b><br/><a className="link" href="tel:+20225904724">(+2) 25 90 47 24</a><br/><a className="link" href="tel:+201013884287">0101 388 4287</a></p><p><b>Head office</b><br/>15 Bustan Al-Dekka St., Al-Imad 1 Tower, Downtown, Cairo</p></div></section></main>)}
