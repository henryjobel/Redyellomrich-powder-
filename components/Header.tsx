"use client";
import {useState} from "react";
const nav=[["Home","/"],["Gourmet Foods","/collections/all"],["Shop","/collections/all"],["Grocery","/collections/all"],["Cooking Oil","/collections/all"],["Beverages","/collections/all"],["Pages","/collections/all"]];
import {useCart} from "./CartContext";
export default function Header({solid=false}:{solid?:boolean}){
 const[open,setOpen]=useState(false);const{count,setOpen:setCartOpen}=useCart();
 return(<header className={solid?"relative z-40 bg-[#1a120b] bg-[url('/images/spices-dark.jpg')] bg-cover bg-center pb-6":"absolute inset-x-0 top-0 z-40"}>
  <div className="flex justify-center pt-5 pb-4">
   <a href="/" className="flex items-center gap-2 drop-shadow-lg">
    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#f4a300" strokeWidth="1.4"><circle cx="12" cy="12" r="2.2" fill="#f4a300" stroke="none"/>{[0,45,90,135,180,225,270,315].map(a=>(<ellipse key={a} cx="12" cy="5.2" rx="2" ry="3.4" transform={`rotate(${a} 12 12)`}/>))}</svg>
    <span className="font-display text-5xl leading-none"><span className="text-[#e85d04]">W</span><span className="text-[#f4a300]">a</span><span className="text-white">ff</span><span className="text-[#f4a300]">y</span></span>
   </a>
  </div>
  <div className="mx-4 bg-black shadow-xl lg:mx-[10%]">
   <div className="flex h-[72px] items-center justify-between px-5 lg:px-8">
    <button className="text-white lg:hidden" onClick={()=>setOpen(!open)} aria-label="Menu"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
    <nav className="hidden items-center gap-8 lg:flex">{nav.map(([n,h],i)=>(<a key={n} href={h} className={`text-[15px] font-medium transition hover:text-brand ${i===0?"text-brand":"text-white"}`}>{n}{["Gourmet Foods","Pages"].includes(n)&&<span className="ml-1 text-[10px]">▾</span>}</a>))}</nav>
    <div className="flex items-center gap-5 text-white">
     <button aria-label="Search" className="hover:text-brand"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></button>
     <span className="hidden text-sm font-medium sm:block">USD <span className="text-[10px]">▾</span></span>
     <button onClick={()=>setCartOpen(true)} aria-label="Cart" className="relative hover:text-brand"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM3 2h3l2.6 12.6a2 2 0 0 0 2 1.4h8.9a2 2 0 0 0 2-1.6L23 6H6"/></svg>
      <span className="absolute -right-2.5 -top-2.5 grid h-[18px] w-[18px] place-items-center rounded-full border border-white bg-black text-[10px]">{count}</span></button>
     <a href="#" aria-label="Account" className="hover:text-brand"><svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5z"/></svg></a>
    </div>
   </div>
   {open&&<nav className="border-t border-white/10 px-6 py-3 lg:hidden">{nav.map(([n,h])=>(<a key={n} href={h} onClick={()=>setOpen(false)} className="block border-b border-white/10 py-3 text-white last:border-0">{n}</a>))}</nav>}
  </div>
 </header>);
}
