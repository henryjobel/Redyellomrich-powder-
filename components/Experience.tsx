"use client";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useRef } from "react";

const products=[
 {name:"Holud Gura",en:"Turmeric Powder",img:"/images/holud.jpg",color:"#f5a400",desc:"Rong ar shad — khanti holud, kono rong misano na. Ranna te asbe shonar rong.",tag:"100% Pure"},
 {name:"Morich Gura",en:"Chilli Powder",img:"/images/morich.jpg",color:"#d92b1f",desc:"Jhal ar lal rong ekshathe. Olpo dilei ranna hoye jabe jomjomat.",tag:"Extra Jhal"},
 {name:"Dhonia Gura",en:"Coriander Powder",img:"/images/dhonia.jpg",color:"#b07a3f",desc:"Ghran e mon bhore jabe. Taja dhonia gura kore banano prottek jar.",tag:"Fresh Ground"},
 {name:"Shahi Moshla",en:"Royal Spice Mix",img:"/images/lineup.jpg",color:"#e07b1f",desc:"Biye bari style shahi moshla — biryani, rezala, roast er jonno perfect.",tag:"Premium"},
];

function Particles(){return <div className="pointer-events-none absolute inset-0 overflow-hidden">{Array.from({length:26}).map((_,i)=>(<motion.span key={i} className="absolute rounded-full" style={{left:`${(i*37)%100}%`,top:`${(i*53)%100}%`,width:4+(i%4)*3,height:4+(i%4)*3,background:i%3?"#f5a400":"#d92b1f",opacity:.5}} animate={{y:[-14,14,-14],x:[-8,8,-8]}} transition={{duration:4+(i%5),repeat:Infinity,ease:"easeInOut"}}/>))}</div>}

function Hero(){
 const mx=useMotionValue(0),my=useMotionValue(0);
 const rx=useSpring(useTransform(my,[-.5,.5],[12,-12]),{stiffness:120,damping:14});
 const ry=useSpring(useTransform(mx,[-.5,.5],[-16,16]),{stiffness:120,damping:14});
 const {scrollY}=useScroll();
 const yImg=useTransform(scrollY,[0,700],[0,120]); const yTxt=useTransform(scrollY,[0,700],[0,-80]);
 const fade=useTransform(scrollY,[0,600],[1,.15]);
 return <section className="relative min-h-screen overflow-hidden flex items-center"
  onMouseMove={e=>{mx.set(e.clientX/innerWidth-.5);my.set(e.clientY/innerHeight-.5)}}>
  <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_40%,#5a2b05_0%,#120a05_70%)]"/>
  <Particles/>
  <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-24 lg:grid-cols-2">
   <motion.div style={{y:yTxt,opacity:fade}}>
    <p className="font-bold uppercase tracking-[.3em] text-turmeric">Shuddho • Taja • Khanti</p>
    <h1 className="mt-4 font-display text-6xl leading-[1.05] sm:text-7xl lg:text-8xl">Holud, Morich<br/><span className="text-turmeric">Dhonia Gura</span></h1>
    <p className="mt-5 max-w-md text-lg text-cream/75">Scroll korun ar dekhun — prottek jar ghure uthbe apnar chokher shamne. Kono rong na, kono bhejal na, shudhu khanti moshla.</p>
    <div className="mt-8 flex gap-3">
     <a href="#products" className="rounded-full bg-turmeric px-8 py-3.5 font-bold text-ink shadow-lg shadow-turmeric/30">Product Dekhun ↓</a>
     <a href="#order" className="rounded-full border border-cream/30 px-8 py-3.5 font-bold">Order Korun</a>
    </div>
   </motion.div>
   <motion.div style={{y:yImg}} className="perspective">
    <motion.div style={{rotateX:rx,rotateY:ry}} className="preserve-3d relative mx-auto max-w-lg">
     <div className="absolute -inset-6 rounded-[2.5rem] bg-turmeric/25 blur-3xl"/>
     <img src="/images/lineup.jpg" alt="Shahi Moshla lineup" className="relative w-full rounded-[2rem] bg-white object-cover shadow-2xl"/>
     <motion.div animate={{y:[-8,8,-8]}} transition={{duration:3,repeat:Infinity}} className="absolute -left-4 top-8 rounded-2xl bg-chili px-4 py-2 font-display text-lg shadow-xl" style={{transform:"translateZ(60px)"}}>100% Khanti</motion.div>
     <motion.div animate={{y:[8,-8,8]}} transition={{duration:3.6,repeat:Infinity}} className="absolute -right-3 bottom-10 rounded-2xl bg-cream px-4 py-2 font-display text-lg text-ink shadow-xl">Shahi Moshla ★</motion.div>
    </motion.div>
   </motion.div>
  </div>
  <motion.div animate={{y:[0,10,0]}} transition={{duration:1.8,repeat:Infinity}} className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/60">Scroll ↓</motion.div>
 </section>
}

function ProductSection({p,i}:{p:typeof products[0];i:number}){
 const ref=useRef<HTMLDivElement>(null);
 const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});
 const rotateY=useTransform(scrollYProgress,[0,.5,1],[i%2?55:-55,0,i%2?-55:55]);
 const rotateX=useTransform(scrollYProgress,[0,.5,1],[18,0,-12]);
 const scale=useTransform(scrollYProgress,[0,.5,1],[.75,1.05,.85]);
 const y=useTransform(scrollYProgress,[0,1],[90,-90]);
 const xTxt=useTransform(scrollYProgress,[0,.45],[i%2?-90:90,0]);
 const op=useTransform(scrollYProgress,[0,.35,.8,1],[0,1,1,.25]);
 return <section ref={ref} className="relative flex min-h-[110vh] items-center overflow-hidden py-20">
  <div className="absolute inset-0" style={{background:`radial-gradient(55% 55% at ${i%2?25:75}% 50%, ${p.color}33 0%, transparent 70%)`}}/>
  <div className={`relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 ${i%2?"lg:[direction:rtl]":""}`}>
   <div className="perspective [direction:ltr]">
    <motion.div style={{rotateY,rotateX,scale,y}} className="preserve-3d relative mx-auto max-w-md">
     <div className="absolute -inset-5 rounded-[2.5rem] blur-3xl" style={{background:p.color+"55"}}/>
     <img src={p.img} alt={p.name} className="relative aspect-square w-full rounded-[2rem] bg-white object-cover shadow-2xl"/>
     <span className="absolute left-5 top-5 rounded-full px-4 py-1.5 font-display text-cream shadow-lg" style={{background:p.color}}>{p.tag}</span>
    </motion.div>
   </div>
   <motion.div style={{x:xTxt,opacity:op}} className="[direction:ltr]">
    <p className="font-bold uppercase tracking-[.3em]" style={{color:p.color}}>0{i+1} — {p.en}</p>
    <h2 className="mt-3 font-display text-6xl sm:text-7xl">{p.name}</h2>
    <p className="mt-5 max-w-md text-lg text-cream/75">{p.desc}</p>
    <ul className="mt-6 space-y-2 text-cream/85"><li>✓ Kono artificial rong na</li><li>✓ Hygienic jar packaging</li><li>✓ Sara deshe home delivery</li></ul>
    <a href="#order" className="mt-8 inline-block rounded-full px-8 py-3.5 font-bold text-ink shadow-lg" style={{background:p.color}}>Order Korun</a>
   </motion.div>
  </div>
 </section>
}

function Showcase(){
 const ref=useRef<HTMLDivElement>(null);
 const {scrollYProgress}=useScroll({target:ref});
 const x=useTransform(scrollYProgress,[0,1],["2%","-62%"]);
 return <section ref={ref} className="relative h-[260vh]">
  <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
   <h2 className="px-6 text-center font-display text-5xl sm:text-6xl">Sob <span className="text-turmeric">Moshla</span> Ekshathe</h2>
   <motion.div style={{x}} className="mt-12 flex gap-6 px-6">
    {[...products,{name:"Combo Gift Box",en:"4 Jar Set",img:"/images/combo.jpg",color:"#f5a400",desc:"",tag:"Gift"}].map((p,i)=>(
     <div key={i} className="w-[300px] shrink-0 rounded-[1.8rem] bg-white p-4 text-ink shadow-2xl sm:w-[360px]" style={{transform:`rotate(${i%2?1.5:-1.5}deg)`}}>
      <img src={p.img} alt={p.name} className="aspect-square w-full rounded-3xl object-cover"/>
      <div className="flex items-center justify-between px-2 py-4"><div><h3 className="font-display text-2xl">{p.name}</h3><p className="text-sm text-ink/55">{p.en}</p></div>
      <span className="rounded-full px-3 py-1 text-sm font-bold text-cream" style={{background:p.color}}>{p.tag}</span></div>
     </div>))}
   </motion.div>
   <p className="mt-8 text-center text-cream/50">Scroll korte thakun →</p>
  </div>
 </section>
}

function Combo(){
 const ref=useRef<HTMLDivElement>(null);
 const {scrollYProgress}=useScroll({target:ref,offset:["start end","end start"]});
 const scale=useTransform(scrollYProgress,[0,.5,1],[.8,1.04,.92]);
 const rotate=useTransform(scrollYProgress,[0,1],[-4,4]);
 return <section ref={ref} className="relative overflow-hidden py-28">
  <Particles/>
  <div className="relative mx-auto max-w-5xl px-6 text-center">
   <motion.h2 initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="font-display text-6xl">Combo <span className="text-chili">Gift Box</span></motion.h2>
   <p className="mx-auto mt-4 max-w-xl text-cream/75">Morich, Holud, Jira, Dhonia — 4 jar ek box e. Nijer jonno ba upohar er jonno perfect.</p>
   <motion.img src="/images/combo.jpg" alt="Combo gift box" style={{scale,rotate}} className="mx-auto mt-12 w-full max-w-3xl rounded-[2rem] bg-white object-cover shadow-[0_40px_120px_rgba(245,164,0,.25)]"/>
  </div>
 </section>
}

export default function Experience(){
 const {scrollYProgress}=useScroll();
 const bar=useSpring(scrollYProgress,{stiffness:120,damping:24});
 return <main>
  <motion.div style={{scaleX:bar}} className="fixed left-0 top-0 z-50 h-1.5 w-full origin-left bg-gradient-to-r from-turmeric via-chili to-turmeric"/>
  <header className="fixed inset-x-0 top-0 z-40 backdrop-blur-md bg-ink/55">
   <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
    <a href="#" className="font-display text-3xl">Shuddho <span className="text-turmeric">Moshla</span></a>
    <nav className="hidden gap-7 font-medium sm:flex"><a href="#products">Products</a><a href="#combo">Combo</a><a href="#order">Order</a></nav>
    <a href="#order" className="rounded-full bg-chili px-5 py-2.5 font-bold">Order Now</a>
   </div>
  </header>
  <Hero/>
  <div id="products">{products.map((p,i)=><ProductSection key={p.name} p={p} i={i}/>)}</div>
  <Showcase/>
  <div id="combo"><Combo/></div>
  <section className="py-24"><div className="mx-auto grid max-w-6xl gap-6 px-6 sm:grid-cols-3">
   {[["🌿","100% Khanti","Rong, bhejal chara shudhu asol moshla"],["🚚","Home Delivery","Sara Bangladesh e cash on delivery"],["⭐","Premium Quality","Prottek jar e jotno ar bhalobasha"]].map(([e,t,d],i)=>(
    <motion.div key={t} initial={{opacity:0,y:50,rotateX:25}} whileInView={{opacity:1,y:0,rotateX:0}} viewport={{once:true}} transition={{delay:i*.15}} className="rounded-3xl border border-cream/10 bg-white/5 p-8 text-center">
     <div className="text-5xl">{e}</div><h3 className="mt-4 font-display text-3xl">{t}</h3><p className="mt-2 text-cream/70">{d}</p></motion.div>))}
  </div></section>
  <section id="order" className="relative overflow-hidden py-28 text-center">
   <div className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_50%,#7a1d05_0%,#120a05_75%)]"/>
   <motion.div initial={{opacity:0,scale:.9}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} className="relative px-6">
    <h2 className="font-display text-6xl sm:text-7xl">Aajkei <span className="text-turmeric">Order</span> Korun</h2>
    <p className="mx-auto mt-4 max-w-lg text-cream/75">WhatsApp e message din, amra pouche dibo apnar dorjay. Cash on delivery available.</p>
    <a href="https://wa.me/8801XXXXXXXXX" className="mt-9 inline-block rounded-full bg-[#25D366] px-10 py-4 text-lg font-bold text-ink shadow-xl shadow-green-500/25">💬 WhatsApp e Order</a>
   </motion.div>
  </section>
  <footer className="border-t border-cream/10 py-10 text-center text-cream/55"> Shuddho Moshla — Holud • Morich • Dhonia • Shahi Moshla</footer>
 </main>
}
