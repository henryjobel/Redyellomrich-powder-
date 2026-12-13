"use client";
import {posts,team} from "./data";
import {SectionTitle} from "./Products";
const H="/images/holud-gura.jpg",M="/images/morich-gura.jpg";
const btn="inline-block rounded-full border px-8 py-3 text-[15px] transition";
function Tile({name,img,hue,tall=false}:{name:string;img:string;hue:string;tall?:boolean}){
 return(<a href="#products" className={`group relative block overflow-hidden ${tall?"h-full min-h-[420px]":"aspect-[4/3]"}`}>
  <img src={img} alt={name} style={{filter:hue}} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"/>
  <span className="absolute bottom-0 right-0 bg-black/75 px-6 py-5 text-left">
   <span className="block font-display text-[26px] leading-tight text-white">{name}</span>
   <span className="mt-3 inline-block rounded-full border border-brown px-6 py-2 text-sm text-white transition group-hover:bg-brown">Shop Now</span>
  </span></a>);
}
export function HealthyHerbs(){
 return(<section className="relative overflow-hidden bg-[#141414]">
  <img src={M} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" style={{filter:"brightness(.65)"}}/>
  <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent"/>
  <div className="relative mx-auto max-w-[1500px] px-6 py-28 sm:px-16 lg:px-24">
   <p className="text-lg text-white">Healthy Herbs</p>
   <h2 className="mt-4 font-display text-5xl leading-[1.15] text-brand sm:text-6xl">Get 10% off<br/>On all Spicy &amp; Herbs</h2>
   <p className="mt-6 max-w-xl leading-relaxed text-white/90">Fresh, aromatic spices and herbs, carefully packed to bring rich, natural flavour to every meal you cook.</p>
   <div className="mt-10 flex flex-wrap gap-4">
    <a href="#collections" className={`${btn} border-brown text-white hover:bg-brown`}>View more</a>
    <a href="#products" className={`${btn} border-white text-white hover:bg-brand hover:text-black`}>Shop Now</a>
   </div>
  </div>
 </section>);
}
export function Flavors(){
 return(<section id="collections" className="bg-white py-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-10">
  <div className="grid gap-6 md:grid-cols-3">
   <div className="group relative min-h-[560px] overflow-hidden md:row-span-2">
    <img src={M} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"/>
    <div className="absolute left-5 top-5 right-5 bg-black/85 p-7">
     <h3 className="font-display text-[34px] leading-tight text-brand">The Flavors of Spices</h3>
     <p className="mt-3 text-lg font-medium uppercase leading-snug text-white">50% Flat Offer<br/>All Products</p>
     <a href="#products" className={`${btn} mt-5 border-brown text-white hover:bg-brown`}>Shop Now</a>
    </div>
   </div>
   <Tile name="Cardamom" img={H} hue="hue-rotate(45deg)"/>
   <Tile name="Cumin Seeds" img={H} hue="sepia(.6) brightness(.9)"/>
   <Tile name="Coriander" img={H} hue="hue-rotate(28deg)"/>
   <Tile name="Nutmeg" img={H} hue="sepia(.55) brightness(.85)"/>
  </div>
 </div></section>);
}
export function Selected(){
 return(<section className="bg-white pb-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-10">
  <div className="grid gap-6 md:grid-cols-3">
   <div className="grid gap-6 sm:grid-cols-2 md:col-span-2">
    <Tile name="Turmeric Powder" img={H} hue="saturate(1.35)"/>
    <Tile name="Black Pepper" img={M} hue="grayscale(.55) brightness(.7)"/>
    <Tile name="Clove" img={M} hue="sepia(.7) brightness(.75)"/>
    <Tile name="Cinnamon" img={M} hue="sepia(.55)"/>
   </div>
   <div className="relative min-h-[560px] overflow-hidden bg-[#fafafa]">
    <div className="relative z-10 p-9">
     <h3 className="font-display text-[40px] leading-[1.15] text-brown">20% OFF<br/>Selected Products</h3>
     <p className="mt-4 text-lg uppercase leading-snug text-ink">Pay with wallet &amp;<br/><span className="font-bold">Get 50 Cashback</span></p>
     <a href="#products" className={`${btn} mt-6 border-brown text-ink hover:bg-brown hover:text-white`}>Shop Now</a>
    </div>
    <img src={H} alt="" className="absolute bottom-0 left-0 h-[58%] w-full object-cover"/>
   </div>
  </div>
 </div></section>);
}
export function Offer50(){
 return(<section className="relative overflow-hidden bg-black">
  <img src={M} alt="" className="absolute inset-0 h-full w-full object-cover opacity-75" style={{filter:"brightness(.6)"}}/>
  <div className="relative px-4 py-28 text-center">
   <h2 className="font-display text-5xl text-white sm:text-6xl">Cardamom / Clove / Cumin</h2>
   <p className="mt-6 text-6xl font-bold tracking-wide text-brand sm:text-7xl">50% OFF</p>
   <p className="mt-4 text-2xl tracking-[.45em] text-brand">ALL PRODUCTS</p>
   <div className="mt-10 flex flex-wrap justify-center gap-4">
    <a href="#products" className={`${btn} border-white text-white hover:bg-brand hover:text-black`}>Shop Now</a>
    <a href="#collections" className={`${btn} border-brown text-white hover:bg-brown`}>View More</a>
   </div>
  </div>
 </section>);
}
export function Team(){
 return(<section className="bg-white py-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-10">
  <SectionTitle title="Our Team" sub="The people behind our fresh, honest spices."/>
  <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">{team.map((m,i)=>(<div key={m.name} className="group text-center">
   <div className="overflow-hidden"><img src={i%2?M:H} alt={m.name} style={{filter:`hue-rotate(${i*35}deg) saturate(.85)`}} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110"/></div>
   <h3 className="mt-5 font-display text-2xl text-brown">{m.name}</h3><p className="mt-1 text-ink/70">{m.role}</p>
  </div>))}</div>
 </div></section>);
}
export function Gallery(){
 const imgs=[{img:H,hue:"sepia(.3)",cls:"row-span-2"},{img:M,hue:"saturate(1.3)",cls:""},{img:H,hue:"hue-rotate(20deg)",cls:"row-span-2"},{img:M,hue:"sepia(.4)",cls:""},{img:H,hue:"none",cls:""},{img:M,hue:"brightness(.85)",cls:""}];
 return(<section className="bg-white pb-4"><div className="grid auto-rows-[240px] grid-cols-2 gap-4 px-2 md:grid-cols-4">
  {imgs.map((g,i)=>(<div key={i} className={`group overflow-hidden ${g.cls}`}><img src={g.img} alt="" style={{filter:g.hue}} className="h-full w-full object-cover transition duration-700 group-hover:scale-110"/></div>))}
 </div></section>);
}
export function Blog(){
 return(<section id="blog" className="bg-white py-20"><div className="mx-auto max-w-[1200px] px-4 sm:px-10">
  <SectionTitle title="Blog Post" sub="Tips, stories and spice wisdom from our kitchen."/>
  <div className="grid gap-8 md:grid-cols-2">{posts.map(p=>(<article key={p.title} className="group">
   <div className="relative overflow-hidden"><img src={p.img} alt={p.title} className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-110"/>
   <span className="absolute left-4 top-4 bg-brand px-3 py-1.5 text-sm font-semibold text-black">13 Nov</span></div>
   <h3 className="mt-5 font-display text-3xl text-brown">{p.title}</h3>
   <p className="mt-2 leading-relaxed text-ink/70">Fresh spices, storage tips and simple ways to lift everyday dishes with real flavour.</p>
   <a href="#" className="mt-3 inline-block font-medium text-brown hover:text-brand">Read more →</a>
  </article>))}</div>
 </div></section>);
}
export function Features(){
 const f=[["Money Back Guarantee","Not happy with your order? We make it right, no questions asked."],["Free Shipping","Free delivery on orders over $50, anywhere in the country."],["24/7 Customer Service","Real people, ready to help you day or night, every day."]];
 return(<section className="border-t bg-white py-14"><div className="mx-auto grid max-w-[1400px] gap-10 px-6 sm:px-10 md:grid-cols-3">
  {f.map(([t,d])=>(<div key={t} className="text-center"><h3 className="font-display text-[26px] text-brown">{t}</h3><p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-ink/70">{d}</p></div>))}
 </div></section>);
}
