"use client";
import {useState} from "react";
import Link from "next/link";
import {products,type Product} from "./data";
import {useCart} from "./CartContext";
export function SectionTitle({title,sub}:{title:string;sub?:string}){
 return(<div className="mb-8 text-center">
  <h2 className="font-display text-[44px] leading-tight text-brown">{title}</h2>
  {sub&&<p className="mt-2 tracking-wide text-ink/80">{sub}</p>}
  <div className="mt-3 text-sm"><span className="text-brand">★</span><span className="mx-1 text-ink">★</span><span className="text-brand">★</span></div>
 </div>);
}
const icons=["🛒","⧉","♡","⌕"];
export function ProductCard({p}:{p:Product}){
 const[wish,setWish]=useState(false);const{add}=useCart();
 return(<article className="group relative flex h-full flex-col border border-transparent bg-white px-4 pb-8 pt-6 shadow-card transition duration-300 hover:border-brand">
  {p.sale&&<span className="absolute left-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-brown text-[10px] font-semibold text-white">Sale</span>}
  <div className="relative mx-auto aspect-square w-full max-w-[230px]">
   <Link href={`/products/${p.slug}`}><img src={p.img} alt={p.name} style={{filter:p.hue,objectPosition:p.pos}} className="h-full w-full rounded-full object-cover"/></Link>
   <div className="absolute inset-0 flex items-center justify-center gap-2 opacity-0 transition duration-300 group-hover:opacity-100">
    {icons.map((ic,idx)=>(<button key={idx} aria-label={idx===0?"Add to cart":idx===2?"Wishlist":"View"}
      onClick={()=>{if(idx===0)add(p);if(idx===2)setWish(!wish)}}
      className={`grid h-11 w-11 place-items-center rounded-full text-lg shadow transition hover:bg-brown hover:text-white ${idx===2&&wish?"bg-brown text-white":"bg-white text-brown"}`}>{ic}</button>))}
   </div>
  </div>
  <h3 className="mt-8 text-center font-display text-[22px] text-brown"><Link href={`/products/${p.slug}`} className="hover:text-brand">{p.name}</Link></h3>
  <p className="mt-2 text-center text-[17px] font-medium">৳{p.price.toLocaleString("en-IN")}{p.old&&<span className="ml-2 text-sm text-stone-400 line-through">৳{p.old.toLocaleString("en-IN")}</span>}</p>
 </article>);
}
export default function Products(){
 const[tab,setTab]=useState<"seeds"|"masalas">("seeds");const[idx,setIdx]=useState(0);
 const list=products.filter(p=>p.cat===tab);
 const max=Math.max(0,list.length-5);
 const move=(d:number)=>setIdx(v=>Math.min(max,Math.max(0,v+d)));
 return(<section id="products" className="relative overflow-hidden bg-white py-20">
  <img src="/images/spice-spoons.jpg" alt="" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full object-cover opacity-90"/>
  <img src="/images/spices-hero.jpg" alt="" className="pointer-events-none absolute -left-28 bottom-0 h-72 w-72 rounded-full object-cover opacity-80"/>
  <div className="relative mx-auto max-w-[1500px] px-4 sm:px-10">
   <SectionTitle title="Best Products" sub="Fresh, handpicked spices packed for your kitchen."/>
   <div className="mb-12 flex justify-center gap-5">
    {(["seeds","masalas"] as const).map(k=>(<button key={k} onClick={()=>{setTab(k);setIdx(0)}}
     className={`rounded-full px-9 py-3.5 text-[17px] transition ${tab===k?"bg-brand font-medium text-black shadow-lg":"border-2 border-brown bg-white text-ink hover:bg-cream"}`}>
     {k==="seeds"?"Dried seeds":"Spicy Masalas"}</button>))}
   </div>
   <div className="overflow-hidden">
    <div className="flex transition-transform duration-500" style={{transform:`translateX(-${idx*20}%)`}}>
     {list.map(p=>(<div key={p.name} className="w-1/2 shrink-0 px-2.5 sm:w-1/3 lg:w-1/5"><ProductCard p={p}/></div>))}
    </div>
   </div>
   <div className="mt-10 flex justify-center gap-3">
    <button aria-label="Previous products" onClick={()=>move(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-brown/50 text-xl text-brown transition hover:bg-brown hover:text-white">‹</button>
    <button aria-label="Next products" onClick={()=>move(1)} className="grid h-11 w-11 place-items-center rounded-full border border-brown text-xl text-brown transition hover:bg-brown hover:text-white">›</button>
   </div>
  </div>
 </section>);
}
