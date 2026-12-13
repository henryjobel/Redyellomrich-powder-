"use client";
import {useState} from "react";
import {products,type Product} from "./data";
export function SectionTitle({title,sub}:{title:string;sub?:string}){
 return(<div className="mb-10 text-center"><h2 className="font-display text-4xl font-bold text-ink sm:text-[42px]">{title}</h2>
 <div className="mx-auto mt-3 flex items-center justify-center gap-2"><span className="h-[2px] w-10 bg-accent"/><span className="h-2 w-2 rotate-45 bg-brand"/><span className="h-[2px] w-10 bg-accent"/></div>
 {sub&&<p className="mx-auto mt-3 max-w-xl text-[15px] text-muted">{sub}</p>}</div>);
}
export function ProductCard({p,onAdd}:{p:Product;onAdd:()=>void}){
 const[wish,setWish]=useState(false);const[added,setAdded]=useState(false);
 return(<article className="group relative overflow-hidden rounded-lg border border-stone-100 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
  {p.tag&&<span className="absolute left-3 top-3 z-10 rounded bg-brand px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">{p.tag}</span>}
  <button onClick={()=>setWish(!wish)} aria-label="Add to wishlist" title="Add to wishlist" className={`absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full shadow transition ${wish?"bg-red-500 text-white":"bg-white text-ink hover:bg-accent"}`}>
   <svg width="17" height="17" viewBox="0 0 24 24" fill={wish?"currentColor":"none"} stroke="currentColor" strokeWidth="2"><path d="M12 21s-7.5-4.6-10-9C.4 8.9 2.3 5 5.7 5c2 0 3.4 1.1 4.3 2.4h4C15 6.1 16.4 5 18.4 5c3.4 0 5.3 3.9 3.6 7-2.5 4.4-10 9-10 9z" transform="scale(.92) translate(1,0)"/></svg></button>
  <div className="relative aspect-square overflow-hidden bg-cream">
   <img src={p.img} alt={p.name} style={{objectPosition:p.pos,filter:p.filter}} className="h-full w-full object-cover transition duration-500 group-hover:scale-110"/>
   <button onClick={()=>{onAdd();setAdded(true);setTimeout(()=>setAdded(false),1400)}} className="absolute inset-x-4 bottom-4 translate-y-16 rounded-full bg-ink/90 py-3 text-sm font-bold uppercase tracking-wide text-white opacity-0 transition duration-300 hover:bg-brand group-hover:translate-y-0 group-hover:opacity-100">{added?"Added ✓":"Add to Cart"}</button>
  </div>
  <div className="p-5 text-center">
   <div className="text-sm tracking-[.2em] text-accent">{"★".repeat(p.rating)}<span className="text-stone-300">{"★".repeat(5-p.rating)}</span></div>
   <h3 className="mt-2 font-display text-[17px] font-semibold text-ink transition hover:text-brand">{p.name}</h3>
   <p className="mt-1.5 text-[15px]"><span className="font-bold text-brand">${p.price.toFixed(2)}</span>{p.oldPrice&&<span className="ml-2 text-muted line-through">${p.oldPrice.toFixed(2)}</span>}</p>
  </div></article>);
}
export default function Products({onAdd}:{onAdd:()=>void}){
 const[tab,setTab]=useState<"all"|"seeds"|"masalas">("all");
 const list=tab==="all"?products.slice(0,12):products.filter(p=>p.category===tab).slice(0,8);
 const tabs=[["all","All Products"],["seeds","Dried seeds"],["masalas","Spicy Masalas"]] as const;
 return(<section id="products" className="bg-white py-16 sm:py-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-8">
  <SectionTitle title="Best Products" sub="Handpicked herbs and spices, packed fresh for your kitchen."/>
  <div className="mb-10 flex flex-wrap justify-center gap-3">{tabs.map(([k,label])=>(<button key={k} onClick={()=>setTab(k)} className={`rounded-full px-7 py-2.5 text-sm font-semibold transition ${tab===k?"bg-brand text-white shadow-lift":"bg-stone-100 text-ink hover:bg-accent"}`}>{label}</button>))}</div>
  <div key={tab} className="grid animate-fadeUp grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">{list.map(p=>(<ProductCard key={p.id} p={p} onAdd={onAdd}/>))}</div>
 </div></section>);
}
