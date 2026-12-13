"use client";
import {useState} from "react";
const nav=[["Home","#"],["Gourmet Foods","#products"],["Shop","#products"],["Grocery","#collections"],["Pages","#blog"]];
export default function Header({cartCount}:{cartCount:number}){
 const[open,setOpen]=useState(false);const[search,setSearch]=useState(false);
 return(<header className="sticky top-0 z-50 shadow-sm">
  <div className="bg-brand text-white text-xs"><div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-2 sm:px-8">
   <p className="font-medium tracking-wide">Free shipping on orders over $50</p>
   <div className="hidden items-center gap-6 md:flex"><span>USD ▾</span><span>English ▾</span><a href="#" className="hover:text-accent">Sign In</a><a href="#" className="hover:text-accent">Wishlist</a></div>
  </div></div>
  <div className="bg-white"><div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-4 sm:px-8">
   <button className="lg:hidden" onClick={()=>setOpen(!open)} aria-label="Menu"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>
   <a href="#" className="flex items-center gap-2"><span className="grid h-11 w-11 place-items-center rounded-full bg-accent font-display text-2xl font-extrabold text-ink">W</span><span className="font-display text-[32px] font-bold leading-none text-ink">Waffy<span className="text-brand">.</span></span></a>
   <nav className="hidden items-center gap-9 lg:flex">{nav.map(([n,h],i)=>(<a key={n} href={h} className={`text-[15px] font-medium transition hover:text-brand ${i===0?"text-brand":"text-ink"}`}>{n}{["Gourmet Foods","Shop","Grocery","Pages"].includes(n)&&<span className="ml-1 text-[10px]">▾</span>}</a>))}</nav>
   <div className="flex items-center gap-4 sm:gap-6">
    <button onClick={()=>setSearch(!search)} aria-label="Search" className="hover:text-brand"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></button>
    <a href="#" aria-label="Account" className="hidden hover:text-brand sm:block"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg></a>
    <a href="#" className="relative flex items-center gap-2 hover:text-brand"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 7h15l-1.5 9h-12z"/><path d="M6 7L5 3H2"/><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/></svg><span className="hidden text-left leading-tight xl:block"><span className="block text-xs text-muted">Your Cart</span><span className="block text-sm font-semibold text-ink">{cartCount} items</span></span>{cartCount>0&&<span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-accent text-[11px] font-bold">{cartCount}</span>}</a>
   </div>
  </div>
  {search&&<div className="border-t px-4 py-3"><div className="mx-auto flex max-w-2xl overflow-hidden rounded-full border-2 border-brand"><input autoFocus placeholder="Search spices, herbs, masalas..." className="w-full px-5 py-2.5 outline-none"/><button className="bg-brand px-6 font-semibold text-white">Search</button></div></div>}
  {open&&<nav className="border-t px-6 py-4 lg:hidden">{nav.map(([n,h])=>(<a key={n} href={h} onClick={()=>setOpen(false)} className="block border-b py-3 font-medium last:border-0">{n}</a>))}</nav>}
  </div></header>);
}
