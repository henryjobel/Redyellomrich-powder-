"use client";
import {useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {money,products,type Product} from "./data";
import {useCart} from "./CartContext";
import {ProductCard,SectionTitle} from "./Products";
const thumbs=["/images/spices-hero.jpg","/images/spice-bowls-top.jpg","/images/spices-dark.jpg","/images/spice-spoons.jpg"];
export default function ProductDetail({p}:{p:Product}){
 const[qty,setQty]=useState(1);const[img,setImg]=useState(p.img);const[tab,setTab]=useState<"desc"|"reviews">("desc");
 const{add}=useCart();const router=useRouter();
 const related=products.filter(x=>x.cat===p.cat&&x.slug!==p.slug).slice(0,4);
 const catName=p.cat==="seeds"?"Dried seeds":"Spicy Masalas";
 return(<>
 <section className="mx-auto max-w-[1300px] px-4 py-14 sm:px-10">
  <p className="mb-8 text-sm text-stone-500"><Link href="/" className="hover:text-brand">Home</Link> › <Link href="/collections/all" className="hover:text-brand">All Products</Link> › <span className="text-brown">{p.name}</span></p>
  <div className="grid gap-12 lg:grid-cols-2">
   <div>
    <div className="relative overflow-hidden border border-stone-100 shadow-card">
     {p.sale&&<span className="absolute left-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full bg-brown text-xs font-semibold text-white">Sale</span>}
     <img src={img} alt={p.name} style={{filter:p.hue,objectPosition:p.pos}} className="aspect-square w-full object-cover"/>
    </div>
    <div className="mt-4 flex gap-3">{[p.img,...thumbs.filter(t=>t!==p.img)].slice(0,4).map(t=>(
     <button key={t} onClick={()=>setImg(t)} className={`h-20 w-20 overflow-hidden border-2 ${img===t?"border-brand":"border-transparent"}`}><img src={t} alt="" style={{filter:p.hue,objectPosition:p.pos}} className="h-full w-full object-cover"/></button>))}
    </div>
   </div>
   <div>
    <h1 className="font-display text-5xl text-brown">{p.name}</h1>
    <p className="mt-3 text-brand">★★★★★ <span className="ml-1 text-sm text-stone-500">{p.rating} ({p.reviews} reviews)</span></p>
    <p className="mt-4 text-3xl font-semibold">{money(p.price)}{p.old&&<span className="ml-3 text-xl text-stone-400 line-through">{money(p.old)}</span>}</p>
    <p className="mt-5 leading-relaxed text-stone-600">{p.desc}</p>
    <div className="mt-7 flex flex-wrap items-center gap-4">
     <div className="flex items-center rounded-full border-2 border-stone-200">
      <button aria-label="Decrease quantity" onClick={()=>setQty(Math.max(1,qty-1))} className="px-4 py-2.5 text-xl">−</button>
      <span className="w-8 text-center font-semibold">{qty}</span>
      <button aria-label="Increase quantity" onClick={()=>setQty(qty+1)} className="px-4 py-2.5 text-xl">+</button>
     </div>
     <button onClick={()=>add(p,qty)} className="rounded-full bg-brown px-10 py-3.5 font-semibold text-white transition hover:bg-brand hover:text-black">Add to Cart</button>
     <button onClick={()=>{add(p,qty);router.push("/checkout");}} className="rounded-full border-2 border-brown px-10 py-3 font-semibold text-brown transition hover:bg-brown hover:text-white">Buy Now</button>
    </div>
    <ul className="mt-8 space-y-2 border-t border-stone-100 pt-6 text-[15px] text-stone-600">
     <li><strong className="text-ink">SKU:</strong> {p.sku}</li>
     <li><strong className="text-ink">Category:</strong> <Link href="/collections/all" className="text-brown hover:text-brand">{catName}</Link></li>
     <li><strong className="text-ink">Tags:</strong> spices, organic, {p.name.toLowerCase()}</li>
     <li><strong className="text-ink">Availability:</strong> <span className="text-green-700">In stock</span></li>
    </ul>
   </div>
  </div>
  <div className="mt-16">
   <div className="flex gap-3 border-b border-stone-200">
    {([["desc","Description"],["reviews",`Reviews (${p.reviews})`]] as const).map(([k,label])=>(
     <button key={k} onClick={()=>setTab(k)} className={`rounded-t-lg px-7 py-3 font-display text-xl ${tab===k?"bg-brown text-white":"text-brown hover:bg-cream"}`}>{label}</button>))}
   </div>
   <div className="py-7 leading-relaxed text-stone-600">
    {tab==="desc"?<><p>{p.desc}</p><p className="mt-3">Store in a cool, dry place away from direct sunlight. Packed in a resealable pouch to lock in freshness, aroma and colour.</p></>
    :<div className="space-y-5">{[["Ayesha R.","Fresh aroma, exactly as described. Will order again."],["Tanvir H.","Good quality and fast delivery. The flavour is strong."],["Maria S.","My curries taste so much better with this."]].map(([n,t])=>(
      <div key={n} className="border-b border-stone-100 pb-4"><p className="text-brand">★★★★★</p><p className="mt-1 font-semibold text-ink">{n}</p><p>{t}</p></div>))}</div>}
   </div>
  </div>
 </section>
 <section className="bg-cream py-16">
  <div className="mx-auto max-w-[1300px] px-4 sm:px-10">
   <SectionTitle title="Related Products" sub="You may also like these fresh spices."/>
   <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">{related.map(r=>(<ProductCard key={r.slug} p={r}/>))}</div>
  </div>
 </section>
 </>);
}
