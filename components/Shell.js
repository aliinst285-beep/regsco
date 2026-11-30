'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState,useEffect} from 'react';
import {nav} from '../lib/data';
const AR={Home:'الرئيسية',About:'من نحن',Products:'المنتجات',Projects:'المشاريع',Certificates:'الشهادات',Downloads:'التحميلات',Contact:'اتصل بنا'};
export function Header(){const p=usePathname();const [ar,setAr]=useState(false);useEffect(()=>{document.documentElement.dir=ar?'rtl':'ltr';document.documentElement.lang=ar?'ar':'en'},[ar]);return(<header className="hdr"><Link href="/" className="logo"><b className="lg"><i>R</i>EGSCO</b><small>All Supplies - One Place</small></Link><nav>{nav.map(([h,t])=><Link key={h} href={h} className={p===h?'on':''}>{ar?AR[t]:t}</Link>)}</nav><button className="ar" onClick={()=>setAr(!ar)}>{ar?'English':'عربي'}</button><Link href="/contact" className="btn quote">{ar?'اطلب عرض سعر':'Request a quote'}</Link></header>)}
export function Footer(){return(<footer><div><b>REGSCO</b><p>All supplies - one place. Earthing, lightning protection and HV/MV substation fittings since 1998.</p></div><div><h4>Head office</h4><p>15 Bustan Al-Dekka St., Al-Imad 1 Tower<br/>Downtown, Cairo, Egypt</p></div><div><h4>Factory</h4><p>10th of Ramadan City<br/>Sharqia, Egypt</p></div><div><h4>Contact</h4><p>(+2) 25 90 47 24<br/>0101 388 4287<br/>info@regsco.com</p></div><p className="copy">© 2026 REGSCO. All rights reserved.</p></footer>)}
