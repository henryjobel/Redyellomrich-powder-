"use client";
import {posts,team} from "./data";
import {SectionTitle} from "./Products";
const H="/images/holud-gura.jpg",M="/images/morich-gura.jpg",SH="/images/spices-hero.jpg",BT="/images/spice-bowls-top.jpg",SD="/images/spices-dark.jpg",SP="/images/spice-spoons.jpg";
const btn="inline-block rounded-full border px-8 py-3 text-[15px] transition";
function Tile({name,img,hue,pos="50% 50%",tall=false}:{name:string;img:string;hue:string;pos?:string;tall?:boolean}){
 return(<a href="/collections/all" className={`group relative block overflow-hidden ${tall?"h-full min-h-[420px]":"aspect-[4/3]"}`}>
  <img src={img} alt={name} style={{filter:hue,objectPosition:pos}} className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"/>
  <span className="absolute bottom-0 right-0 bg-black/75 px-6 py-5 text-left">
   <span className="block font-display text-[26px] leading-tight text-white">{name}</span>
   <span className="mt-3 inline-block rounded-full border border-brown px-6 py-2 text-sm text-white transition group-hover:bg-brown">Shop Now</span>
  </span></a>);
}
export function HealthyHerbs(){
 return(<section className="relative overflow-hidden bg-[#141414]">
  <img src={SD} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" style={{filter:"brightness(.75)"}}/>
  <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent"/>
  <div className="relative mx-auto max-w-[1500px] px-6 py-28 sm:px-16 lg:px-24">
   <p className="text-lg text-white">Healthy Herbs</p>
   <h2 className="mt-4 font-display text-5xl leading-[1.15] text-brand sm:text-6xl">Get 10% off<br/>On all Spicy &amp; Herbs</h2>
   <p className="mt-6 max-w-xl leading-relaxed text-white/90">Fresh, aromatic spices and herbs, carefully packed to bring rich, natural flavour to every meal you cook.</p>
   <div className="mt-10 flex flex-wrap gap-4">
    <a href="/collections/all" className={`${btn} border-brown text-white hover:bg-brown`}>View more</a>
    <a href="/collections/all" className={`${btn} border-white text-white hover:bg-brand hover:text-black`}>Shop Now</a>
   </div>
  </div>
 </section>);
}
export function Flavors(){
 return(<section id="collections" className="bg-white py-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-10">
  <div className="grid gap-6 md:grid-cols-3">
   <div className="group relative min-h-[560px] overflow-hidden md:row-span-2">
    <img src={BT} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"/>
    <div className="absolute left-5 top-5 right-5 bg-black/85 p-7">
     <h3 className="font-display text-[34px] leading-tight text-brand">The Flavors of Spices</h3>
     <p className="mt-3 text-lg font-medium uppercase leading-snug text-white">50% Flat Offer<br/>All Products</p>
     <a href="/collections/all" className={`${btn} mt-5 border-brown text-white hover:bg-brown`}>Shop Now</a>
    </div>
   </div>
   <Tile name="Cardamom" img={SH} hue="hue-rotate(20deg)" pos="25% 35%"/>
   <Tile name="Cumin Seeds" img={BT} hue="sepia(.35)" pos="75% 30%"/>
   <Tile name="Coriander" img={SP} hue="hue-rotate(15deg)" pos="30% 70%"/>
   <Tile name="Nutmeg" img={SD} hue="sepia(.4) brightness(.95)" pos="70% 65%"/>
  </div>
 </div></section>);
}
export function Selected(){
 return(<section className="bg-white pb-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-10">
  <div className="grid gap-6 md:grid-cols-3">
   <div className="grid gap-6 sm:grid-cols-2 md:col-span-2">
    <Tile name="Turmeric Powder" img={H} hue="saturate(1.35)"/>
    <Tile name="Black Pepper" img={SD} hue="grayscale(.35) brightness(.85)" pos="60% 40%"/>
    <Tile name="Clove" img={SP} hue="sepia(.45) brightness(.9)" pos="40% 30%"/>
    <Tile name="Cinnamon" img={SH} hue="sepia(.5)" pos="80% 60%"/>
   </div>
   <div className="relative min-h-[560px] overflow-hidden bg-[#fafafa]">
    <div className="relative z-10 p-9">
     <h3 className="font-display text-[40px] leading-[1.15] text-brown">20% OFF<br/>Selected Products</h3>
     <p className="mt-4 text-lg uppercase leading-snug text-ink">Pay with wallet &amp;<br/><span className="font-bold">Get ৳50 Cashback</span></p>
     <a href="/collections/all" className={`${btn} mt-6 border-brown text-ink hover:bg-brown hover:text-white`}>Shop Now</a>
    </div>
    <img src={BT} alt="" className="absolute bottom-0 left-0 h-[58%] w-full object-cover"/>
   </div>
  </div>
 </div></section>);
}
export function Offer50(){
 return(<section className="relative overflow-hidden bg-black">
  <img src={SP} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80" style={{filter:"brightness(.65)"}}/>
  <div className="relative px-4 py-28 text-center">
   <h2 className="font-display text-5xl text-white sm:text-6xl">Cardamom / Clove / Cumin</h2>
   <p className="mt-6 text-6xl font-bold tracking-wide text-brand sm:text-7xl">50% OFF</p>
   <p className="mt-4 text-2xl tracking-[.45em] text-brand">ALL PRODUCTS</p>
   <div className="mt-10 flex flex-wrap justify-center gap-4">
    <a href="/collections/all" className={`${btn} border-white text-white hover:bg-brand hover:text-black`}>Shop Now</a>
    <a href="/collections/all" className={`${btn} border-brown text-white hover:bg-brown`}>View More</a>
   </div>
  </div>
 </section>);
}
export function Team(){
 return(<section className="bg-white py-20"><div className="mx-auto max-w-[1400px] px-4 sm:px-10">
  <SectionTitle title="Our Team" sub="The people behind our fresh, honest spices."/>
  <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">{team.map((m,i)=>(<div key={m.name} className="group text-center">
   <div className="overflow-hidden"><img src={[SH,BT,SD,SP][i%4]} alt={m.name} style={{filter:`saturate(.9)`,objectPosition:`${25+i*18}% 40%`}} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110"/></div>
   <h3 className="mt-5 font-display text-2xl text-brown">{m.name}</h3><p className="mt-1 text-ink/70">{m.role}</p>
  </div>))}</div>
 </div></section>);
}
export function Gallery(){
 const imgs=[{img:SH,hue:"none",pos:"50% 50%",cls:"row-span-2"},{img:BT,hue:"saturate(1.15)",pos:"30% 40%",cls:""},{img:SP,hue:"none",pos:"50% 60%",cls:"row-span-2"},{img:SD,hue:"brightness(1.05)",pos:"70% 35%",cls:""},{img:H,hue:"none",pos:"50% 50%",cls:""},{img:M,hue:"saturate(1.1)",pos:"50% 45%",cls:""}];
 return(<section className="bg-white pb-4"><div className="grid auto-rows-[240px] grid-cols-2 gap-4 px-2 md:grid-cols-4">
  {imgs.map((g,i)=>(<div key={i} className={`group overflow-hidden ${g.cls}`}><img src={g.img} alt="" style={{filter:g.hue,objectPosition:g.pos}} className="h-full w-full object-cover transition duration-700 group-hover:scale-110"/></div>))}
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
 const f=[["Money Back Guarantee","Not happy with your order? We make it right, no questions asked."],["Free Shipping","Free delivery on orders over ৳1,000, anywhere in Bangladesh."],["24/7 Customer Service","Real people, ready to help you day or night, every day."]];
 return(<section className="border-t bg-white py-14"><div className="mx-auto grid max-w-[1400px] gap-10 px-6 sm:px-10 md:grid-cols-3">
  {f.map(([t,d])=>(<div key={t} className="text-center"><h3 className="font-display text-[26px] text-brown">{t}</h3><p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-ink/70">{d}</p></div>))}
 </div></section>);
}

export function VisionMission(){
 const cards=[
  {icon:"◉",title:"Our Vision",text:"Every Bangladeshi family cooks with pure, honest spices — no colour, no mixing, no compromise. We want holud, morich and everyday masala to taste the way they did in our grandmothers' kitchens."},
  {icon:"✦",title:"Our Mission",text:"We source quality raw spices, grind and pack them hygienically in small batches, and deliver them fresh to your door at a fair price in taka — so healthy, flavourful food is easy for every home."}];
 return(<section className="bg-cream px-6 py-20 sm:px-16 lg:px-24">
  <div className="mx-auto max-w-6xl text-center">
   <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand">Pure Spices, Honest Promise</p>
   <h2 className="mt-3 font-display text-5xl text-brown">Vision &amp; Mission</h2>
   <div className="mx-auto mt-4 h-1 w-24 rounded bg-brand"/>
   <div className="mt-12 grid gap-8 text-left md:grid-cols-2">
    {cards.map(c=>(<div key={c.title} className="rounded-3xl border-2 border-brand/40 bg-white p-9 shadow-xl shadow-orange-900/5 transition hover:-translate-y-1 hover:shadow-2xl">
     <span className="grid h-16 w-16 place-items-center rounded-full bg-brown text-3xl text-brand">{c.icon}</span>
     <h3 className="mt-6 font-display text-4xl text-brown">{c.title}</h3>
     <p className="mt-4 leading-relaxed text-stone-600">{c.text}</p></div>))}
   </div></div></section>);
}
