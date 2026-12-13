"use client";
import {useEffect,useState} from "react";
const slides=[
{title:"Herbs & Spices",sub:"Flat 10% Off",img:"/images/holud-gura.jpg",align:"left"},
{title:"The choice of chefs",sub:"15% off on spices",img:"/images/morich-gura.jpg",align:"left"},
{title:"All Organic Spices...",sub:"20% off all products",img:"/images/holud-gura.jpg",align:"center"}];
export default function Hero(){
 const[i,setI]=useState(0);
 useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),5000);return()=>clearInterval(t)},[]);
 const s=slides[i];
 return(<section className="relative h-[480px] overflow-hidden bg-ink sm:h-[560px] lg:h-[640px]">
  {slides.map((sl,idx)=>(<img key={idx} src={sl.img} alt="" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${idx===i?"animate-kenburns opacity-100":"opacity-0"}`}/>))}
  <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-transparent"/>
  <div className="relative mx-auto flex h-full max-w-[1400px] items-center px-4 sm:px-8">
   <div key={i} className={`animate-fadeUp max-w-xl text-white ${s.align==="center"?"mx-auto text-center":""}`}>
    <p className="mb-3 inline-block rounded-full bg-accent px-4 py-1 text-xs font-bold uppercase tracking-[.2em] text-ink">100% Natural & Organic</p>
    <h1 className="font-display text-5xl font-bold leading-[1.05] drop-shadow sm:text-6xl lg:text-7xl">{s.title}</h1>
    <p className="mt-4 text-2xl font-medium sm:text-3xl">{s.sub}</p>
    <p className="mt-2 text-white/85">use coupon : <span className="font-bold text-accent">spi18</span></p>
    <div className={`mt-8 flex flex-wrap gap-3 ${s.align==="center"?"justify-center":""}`}>
     <a href="#products" className="rounded-full bg-brand px-9 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-accent hover:text-ink">Shop Now</a>
     <a href="#collections" className="rounded-full border-2 border-white/80 px-9 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-ink">View Collection</a>
    </div>
   </div>
  </div>
  <button aria-label="Previous" onClick={()=>setI((i-1+slides.length)%slides.length)} className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl shadow transition hover:bg-accent md:grid">‹</button>
  <button aria-label="Next" onClick={()=>setI((i+1)%slides.length)} className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-xl shadow transition hover:bg-accent md:grid">›</button>
  <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">{slides.map((_,idx)=>(<button key={idx} aria-label={`Slide ${idx+1}`} onClick={()=>setI(idx)} className={`h-2.5 rounded-full transition-all ${idx===i?"w-9 bg-accent":"w-2.5 bg-white/70"}`}/>))}</div>
 </section>);
}
