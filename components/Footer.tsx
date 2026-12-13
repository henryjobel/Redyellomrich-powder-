"use client";
import {useState} from "react";
const cols:[string,string[]][]=[
["Help",["Search","Help Information","Privacy Policy","Shipping Details"]],
["Support",["Contact us","About us","Careers","Refunds","Deliveries"]],
["Information",["Search Terms","Advanced Search","Help & Faq's","Store Location","Orders & Returns"]]];
export default function Footer(){
 const[done,setDone]=useState(false);
 return(<footer className="bg-ink text-stone-300">
  <div className="border-b border-white/10"><div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 px-4 py-12 sm:px-8">
   <div><h3 className="font-display text-3xl font-bold text-white">Get to know the latest offers</h3><p className="mt-1 text-sm text-stone-400">Subscribe and get notified first on the latest update and offers! We do not spam.</p></div>
   {done?<p className="rounded-full bg-brand px-6 py-3.5 font-semibold text-white">Subscribed ✓ Thank you!</p>:
   <form onSubmit={e=>{e.preventDefault();setDone(true)}} className="flex w-full max-w-md overflow-hidden rounded-full bg-white p-1.5">
    <input required type="email" placeholder="Your email address" className="w-full px-4 text-ink outline-none"/>
    <button className="shrink-0 rounded-full bg-brand px-7 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-accent hover:text-ink">Submit</button></form>}
  </div></div>
  <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-5">
   <div className="lg:col-span-2">
    <a href="#" className="flex items-center gap-2"><span className="grid h-11 w-11 place-items-center rounded-full bg-accent font-display text-2xl font-extrabold text-ink">W</span><span className="font-display text-[32px] font-bold text-white">Waffy<span className="text-brand">.</span></span></a>
    <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-stone-400">Fresh herbs and spices, sourced with care and packed for flavour. From our store to your kitchen.</p>
    <a href="#" className="mt-3 inline-block text-sm font-bold uppercase tracking-wide text-accent">Read More →</a>
    <div className="mt-5 flex gap-2">{["f","𝕏","◎","▶","in"].map(s=>(<a key={s} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-bold text-white transition hover:bg-brand">{s}</a>))}</div>
   </div>
   {cols.map(([title,links])=>(<div key={title}><h4 className="font-display text-lg font-semibold text-white">{title}</h4>
    <ul className="mt-4 space-y-2.5">{links.map(l=>(<li key={l}><a href="#" className="text-[15px] transition hover:text-accent">{l}</a></li>))}</ul></div>))}
  </div>
  <div className="border-t border-white/10"><div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm sm:px-8">
   <p>© 2026 Waffy. All rights reserved.</p>
   <div className="flex flex-wrap gap-2">{["Visa","Mastercard","American Express","PayPal","Discover"].map(p=>(<span key={p} className="rounded bg-white px-2.5 py-1 text-[11px] font-bold text-ink">{p}</span>))}</div>
   <div className="flex gap-5"><a href="#" className="hover:text-accent">Home page</a><a href="#" className="hover:text-accent">Privacy Policy</a><a href="#" className="hover:text-accent">Search</a></div>
  </div></div></footer>);
}
