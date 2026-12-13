"use client";
import {useMemo,useState} from "react";
import ShopShell from "@/components/ShopShell";
import {ProductCard} from "@/components/Products";
import {products} from "@/components/data";
export default function CollectionPage(){
 const[cat,setCat]=useState<"all"|"seeds"|"masalas">("all");
 const[max,setMax]=useState(900);const[sort,setSort]=useState("featured");
 const list=useMemo(()=>{
  let l=products.filter(p=>(cat==="all"||p.cat===cat)&&p.price<=max);
  if(sort==="low")l=[...l].sort((a,b)=>a.price-b.price);
  if(sort==="high")l=[...l].sort((a,b)=>b.price-a.price);
  if(sort==="name")l=[...l].sort((a,b)=>a.name.localeCompare(b.name));
  return l;
 },[cat,max,sort]);
 return(<ShopShell title="All Products" crumb="Collections">
  <section className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 sm:px-10 lg:grid-cols-[260px_1fr]">
   <aside className="h-fit border border-stone-100 p-6 shadow-card">
    <h3 className="font-display text-2xl text-brown">Categories</h3>
    <ul className="mt-4 space-y-2.5">
     {([["all","All Products"],["seeds","Dried seeds"],["masalas","Spicy Masalas"]] as const).map(([k,label])=>(
      <li key={k}><button onClick={()=>setCat(k)} className={`flex w-full justify-between text-left transition hover:text-brand ${cat===k?"font-semibold text-brown":"text-stone-600"}`}><span>› {label}</span><span>({k==="all"?products.length:products.filter(p=>p.cat===k).length})</span></button></li>))}
    </ul>
    <h3 className="mt-8 font-display text-2xl text-brown">Filter by Price</h3>
    <input type="range" min={200} max={900} step={10} value={max} onChange={e=>setMax(+e.target.value)} className="mt-4 w-full accent-[#a64b00]"/>
    <p className="mt-2 text-sm text-stone-600">Up to <strong className="text-brown">৳{max.toLocaleString("en-IN")}</strong></p>
    <button onClick={()=>{setCat("all");setMax(900);}} className="mt-5 rounded-full border-2 border-brown px-6 py-2 text-sm font-medium text-brown transition hover:bg-brown hover:text-white">Clear Filters</button>
    <img src="/images/spice-bowls-top.jpg" alt="" className="mt-8 aspect-square w-full rounded-full object-cover"/>
   </aside>
   <div>
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
     <p className="text-stone-600">Showing <strong className="text-brown">{list.length}</strong> products</p>
     <label className="flex items-center gap-3 text-sm">Sort by
      <select value={sort} onChange={e=>setSort(e.target.value)} className="rounded-full border border-stone-300 px-4 py-2 outline-none focus:border-brand">
       <option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="name">Name A–Z</option>
      </select></label>
    </div>
    {list.length===0?<p className="py-20 text-center font-display text-3xl text-brown">No products found</p>
    :<div className="grid grid-cols-2 gap-5 xl:grid-cols-4">{list.map(p=>(<ProductCard key={p.slug} p={p}/>))}</div>}
   </div>
  </section>
 </ShopShell>);
}
