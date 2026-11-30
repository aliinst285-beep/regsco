'use client';
import {useState} from 'react';
export default function C(){const [s,setS]=useState(false);return(<main><section className="phead"><p className="crumb">Home / Contact</p><h1>Request a quote</h1><p className="sub">Send your product codes or BOQ and we will reply with price, stock and technical data.</p>
{s?<p className="ok">Thanks, we will reply shortly.</p>:<form className="form" onSubmit={e=>{e.preventDefault();setS(true)}}><input required placeholder="Name"/><input required type="email" placeholder="Email"/><input placeholder="Product codes"/><textarea placeholder="Message / BOQ" rows={5}/><button className="btn dark">Send request</button></form>}</section></main>)}
