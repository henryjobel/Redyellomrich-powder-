"use client";
import {useEffect,useState} from "react";
const slides=[
{title:"Herbs & Spices",sub:"FLAT 10% OFF",img:"/images/spices-hero.jpg"},
{title:"The choice of chefs",sub:"15% OFF ON SPICES",img:"/images/spices-dark.jpg"},
{title:"All Organic Spices...",sub:"20% OFF ALL PRODUCTS",img:"/images/spice-bowls-top.jpg"}];
export default function Hero(){
 const[i,setI]=useState(0);
 useEffect(()=>{const t=setInterval(()=>setI(v=>(v+1)%slides.length),6000);return()=>clearInterval(t)},[]);
 const s=slides[i];
 return(<section className="relative h-[92vh] min-h-[640px] overflow-hidden bg-black">
  {slides.map((sl,idx)=>(<img key={idx} src={sl.img} alt="" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${idx===i?"animate-kenburns opacity-100":"opacity-0"}`}/>))}
  <div className="absolute inset-0 bg-black/45"/>
  <div className="relative flex h-full flex-col items-center justify-center px-4 pt-36 text-center">
   <div key={i} className="animate-fadeUp">
    <h1 className="font-display text-6xl text-white drop-shadow-lg sm:text-7xl lg:text-[84px]">{s.title}</h1>
    <div className="mx-auto mt-5 flex max-w-md items-center gap-4"><span className="h-px flex-1 bg-brand/80"/><p className="text-2xl font-medium tracking-[.18em] text-brand sm:text-[34px]">{s.sub}</p><span className="h-px flex-1 bg-brand/80"/></div>
    <p className="mt-5 text-lg tracking-[.22em] text-brand">USE COUPON : <span className="font-bold text-white">SPI18</span></p>
   </div>
  </div>
  <button aria-label="Previous" onClick={()=>setI((i-1+slides.length)%slides.length)} className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-brand text-xl text-white transition hover:bg-brand">‹</button>
  <button aria-label="Next" onClick={()=>setI((i+1)%slides.length)} className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-brand text-xl text-white transition hover:bg-brand">›</button>
 </section>);
}
