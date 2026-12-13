"use client";
import {useEffect,useState} from "react";
import {posts,products,team} from "./data";
import {ProductCard,SectionTitle} from "./Products";
const H="/images/holud-gura.jpg",M="/images/morich-gura.jpg";
function Banner({img,filter,kicker,title,sub,cta="Shop Now",dark=true}:{img:string;filter?:string;kicker:string;title:string;sub:string;cta?:string;dark?:boolean}){
 return(<div className="group relative min-h-[280px] overflow-hidden rounded-xl">
  <img src={img} alt="" style={{filter}} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"/>
  <div className={`absolute inset-0 ${dark?"bg-gradient-to-r from-black/60 to-transparent":"bg-white/40"}`}/>
  <div className={`relative flex h-full flex-col justify-center p-8 sm:p-10 ${dark?"text-white":"text-ink"}`}>
   <p className="text-xs font-bold uppercase tracking-[.25em] text-accent">{kicker}</p>
   <h3 className="mt-2 max-w-sm font-display text-3xl font-bold leading-tight sm:text-4xl">{title}</h3>
   <p className={`mt-2 max-w-sm text-[15px] ${dark?"text-white/85":"text-muted"}`}>{sub}</p>
   <a href="#products" className="mt-6 w-fit rounded-full bg-accent px-7 py-3 text-xs font-bold uppercase tracking-wide text-ink transition hover:bg-brand hover:text-white">{cta}</a>
  </div></div>);
}
function Tile({name,img,filter,pos}:{name:string;img:string;filter:string;pos:string}){
 return(<a href="#products" className="group relative block overflow-hidden rounded-xl">
  <img src={img} alt={name} style={{filter,objectPosition:pos}} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-110"/>
  <span className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"/>
  <span className="absolute bottom-4 left-4 text-white"><span className="block font-display text-xl font-bold">{name}</span><span className="text-xs font-semibold uppercase tracking-wider text-accent">Shop Now →</span></span></a>);
}
export function PromoBanners(){
 return(<section className="bg-cream py-16"><div className="mx-auto max-w-[1400px] px-4 sm:px-8">
  <div className="grid gap-6 lg:grid-cols-2">
   <Banner img={H} filter="hue-rotate(35deg)" kicker="Healthy Herbs" title="Get 10% off On all Spicy & Herbs" sub="Fresh, aromatic and packed with natural goodness for everyday cooking."/>
   <Banner img={M} kicker="The Flavors of Spices" title="50% FLAT OFF FOR ALL PRODUCTS" sub="Stock up on your favourite masalas while the offer lasts."/>
  </div>
  <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
   <Tile name="Cardamom" img={H} filter="hue-rotate(45deg)" pos="30% 40%"/>
   <Tile name="Cumin Seeds" img={H} filter="sepia(.7) brightness(.9)" pos="65% 60%"/>
   <Tile name="Coriander" img={H} filter="hue-rotate(30deg)" pos="45% 75%"/>
   <Tile name="Nutmeg" img={M} filter="sepia(.8) brightness(.85)" pos="60% 35%"/>
  </div></div></section>);
}
export function Deal({onAdd}:{onAdd:()=>void}){
 const[end]=useState(()=>Date.now()+1000*60*60*26);const[left,setLeft]=useState(end-Date.now());
 useEffect(()=>{const t=setInterval(()=>setLeft(Math.max(0,end-Date.now())),1000);return()=>clearInterval(t)},[end]);
 const h=Math.floor(left/3600000),m=Math.floor(left%3600000/60000),s=Math.floor(left%60000/1000);
 const deal=products.filter(p=>p.oldPrice).slice(0,4);
 return(<section className="py-16 sm:py-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-8">
  <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
   <div><p className="text-xs font-bold uppercase tracking-[.25em] text-brand">20% OFF</p><h2 className="mt-1 font-display text-4xl font-bold">Selected Products</h2></div>
   <div className="flex items-center gap-2 text-center">{[[h,"Hrs"],[m,"Min"],[s,"Sec"]].map(([v,l])=>(<span key={l as string} className="rounded-lg bg-ink px-4 py-2 text-white"><span className="block font-display text-2xl font-bold leading-none">{String(v).padStart(2,"0")}</span><span className="text-[10px] uppercase tracking-widest text-accent">{l}</span></span>))}</div>
  </div>
  <div className="grid grid-cols-2 gap-5 md:grid-cols-4">{deal.map(p=>(<ProductCard key={p.id} p={p} onAdd={onAdd}/>))}</div>
  <div className="mt-6 grid grid-cols-2 gap-5 lg:grid-cols-4">
   <Tile name="Turmeric Powder" img={H} filter="saturate(1.4)" pos="50% 50%"/>
   <Tile name="Black Pepper" img={M} filter="grayscale(.6) brightness(.75)" pos="40% 40%"/>
   <Tile name="Clove" img={H} filter="sepia(.9) brightness(.8)" pos="70% 30%"/>
   <Tile name="Cinnamon" img={M} filter="sepia(.6)" pos="55% 70%"/>
  </div>
  <div className="mt-6"><Banner img={M} filter="brightness(.9)" kicker="Cardamom / Clove / Cumin" title="50% OFF ALL PRODUCTS" sub="Premium whole spices for rich, authentic flavour in every dish." cta="View More"/></div>
 </div></section>);
}
export function Team(){
 return(<section className="bg-brand-light/60 py-16 sm:py-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-8">
  <SectionTitle title="Our Team" sub="The people behind our fresh, honest spices."/>
  <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">{team.map(m=>(<div key={m.name} className="group rounded-xl bg-white p-8 text-center shadow-card transition hover:-translate-y-1 hover:shadow-lift">
   <div className={`mx-auto grid h-28 w-28 place-items-center rounded-full font-display text-3xl font-bold ring-4 ring-cream ${m.color}`}>{m.initials}</div>
   <h3 className="mt-5 font-display text-lg font-semibold">{m.name}</h3><p className="text-sm font-medium text-brand">{m.role}</p>
   <div className="mt-4 flex justify-center gap-2">{["f","𝕏","◎","in"].map(s=>(<a key={s} href="#" className="grid h-8 w-8 place-items-center rounded-full bg-stone-100 text-xs font-bold transition hover:bg-brand hover:text-white">{s}</a>))}</div>
  </div>))}</div></div></section>);
}
export function Collections(){
 const cols=[["Fenugreek","Common Ingredients",H,"sepia(.3)"],["Spicy Garam Masala","View Collection",M,"saturate(1.3)"],["Herbal Spices","Ingredients",H,"hue-rotate(50deg)"],["Dried Masalas","Fully Spices",M,"sepia(.5)"],["Seeds Spices","Interesting Spice",H,"brightness(1.1)"],["Antibiotics","Flavoring Additive",H,"hue-rotate(20deg)"]];
 return(<section id="collections" className="py-16"><div className="mx-auto max-w-[1400px] px-4 sm:px-8">
  <div className="grid grid-cols-2 gap-5 md:grid-cols-3">{cols.map(([n,s,img,f],idx)=>(<a key={n} href="#products" className="group relative overflow-hidden rounded-xl">
   <img src={img} alt={n} style={{filter:f,objectPosition:`${20+idx*12}% ${30+idx*8}%`}} className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-110"/>
   <span className="absolute inset-0 bg-black/35 transition group-hover:bg-brand/50"/>
   <span className="absolute inset-0 flex flex-col items-center justify-center text-center text-white"><span className="font-display text-2xl font-bold">{n}</span><span className="mt-1 text-xs font-semibold uppercase tracking-widest text-accent">{s}</span></span></a>))}</div>
 </div></section>);
}
export function Blog(){
 return(<section id="blog" className="bg-cream py-16 sm:py-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-8">
  <SectionTitle title="Blog Post" sub="Tips, stories and spice wisdom from our kitchen."/>
  <div className="grid gap-6 md:grid-cols-2">{posts.map(p=>(<article key={p.title} className="group overflow-hidden rounded-xl bg-white shadow-card transition hover:shadow-lift sm:flex">
   <div className="relative overflow-hidden sm:w-1/2"><img src={p.img} alt={p.title} style={{filter:p.filter}} className="h-56 w-full object-cover transition duration-500 group-hover:scale-110 sm:h-full"/>
   <span className="absolute left-4 top-4 rounded bg-accent px-3 py-1.5 text-xs font-bold text-ink">13 Nov</span></div>
   <div className="p-7 sm:w-1/2"><p className="text-xs font-medium uppercase tracking-wider text-muted">by {p.author} · {p.date} · {p.comments} comments</p>
   <h3 className="mt-2 font-display text-2xl font-bold transition group-hover:text-brand">{p.title}</h3>
   <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.excerpt}</p>
   <a href="#" className="mt-4 inline-block text-sm font-bold uppercase tracking-wide text-brand hover:text-accent-dark">Read more →</a></div>
  </article>))}</div></div></section>);
}
export function Premium(){
 const items=[["Spicy Masalas","Bold, fiery blends ground in small batches for maximum aroma."],["Herbs Masalas","Gentle herbal mixes that bring balance to everyday meals."],["Mustard Seeds","Sharp, pungent seeds for tempering, pickles and curries."],["Garam Masalas","Warm, rich spice blends for deep, authentic flavour."]];
 return(<section className="py-16 sm:py-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-8">
  <SectionTitle title="Premium Quality Products" sub="Sourced carefully, packed fresh, delivered to your door."/>
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{items.map(([t,d],idx)=>(<div key={t} className="group rounded-xl border border-stone-100 p-8 text-center shadow-card transition hover:-translate-y-1 hover:border-brand/30 hover:shadow-lift">
   <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-light text-2xl text-brand transition group-hover:bg-brand group-hover:text-white">{["🌶","🌿","●","✦"][idx]}</div>
   <h3 className="mt-5 font-display text-xl font-semibold">{t}</h3><p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
   <a href="#products" className="mt-4 inline-block text-sm font-bold uppercase tracking-wide text-brand hover:text-accent-dark">Read more →</a></div>))}</div>
 </div></section>);
}
export function Features(){
 const f=[["Money Back Guarantee","Not happy with your order? We make it right, no questions asked.","↩"],["Free Shipping","Free delivery on all orders over $50, anywhere in the country.","🚚"],["24/7 Customer Service","Real people, ready to help you day or night, every day.","🎧"]];
 return(<section className="border-y bg-white py-12"><div className="mx-auto grid max-w-[1400px] gap-8 px-4 sm:px-8 md:grid-cols-3">
  {f.map(([t,d,icon])=>(<div key={t} className="flex gap-4"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-accent/20 text-2xl">{icon}</span>
  <span><h3 className="font-display text-lg font-semibold">{t}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{d}</p></span></div>))}
 </div></section>);
}
